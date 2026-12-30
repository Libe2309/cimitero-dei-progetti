# Cimitero dei progetti

[Prova l’app online](https://libe2309.github.io/cimitero-dei-progetti/)

![Risultati di torvalds con i giorni al prossimo cambio di zona nelle schede dei Vivi e di quelli In terapia intensiva](https://raw.githubusercontent.com/Libe2309/cimitero-dei-progetti/4f636243b8c1d4bb767980bcce11efa6fefecbd9/screenshot.png)

Inserisci un nome utente GitHub per scoprire quali repository pubblici sono ancora attivi, quali sono conclusi e quali riposano da tempo. L’app usa React, TypeScript in modalità strict, Vite e CSS. Le richieste partono dal browser e non richiedono un backend o un token GitHub.

## Avvio in locale

Usa Node.js 24 con npm. Apri un terminale nella cartella del progetto ed esegui questi comandi.

```bash
npm install
npm run dev
```

Apri l’indirizzo indicato da Vite, di solito `http://localhost:5173`.

| Comando | Cosa fa |
| --- | --- |
| `npm test` | Esegue una volta i test Vitest sulla classificazione. |
| `npm run build` | Controlla i tipi e genera il sito statico in `dist/`. |
| `npm run preview` | Mostra in locale l’ultima build. |

## Come funziona

L’app interroga `GET /users/{utente}/repos`, legge tutte le pagine e scarta i fork. Le ricerche sono soggette ai limiti dell’API pubblica di GitHub. L’interfaccia segnala caricamento, utente inesistente, limite di richieste, errore di rete o assenza di risultati.

Le regole si applicano in quest’ordine. I giorni sono periodi interi di 24 ore dall’ultimo push.

| Categoria | Regola |
| --- | --- |
| Pantheon | Il repository ha il topic esatto `completato`, a prescindere dall’ultimo push. |
| Vivi | Sono trascorsi da 0 a 90 giorni. |
| In terapia intensiva | Sono trascorsi da 91 a 365 giorni. |
| Al cimitero | Sono trascorsi almeno 366 giorni. |

Ogni scheda mostra il link al repository, il linguaggio, la data di creazione e quella dell’ultimo push. La data è formattata in italiano con riferimento all’ora UTC. Le schede al cimitero hanno un epitaffio. Sono ordinate per ID GitHub e ricevono le frasi a turno, senza ripetizioni fino a esaurire l’elenco. A parità di risultati, ogni scheda mantiene la stessa frase.

- [`src/api/github.ts`](src/api/github.ts) gestisce richieste, paginazione ed errori.
- [`src/domain/`](src/domain/) contiene classificazione, test ed epitaffi.
- [`src/components/`](src/components/) contiene le schede e i gruppi di risultati. [`App.tsx`](src/App.tsx) gestisce la ricerca e passa i dati ai componenti tramite props.

## Aprire il progetto in Obsidian

Nel selettore dei vault di Obsidian scegli **Apri cartella come vault** e seleziona la cartella `Cimitero dei progetti`. Potrai modificare questo stesso `README.md` in Obsidian. La configurazione locale `.obsidian/` è esclusa da Git.

## Pubblicazione su GitHub Pages

1. Carica i file del progetto su un repository GitHub con ramo predefinito `main`. Includi il `package-lock.json` generato da `npm install` quando disponibile, così GitHub Actions può usare `npm ci` e installare le stesse versioni.
2. Nel repository apri **Settings → Pages**. In **Build and deployment**, imposta **Source** su **GitHub Actions**. [Guida di GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
3. Apri **Actions → Pubblica su GitHub Pages**, scegli **Run workflow** sul ramo `main` e avvia il workflow. I push successivi su `main` lo avvieranno automaticamente.
4. Quando il workflow termina, apri il link mostrato nell’ambiente `github-pages` oppure in **Settings → Pages**. Per un sito di progetto, l’indirizzo tipico è `https://<utente>.github.io/<repository>/`.

Il [workflow](.github/workflows/pages.yml) esegue i test, compila l’app e pubblica `dist/` soltanto se i passaggi precedenti riescono. Vite usa percorsi relativi, così i file compilati funzionano anche nella sottocartella del repository. [Documentazione di Vite sui percorsi relativi](https://vite.dev/guide/build#relative-base)
