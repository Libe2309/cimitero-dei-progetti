import type { Repository } from '../types';

const millisecondsPerDay = 24 * 60 * 60 * 1000;

export type RepositoryCategory = 'pantheon' | 'vivi' | 'terapia-intensiva' | 'cimitero';

export function classifyRepository(
  repository: Pick<Repository, 'topics' | 'pushed_at'>,
  now: number,
): RepositoryCategory {
  if (repository.topics.includes('completato')) return 'pantheon';

  // Contiamo i giorni interi trascorsi, ciascuno di 24 ore.
  const daysSincePush = Math.floor((now - Date.parse(repository.pushed_at)) / millisecondsPerDay);
  if (daysSincePush <= 90) return 'vivi';
  if (daysSincePush <= 365) return 'terapia-intensiva';
  return 'cimitero';
}
