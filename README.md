# Tombola

**Officina degli Enigmi**

Copyright © 2026 Alessandro Valli

Web app installabile (PWA) per giocare a tombola.

## Contenuto

- `index.html`: pagina di ingresso
- `Tombola_Steampunk_con_Smorfia.html`: estrazione dei numeri, tabellone e Smorfia napoletana
- `Cartelle_Tombola.html`: generatore di cartelle (6 per pagina A4), con stampa ed esportazione PDF
- `manifest.json`, `sw.js`: installazione e uso offline
- `icon-192.png`, `icon-512.png`: icone

## Installazione

1. Pubblicare tutti i file nella stessa cartella di un server HTTPS (per esempio GitHub Pages).
2. Aprire `index.html` con la connessione attiva.
3. Installare l'app: su Android dal menu di Chrome, su iPhone da Safari con "Condividi → Aggiungi alla schermata Home".

Dopo una modifica all'elenco dei file in `sw.js`, incrementare il nome della cache (`tombola-v1`).

## Licenza

Distribuito secondo la GNU General Public License versione 3 (GPL-3.0). Il testo è nel file `LICENSE`.
Il programma è fornito senza alcuna garanzia.

## Componenti di terze parti

Mantengono le rispettive licenze:

- jsPDF (MIT), incorporato nel generatore di cartelle
- EB Garamond (SIL Open Font License 1.1), sottoinsieme incorporato nel generatore di cartelle
- Tone.js (MIT), Tailwind CSS (MIT), caricati da CDN
- Cinzel e Playfair Display (SIL Open Font License 1.1), caricati da Google Fonts
