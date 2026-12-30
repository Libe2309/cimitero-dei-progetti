import { useState } from 'react';
import type { RepositoryCategory } from '../domain/classifyRepository';
import { getEpitaph } from '../domain/epitaph';
import type { Repository } from '../types';
import { RepositoryCard } from './RepositoryCard';

export type ClassifiedRepository = Repository & { category: RepositoryCategory };

const categories: { id: RepositoryCategory; label: string }[] = [
  { id: 'pantheon', label: 'Pantheon' },
  { id: 'vivi', label: 'Vivi' },
  { id: 'terapia-intensiva', label: 'In terapia intensiva' },
  { id: 'cimitero', label: 'Al cimitero' },
];

interface RepositoryResultsProps {
  username: string;
  repositories: ClassifiedRepository[];
}

export function RepositoryResults({ username, repositories }: RepositoryResultsProps) {
  const [copyMessage, setCopyMessage] = useState('');
  const groups = categories.map(({ id, label }) => {
    const repositoriesInCategory = repositories.filter((repository) => repository.category === id);
    if (id === 'cimitero') repositoriesInCategory.sort((a, b) => a.id - b.id);
    return { id, label, repositories: repositoriesInCategory };
  });

  async function copySearchLink() {
    setCopyMessage('');
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopyMessage('Link copiato negli appunti.');
    } catch {
      setCopyMessage('Impossibile copiare il link. Copia l’indirizzo dalla barra del browser.');
    }
  }

  return (
    <section className="results" aria-labelledby="repository-results">
      <div className="results-header">
        <h2 id="repository-results">Repository di {username} ({repositories.length})</h2>
        {repositories.length > 0 && (
          <button className="copy-link" type="button" onClick={copySearchLink}>Copia link</button>
        )}
      </div>
      <ul className="category-summary" aria-label="Riepilogo per categoria" role="list">
        {groups.map(({ id, label, repositories: group }) => (
          <li className={`category--${id}${group.length === 0 ? ' summary-empty' : ''}`} key={id}>
            <span>{label}</span> <strong>{group.length}</strong>
          </li>
        ))}
      </ul>
      <p className="copy-status" role="status">{copyMessage}</p>
      {groups.map(({ id, label, repositories: group }) => {
        if (group.length === 0) return null;

        return (
          <section className={`category category--${id}`} key={id} aria-labelledby={`category-${id}`}>
            <h3 id={`category-${id}`}>{label} <span className="category-count">({group.length})</span></h3>
            <ul className="repository-grid" role="list">
              {group.map((repository, index) => (
                <li key={repository.id}>
                  <RepositoryCard repository={repository} epitaph={id === 'cimitero' ? getEpitaph(index) : undefined} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </section>
  );
}
