# Check-up aziendale

App pubblicata come artifact su claude.ai: https://claude.ai/artifact/9YgbxU2Zx7HjVp82Kbb2nv

- **Vista cliente** (chi non è Editor): questionario a 10 aree; alla fine genera un codice da mandare al coach.
- **Vista coach** (proprietario ed Editor): archivio clienti, intervista guidata, import del codice,
  indicatori e segnali d'allarme calcolati dal codice, interpretazione AI, note del coach, manuale del coach.

Dati: database dell'artifact, letto e scritto solo da livello Editor (`{path:"", read:"admin", write:"admin"}`).
Per modificare domande e manuale: array `S` in `index.html`, poi ripubblicare il file.

## Check-up "fatturo tanto ma sono in perdita" (`checkup/perdita/`)
Pagina pubblicata come artifact: il cliente compila le 83 domande e le invia (online se ha accesso da contributore, altrimenti con un codice PERDITA1 via WhatsApp/email); il titolare vede le risposte con l'analisi in alto. Le domande stanno in `checkup/moduli/dati.js`; `node checkup/perdita/build.js` rigenera `index.html` da `template.html`.

Typeform "Check-up aziendale" (oVz9RL4v): domande per settore in `checkup/moduli/dati-settori.js`; `node checkup/moduli/typeform-settori.js` crea `typeform.json` con i salti per settore, da inviare a PUT https://api.typeform.com/forms/oVz9RL4v. (Versioni precedenti: dati-utile.js, dati-completo.js, dati.js.)

## Backup
- `checkup/backup/typeform-oVz9RL4v-2026-12-10.json`: definizione completa del Typeform pubblicato (domande, salti, tema, logo). Per ripristinarlo: PUT https://api.typeform.com/forms/oVz9RL4v con questo file, oppure POST /forms per crearne uno nuovo.
- `checkup/backup/typeform-risposte-prova-2026-12-10.json`: la risposta di prova del 10/12.
- Logo: `checkup/brand/logo.svg` e `logo.png` (su Typeform: images/NGNYJuPcadkE; tema Gz6XM8aF).
