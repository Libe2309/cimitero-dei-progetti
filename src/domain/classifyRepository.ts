import type { Repository } from '../types';

const millisecondsPerDay = 24 * 60 * 60 * 1000;
const intensiveCareStartsAt = 91;
const cemeteryStartsAt = 366;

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
  if (elapsedDays < intensiveCareStartsAt) return 'vivi';
  if (elapsedDays < cemeteryStartsAt) return 'terapia-intensiva';
  return 'cimitero';
}

export function nextZone(category: RepositoryCategory, elapsedDays: number) {
  if (!Number.isFinite(elapsedDays)) return null;

  if (category === 'vivi') {
    return { destination: 'terapia-intensiva', days: intensiveCareStartsAt - elapsedDays } as const;
  }
  if (category === 'terapia-intensiva') {
    return { destination: 'cimitero', days: cemeteryStartsAt - elapsedDays } as const;
  }
  return null;
}
