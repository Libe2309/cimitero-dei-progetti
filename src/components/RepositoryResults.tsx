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
  return (
    <section className="results" aria-labelledby="repository-results">
      <h2 id="repository-results">Repository di {username} ({repositories.length})</h2>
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
