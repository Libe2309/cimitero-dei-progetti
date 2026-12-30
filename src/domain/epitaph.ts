const epitaphs = [
  'Qui riposa. Il README promette ancora grandi novità.',
  'È uscito dalla beta per entrare nell’eternità.',
  'L’ultimo commit prometteva di tornare domani.',
  'Sul suo computer funzionava.',
  'Prima o poi avrebbe avuto dei test.',
  'La versione 1.0 è ancora nei nostri pensieri.',
  'Aveva nove dipendenze e una sola vita.',
  'Lascia una cartella TODO e molti ricordi.',
  'La pull request è ancora in attesa di revisione.',
  'Portava in produzione solo buone intenzioni.',
  'Il prossimo sprint non è mai arrivato.',
  'Le sue issue continuano a ricevere etichette.',
  'Ha spento il server e trovato la pace.',
  'L’ultimo deploy è stato sostituito da un minuto di silenzio.',
  'Tutti i test erano verdi. Erano anche tutti da scrivere.',
  'La demo ha avuto più vita del progetto.',
  'Ha visto tre riscritture e nessun rilascio.',
  'Gli sopravvive una copia chiamata finale-definitivo.',
  'Riposa accanto al piano di migrazione.',
  'Le dipendenze si aggiornano ancora. Lui ha smesso.',
  'Aveva un nome in codice e nessuna data di uscita.',
  'Ha chiuso l’ultima scheda del browser con dignità.',
  'Il changelog si è preso un congedo permanente.',
  'Il link alla demo porta ormai qui.',
];

export function getEpitaph(position: number): string {
  return epitaphs[position % epitaphs.length];
}
