import type { Repository } from '../types';

const millisecondsPerDay = 24 * 60 * 60 * 1000;

export type RepositoryCategory = 'pantheon' | 'vivi' | 'terapia-intensiva' | 'cimitero';

export function daysSincePush(pushedAt: string, now: number): number {
  return Math.floor((now - Date.parse(pushedAt)) / millisecondsPerDay);
}

export function classifyRepository(
  repository: Pick<Repository, 'topics' | 'pushed_at'>,
  now: number,
): RepositoryCategory {
  if (repository.topics.includes('completato')) return 'pantheon';

  const elapsedDays = daysSincePush(repository.pushed_at, now);
  if (elapsedDays <= 90) return 'vivi';
  if (elapsedDays <= 365) return 'terapia-intensiva';
  return 'cimitero';
}
