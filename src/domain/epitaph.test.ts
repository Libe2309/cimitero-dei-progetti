import { expect, it } from 'vitest';
import { getEpitaph } from './epitaph';

it('usa almeno 20 epitaffi distinti prima di ripetere il ciclo', () => {
  const first = getEpitaph(0);
  const positions = Array.from({ length: 100 }, (_, index) => getEpitaph(index));
  const cycleLength = positions.indexOf(first, 1);

  expect(cycleLength).toBeGreaterThanOrEqual(20);
  expect(new Set(positions.slice(0, cycleLength)).size).toBe(cycleLength);
  expect(positions.slice(cycleLength, cycleLength * 2)).toEqual(positions.slice(0, cycleLength));
});
