# Check-up aziendale

App pubblicata come artifact su claude.ai: https://claude.ai/artifact/9YgbxU2Zx7HjVp82Kbb2nv

- **Vista cliente** (chi non è Editor): questionario a 10 aree; alla fine genera un codice da mandare al coach.
- **Vista coach** (proprietario ed Editor): archivio clienti, intervista guidata, import del codice,
  indicatori e segnali d'allarme calcolati dal codice, interpretazione AI, note del coach, manuale del coach.

Dati: database dell'artifact, letto e scritto solo da livello Editor (`{path:"", read:"admin", write:"admin"}`).
Per modificare domande e manuale: array `S` in `index.html`, poi ripubblicare il file.
