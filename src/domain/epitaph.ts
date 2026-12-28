const epitaphs = [
  'Qui riposa. Il README promette ancora grandi novità.',
  'È uscito dalla beta per entrare nell’eternità.',
  'L’ultimo commit prometteva di tornare domani.',
  'Sul suo computer funzionava.',
  'Prima o poi avrebbe avuto dei test.',
  'La versione 1.0 è ancora nei nostri pensieri.',
  'Aveva nove dipendenze e una sola vita.',
  'Lascia una cartella TODO e molti ricordi.',
];

export function getEpitaph(repositoryId: number): string {
  return epitaphs[repositoryId % epitaphs.length];
}
