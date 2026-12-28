import { describe, expect, it } from 'vitest';
import { classifyRepository } from './classifyRepository';

const now = Date.parse('2026-01-01T12:00:00Z');

describe('classificazione dei repository', () => {
  it.each([
    ['2026-01-01T12:00:00Z', 'vivi'],
    ['2025-10-03T12:00:00Z', 'vivi'], // 90 giorni esatti
    ['2025-10-02T12:00:01Z', 'vivi'], // un secondo prima di raggiungere 91 giorni
    ['2025-10-02T12:00:00Z', 'terapia-intensiva'], // 91 giorni esatti
    ['2025-01-01T12:00:00Z', 'terapia-intensiva'], // 365 giorni esatti
    ['2024-12-31T12:00:01Z', 'terapia-intensiva'], // un secondo prima di raggiungere 366 giorni
    ['2024-12-31T12:00:00Z', 'cimitero'], // 366 giorni esatti
  ])('classifica il push del %s come %s', (pushed_at, expected) => {
    expect(classifyRepository({ pushed_at, topics: [] }, now)).toBe(expected);
  });

  it.each(['2026-01-01T12:00:00Z', '2025-10-02T12:00:00Z', '2024-01-01T12:00:00Z'])(
    'dà precedenza al topic completato per il push del %s',
    (pushed_at) => {
      expect(classifyRepository({ pushed_at, topics: ['typescript', 'completato'] }, now)).toBe('pantheon');
    },
  );

  it('richiede il topic esatto per accedere al Pantheon', () => {
    const repository = { pushed_at: '2024-01-01T12:00:00Z', topics: ['quasi-completato'] };
    expect(classifyRepository(repository, now)).toBe('cimitero');
  });
});
