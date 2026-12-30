import { daysSincePush } from '../domain/classifyRepository';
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
  searchedAt: number;
  epitaph?: string;
}

export function RepositoryCard({ repository, searchedAt, epitaph }: RepositoryCardProps) {
  const elapsedDays = Math.max(0, daysSincePush(repository.pushed_at, searchedAt));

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
          <dt>Ultimo aggiornamento</dt>
          <dd>
            <RepositoryDate value={repository.pushed_at} />
            {Number.isFinite(elapsedDays) && (
              <span className="repository-age"> · {elapsedDays} {elapsedDays === 1 ? 'giorno' : 'giorni'} fa</span>
            )}
          </dd>
        </div>
      </dl>
      {epitaph && (
        <p className="epitaph">«{epitaph}»</p>
      )}
    </article>
  );
}
