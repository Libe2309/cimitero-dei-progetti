import { getEpitaph } from '../domain/epitaph';
import type { Repository } from '../types';

const dateFormatter = new Intl.DateTimeFormat('it-IT', {
  dateStyle: 'medium',
  timeZone: 'UTC',
});

function RepositoryDate({ value }: { value: string }) {
  const timestamp = Date.parse(value);
  if (!Number.isFinite(timestamp)) return <>Non disponibile</>;

  return <time dateTime={value}>{dateFormatter.format(timestamp)}</time>;
}

interface RepositoryCardProps {
  repository: Repository;
  showEpitaph: boolean;
}

export function RepositoryCard({ repository, showEpitaph }: RepositoryCardProps) {
  return (
    <article className="repository-card">
      <h4><a href={repository.html_url}>{repository.name}</a></h4>
      <dl className="repository-details">
        <div>
          <dt>Linguaggio</dt>
          <dd>{repository.language ?? 'Non indicato'}</dd>
        </div>
        <div>
          <dt>Creato il</dt>
          <dd><RepositoryDate value={repository.created_at} /></dd>
        </div>
        <div>
          <dt>Ultimo push</dt>
          <dd><RepositoryDate value={repository.pushed_at} /></dd>
        </div>
      </dl>
      {showEpitaph && (
        <p className="epitaph">«{getEpitaph(repository.id)}»</p>
      )}
    </article>
  );
}
