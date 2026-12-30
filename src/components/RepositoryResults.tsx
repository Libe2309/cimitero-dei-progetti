import { useState } from 'react';
import type { RepositoryCategory } from '../domain/classifyRepository';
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
        <button className="copy-link" type="button" onClick={copySearchLink}>Copia link</button>
      </div>
      <p className="copy-status" role="status">{copyMessage}</p>
      {categories.map(({ id, label }) => {
        const group = repositories.filter((repository) => repository.category === id);
        if (group.length === 0) return null;

        return (
          <section className={`category category--${id}`} key={id} aria-labelledby={`category-${id}`}>
            <h3 id={`category-${id}`}>{label} <span className="category-count">({group.length})</span></h3>
            <ul className="repository-grid" role="list">
              {group.map((repository) => (
                <li key={repository.id}>
                  <RepositoryCard repository={repository} showEpitaph={id === 'cimitero'} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </section>
  );
}
