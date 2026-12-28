import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { fetchRepositories, GitHubError } from './api/github';
import { RepositoryResults } from './components/RepositoryResults';
import type { ClassifiedRepository } from './components/RepositoryResults';
import { classifyRepository } from './domain/classifyRepository';

type SearchState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; repositories: ClassifiedRepository[]; username: string }
  | { status: 'error'; message: string };

function errorMessage(error: unknown): string {
  if (error instanceof GitHubError) {
    switch (error.code) {
      case 'not-found': return 'Utente GitHub non trovato. Controlla il nome e riprova.';
      case 'rate-limit': return 'Limite di richieste GitHub raggiunto. Attendi prima di riprovare.';
      case 'network': return 'Impossibile raggiungere GitHub. Controlla la connessione e riprova.';
      case 'api': return 'GitHub ha restituito una risposta inattesa. Riprova più tardi.';
    }
  }
  return 'Si è verificato un errore inatteso. Riprova.';
}

function App() {
  const [username, setUsername] = useState('');
  const [state, setState] = useState<SearchState>({ status: 'idle' });
  const activeRequest = useRef<AbortController | null>(null);

  useEffect(() => () => activeRequest.current?.abort(), []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedUsername = username.trim();
    if (!trimmedUsername) return;

    activeRequest.current?.abort();
    const controller = new AbortController();
    activeRequest.current = controller;
    setState({ status: 'loading' });
    try {
      const repositories = await fetchRepositories(trimmedUsername, controller.signal);
      if (controller.signal.aborted) return;

      const now = Date.now();
      setState({
        status: 'success',
        username: trimmedUsername,
        repositories: repositories.map((repository) => ({
          ...repository,
          category: classifyRepository(repository, now),
        })),
      });
    } catch (error) {
      if (!controller.signal.aborted) setState({ status: 'error', message: errorMessage(error) });
    }
  }

  return (
    <main className="page">
      <header className="hero">
        <div className="hero-ornament" aria-hidden="true"><span /></div>
        <h1>Cimitero dei progetti</h1>
        <p>Scopri quali repository pubblici di un utente GitHub sono ancora attivi, quali sono conclusi e quali riposano da tempo.</p>
        <form className="search" role="search" onSubmit={handleSubmit}>
          <label htmlFor="username">Nome utente GitHub</label>
          <div className="search-controls">
            <input
              id="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
            />
            <button type="submit">Cerca repository</button>
          </div>
        </form>
      </header>
      <div className="search-status" role="status" aria-atomic="true">
        {state.status === 'loading' && <p>Caricamento dei repository in corso…</p>}
        {state.status === 'error' && <p className="search-error">{state.message}</p>}
        {state.status === 'success' && (state.repositories.length === 0
          ? <p>Nessun repository pubblico non fork trovato per {state.username}.</p>
          : <p className="visually-hidden">{state.repositories.length} repository trovati per {state.username}.</p>)}
      </div>
      {state.status === 'success' && state.repositories.length > 0 && (
        <RepositoryResults username={state.username} repositories={state.repositories} />
      )}
    </main>
  );
}

export default App;
