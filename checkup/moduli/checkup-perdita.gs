var DATI = {
 "titolo": "Check-up aziendale: perché fatturo tanto ma sono in perdita?",
 "descrizione": "Questo questionario serve a capire perché l'azienda, pur avendo un fatturato importante, chiude in perdita. Ci vogliono circa 30 minuti. Usa i dati dell'ultimo bilancio o una stima: se non conosci un numero scrivi «non lo so», è un'informazione utile anche quella. Le risposte sono riservate e le legge solo il tuo coach.",
 "sezioni": [
  {
   "t": "L'azienda",
   "d": "Partiamo dalle basi: chi siete e cosa fate.",
   "q": [
    {
     "k": "testo",
     "t": "Nome dell'azienda",
     "r": 1
    },
    {
     "k": "testo",
     "t": "Il tuo nome e il tuo ruolo",
     "r": 1
    },
    {
     "k": "testo",
     "t": "Email o telefono per ricontattarti",
     "r": 1
    },
    {
     "k": "testo",
     "t": "Chi prende le decisioni in azienda?",
     "h": "Tu oppure un'altra persona: in quel caso scrivi nome e ruolo."
    },
    {
     "k": "para",
     "t": "Settore e cosa vendete, in una frase"
    },
    {
     "k": "testo",
     "t": "Da quanti anni è attiva l'azienda?"
    },
    {
     "k": "testo",
     "t": "Quanti dipendenti avete?"
    },
    {
     "k": "testo",
     "t": "Quanti titolari o soci lavorano in azienda?"
    },
    {
     "k": "scelta",
     "t": "I vostri clienti sono…",
     "c": [
      "Aziende (B2B)",
      "Privati (B2C)",
      "Entrambi",
      "Pubblica amministrazione"
     ]
    },
    {
     "k": "multi",
     "t": "Dove vendete?",
     "c": [
      "Nella mia città",
      "Nella mia regione",
      "In tutta Italia",
      "Anche all'estero",
      "Online"
     ]
    },
    {
     "k": "scelta",
     "t": "Da quando l'azienda è in perdita?",
     "c": [
      "Dall'ultimo anno",
      "Da 1–2 anni",
      "Da più di 2 anni",
      "Da sempre"
     ]
    },
    {
     "k": "scelta",
     "t": "Hai già provato a risolvere il problema?",
     "c": [
      "Sì",
      "No"
     ]
    },
    {
     "k": "para",
     "t": "Se sì: come, e con quali risultati?"
    }
   ]
  },
  {
   "t": "I numeri degli ultimi anni",
   "d": "Usa il bilancio o il conto economico. Scrivi le perdite con il segno meno (per esempio -50.000).",
   "q": [
    {
     "k": "testo",
     "t": "Fatturato dell'ultimo anno chiuso",
     "h": "In euro. Scrivi il numero, oppure «non lo so»."
    },
    {
     "k": "testo",
     "t": "Fatturato dell'anno precedente",
     "h": "In euro. Scrivi il numero, oppure «non lo so»."
    },
    {
     "k": "testo",
     "t": "Fatturato di due anni fa",
     "h": "In euro. Scrivi il numero, oppure «non lo so»."
    },
    {
     "k": "testo",
     "t": "Risultato prima delle tasse dell'ultimo anno (utile o perdita)",
     "h": "In euro. Scrivi il numero, oppure «non lo so»."
    },
    {
     "k": "testo",
     "t": "Risultato prima delle tasse dell'anno precedente",
     "h": "In euro. Scrivi il numero, oppure «non lo so»."
    },
    {
     "k": "testo",
     "t": "Risultato prima delle tasse di due anni fa",
     "h": "In euro. Scrivi il numero, oppure «non lo so»."
    },
    {
     "k": "testo",
     "t": "Fatturato previsto per quest'anno",
     "h": "In euro. Scrivi il numero, oppure «non lo so»."
    },
    {
     "k": "testo",
     "t": "Risultato previsto per quest'anno",
     "h": "In euro. Scrivi il numero, oppure «non lo so»."
    },
    {
     "k": "testo",
     "t": "Quanto prende il titolare in un anno (compenso più prelievi)?",
     "h": "In euro. Scrivi il numero, oppure «non lo so»."
    },
    {
     "k": "testo",
     "t": "Quanto pagate di interessi e commissioni bancarie in un anno?",
     "h": "In euro. Scrivi il numero, oppure «non lo so»."
    },
    {
     "k": "testo",
     "t": "Debiti finanziari totali (mutui, finanziamenti, fidi utilizzati)",
     "h": "In euro. Scrivi il numero, oppure «non lo so»."
    },
    {
     "k": "testo",
     "t": "Liquidità disponibile oggi",
     "h": "In euro. Scrivi il numero, oppure «non lo so»."
    },
    {
     "k": "testo",
     "t": "Crediti da incassare dai clienti oggi",
     "h": "In euro. Scrivi il numero, oppure «non lo so»."
    },
    {
     "k": "testo",
     "t": "Di questi, quanti sono già scaduti?",
     "h": "In euro. Scrivi il numero, oppure «non lo so»."
    },
    {
     "k": "testo",
     "t": "In media dopo quanti giorni incassate una vendita?",
     "h": "Scrivi il numero, oppure «non lo so»."
    },
    {
     "k": "testo",
     "t": "In media dopo quanti giorni pagate i fornitori?",
     "h": "Scrivi il numero, oppure «non lo so»."
    },
    {
     "k": "testo",
     "t": "Valore del magazzino (se lo avete)",
     "h": "In euro. Scrivi il numero, oppure «non lo so»."
    }
   ]
  },
  {
   "t": "I margini",
   "d": "È qui che di solito si nasconde il problema: si vende tanto, ma su ogni vendita resta poco o niente.",
   "q": [
    {
     "k": "testo",
     "t": "Margine lordo medio su quello che vendete (%)",
     "h": "Prezzo di vendita meno i costi diretti (materiali, merce, lavorazioni esterne, manodopera diretta), diviso il prezzo. Scrivi il numero, oppure «non lo so»."
    },
    {
     "k": "scelta",
     "t": "Sai quanto guadagni o perdi su ogni prodotto o servizio?",
     "c": [
      "Sì, per tutti",
      "Solo per alcuni",
      "No"
     ]
    },
    {
     "k": "para",
     "t": "Quali sono i 3–5 prodotti o servizi principali e quanto pesano sul fatturato, più o meno?"
    },
    {
     "k": "para",
     "t": "Ci sono prodotti o servizi su cui pensi di perdere soldi? Quali?"
    },
    {
     "k": "scelta",
     "t": "Sai quanto guadagni su ogni cliente importante?",
     "c": [
      "Sì",
      "Solo per alcuni",
      "No"
     ]
    },
    {
     "k": "para",
     "t": "Ci sono clienti su cui pensi di perdere soldi? Perché?"
    },
    {
     "k": "scelta",
     "t": "Negli ultimi 2 anni il costo di materiali e merce rispetto al fatturato è…",
     "c": [
      "Aumentato molto",
      "Aumentato poco",
      "Rimasto uguale",
      "Diminuito",
      "Non lo so"
     ]
    }
   ]
  },
  {
   "t": "Prezzi e sconti",
   "d": "Come si decide quanto far pagare.",
   "q": [
    {
     "k": "scelta",
     "t": "Quando avete aumentato i prezzi l'ultima volta?",
     "c": [
      "Negli ultimi 12 mesi",
      "1–2 anni fa",
      "Più di 2 anni fa",
      "Mai"
     ]
    },
    {
     "k": "scelta",
     "t": "Come decidete i prezzi?",
     "c": [
      "Costi più un ricarico",
      "Guardiamo la concorrenza",
      "In base al valore per il cliente",
      "A sensazione"
     ]
    },
    {
     "k": "scelta",
     "t": "Prima di fare un preventivo calcolate i costi?",
     "c": [
      "Sempre, con un calcolo preciso",
      "A occhio",
      "No"
     ]
    },
    {
     "k": "scala",
     "t": "Quanto spesso fate sconti per chiudere una vendita?",
     "a": "Mai",
     "b": "Quasi sempre"
    },
    {
     "k": "testo",
     "t": "Sconto medio concesso (%)",
     "h": "Scrivi il numero, oppure «non lo so»."
    },
    {
     "k": "scelta",
     "t": "Chi può concedere sconti?",
     "c": [
      "Solo io",
      "Anche i venditori, entro un limite",
      "Chiunque, senza limiti"
     ]
    },
    {
     "k": "scala",
     "t": "Quanto spesso un lavoro o una commessa finisce per costare più del previsto?",
     "a": "Mai",
     "b": "Quasi sempre"
    },
    {
     "k": "scelta",
     "t": "Quanto pesa il cliente più grande sul fatturato?",
     "c": [
      "Meno del 10%",
      "10–20%",
      "20–40%",
      "Più del 40%"
     ]
    },
    {
     "k": "scelta",
     "t": "Avete contratti a prezzo bloccato con clienti importanti?",
     "c": [
      "Sì",
      "No",
      "Non lo so"
     ]
    }
   ]
  },
  {
   "t": "I costi",
   "d": "Dove vanno i soldi.",
   "q": [
    {
     "k": "para",
     "t": "Quali sono le 5 voci di costo più grandi?"
    },
    {
     "k": "testo",
     "t": "Costi fissi al mese (affitto, stipendi, utenze, leasing, consulenti…)",
     "h": "In euro. Scrivi il numero, oppure «non lo so»."
    },
    {
     "k": "testo",
     "t": "Costo totale del personale in un anno",
     "h": "In euro. Scrivi il numero, oppure «non lo so»."
    },
    {
     "k": "para",
     "t": "Quali costi sono aumentati di più negli ultimi 2 anni?"
    },
    {
     "k": "scelta",
     "t": "Quando avete rinegoziato l'ultima volta con i fornitori principali?",
     "c": [
      "Nell'ultimo anno",
      "1–3 anni fa",
      "Mai"
     ]
    },
    {
     "k": "para",
     "t": "Ci sono costi che pagate per abitudine e che non portano risultati?"
    },
    {
     "k": "scala",
     "t": "Quanto pesano sprechi, scarti e lavori da rifare?",
     "a": "Per niente",
     "b": "Moltissimo"
    },
    {
     "k": "para",
     "t": "Ci sono sedi, mezzi o macchinari usati poco?"
    }
   ]
  },
  {
   "t": "Personale e produttività",
   "d": "Le persone sono spesso il costo più grande.",
   "q": [
    {
     "k": "scelta",
     "t": "Negli ultimi 2 anni il numero di persone è cresciuto più del fatturato?",
     "c": [
      "Sì",
      "No",
      "Non lo so"
     ]
    },
    {
     "k": "scala",
     "t": "Quanto spesso si fanno straordinari?",
     "a": "Mai",
     "b": "Sempre"
    },
    {
     "k": "scelta",
     "t": "Misurate la produttività (ore lavorate e ore fatturate, pezzi prodotti, pratiche chiuse…)?",
     "c": [
      "Sì, con regolarità",
      "Ogni tanto",
      "No"
     ]
    },
    {
     "k": "para",
     "t": "Ci sono persone o reparti poco produttivi? Perché secondo te?"
    },
    {
     "k": "scelta",
     "t": "Ognuno sa esattamente di cosa è responsabile?",
     "c": [
      "Sì, è scritto",
      "Più o meno",
      "No"
     ]
    },
    {
     "k": "scelta",
     "t": "Qualcuno ha premi o compensi legati ai risultati?",
     "c": [
      "Sì",
      "Solo alcuni",
      "No"
     ]
    }
   ]
  },
  {
   "t": "Vendite e clienti",
   "d": "Come arrivano i clienti e cosa vendete loro.",
   "q": [
    {
     "k": "scelta",
     "t": "Chi si occupa delle vendite?",
     "c": [
      "Solo io",
      "Io e un venditore",
      "Una squadra commerciale",
      "Nessuno in modo dedicato"
     ]
    },
    {
     "k": "scelta",
     "t": "Gli obiettivi di chi vende sono sul fatturato o sul margine?",
     "c": [
      "Sul fatturato",
      "Sul margine",
      "Su tutti e due",
      "Non ci sono obiettivi"
     ]
    },
    {
     "k": "multi",
     "t": "Da dove arrivano i nuovi clienti?",
     "c": [
      "Passaparola",
      "Clienti che tornano",
      "Social",
      "Pubblicità online",
      "Sito e Google",
      "Agenti o rivenditori",
      "Fiere ed eventi",
      "Contatto diretto (telefono, visite)",
      "Gare e bandi"
     ]
    },
    {
     "k": "testo",
     "t": "Quanto spendete in marketing al mese?",
     "h": "In euro. Scrivi il numero, oppure «non lo so»."
    },
    {
     "k": "scala",
     "t": "Quanto spesso i clienti pagano in ritardo?",
     "a": "Mai",
     "b": "Sempre"
    },
    {
     "k": "para",
     "t": "Ci sono clienti che non conviene più servire? Perché li tenete?"
    }
   ]
  },
  {
   "t": "Controllo dei numeri",
   "d": "Come vengono tenuti sotto controllo i conti.",
   "q": [
    {
     "k": "scelta",
     "t": "Ogni quanto guardi i numeri dell'azienda?",
     "c": [
      "Ogni settimana",
      "Ogni mese",
      "Ogni tre mesi",
      "Solo a fine anno con il commercialista",
      "Quasi mai"
     ]
    },
    {
     "k": "scelta",
     "t": "Chi tiene i conti?",
     "c": [
      "Il commercialista",
      "Un'amministrazione interna",
      "Io personalmente",
      "Nessuno in modo preciso"
     ]
    },
    {
     "k": "scelta",
     "t": "Sai quanto dovete fatturare ogni mese per andare in pareggio?",
     "c": [
      "Sì, con precisione",
      "Più o meno",
      "No"
     ]
    },
    {
     "k": "scelta",
     "t": "Fate un budget annuale?",
     "c": [
      "Sì, e lo controlliamo durante l'anno",
      "Sì, ma non lo controlliamo",
      "No"
     ]
    },
    {
     "k": "scelta",
     "t": "Usate un gestionale?",
     "c": [
      "Sì e lo usiamo bene",
      "Sì ma poco",
      "No, usiamo fogli Excel",
      "No, niente"
     ]
    },
    {
     "k": "multi",
     "t": "Quali numeri controllate regolarmente?",
     "c": [
      "Fatturato",
      "Margini per prodotto",
      "Margini per cliente",
      "Incassi e liquidità",
      "Costi",
      "Produttività del personale",
      "Nessuno"
     ]
    }
   ]
  },
  {
   "t": "Tu e il tuo tempo",
   "d": "Spesso il limite dell'azienda è il tempo di chi la guida.",
   "q": [
    {
     "k": "testo",
     "t": "Quante ore lavori a settimana?",
     "h": "Scrivi il numero, oppure «non lo so»."
    },
    {
     "k": "testo",
     "t": "Che parte del tuo tempo va nel lavoro operativo (%)?",
     "h": "Produrre, consegnare, rispondere, risolvere urgenze. Scrivi il numero, oppure «non lo so»."
    },
    {
     "k": "scelta",
     "t": "Se sparissi per un mese, l'azienda…",
     "c": [
      "Andrebbe avanti senza problemi",
      "Rallenterebbe",
      "Si bloccherebbe in parte",
      "Si fermerebbe"
     ]
    },
    {
     "k": "scala",
     "t": "Come stai oggi, come energia e motivazione?",
     "a": "A terra",
     "b": "Al massimo"
    }
   ]
  },
  {
   "t": "Per finire",
   "d": "Il tuo punto di vista.",
   "q": [
    {
     "k": "para",
     "t": "Secondo te, perché l'azienda perde soldi pur fatturando molto?",
     "r": 1
    },
    {
     "k": "para",
     "t": "Qual è il miglior risultato che avete avuto? Quando, e cosa c'era di diverso?"
    },
    {
     "k": "testo",
     "t": "Che risultato vuoi ottenere tra 12 mesi?",
     "h": "Per esempio: tornare in utile di 50.000 €."
    },
    {
     "k": "para",
     "t": "Cosa sei disposto a cambiare da subito?"
    },
    {
     "k": "para",
     "t": "C'è qualcosa che non vuoi assolutamente cambiare?"
    },
    {
     "k": "multi",
     "t": "Quali documenti puoi condividere con il coach?",
     "c": [
      "Bilanci degli ultimi 2 anni",
      "Situazione contabile dell'anno in corso",
      "Conto economico per prodotto o per cliente",
      "Listino prezzi",
      "Elenco dei clienti principali con il fatturato",
      "Organigramma",
      "Estratti conto degli ultimi 6 mesi"
     ],
     "h": "Mandali al tuo coach per email o WhatsApp dopo aver inviato il questionario."
    },
    {
     "k": "para",
     "t": "Vuoi aggiungere qualcosa?"
    }
   ]
  }
 ]
};

/**
 * Crea il modulo Google del check-up e il foglio delle risposte.
 * Come si usa: incolla tutto in un nuovo progetto su script.google.com,
 * scegli la funzione creaQuestionario e premi Esegui.
 */
function creaQuestionario() {
  var form = FormApp.create(DATI.titolo);
  form.setDescription(DATI.descrizione);
  form.setProgressBar(true);
  form.setAllowResponseEdits(true);
  form.setConfirmationMessage("Grazie! Il tuo coach leggerà le risposte prima del vostro incontro. Ricordati di mandargli i documenti che hai indicato.");
  DATI.sezioni.forEach(function (s, i) {
    if (i > 0) form.addPageBreakItem().setTitle(s.t).setHelpText(s.d || "");
    else form.addSectionHeaderItem().setTitle(s.t).setHelpText(s.d || "");
    s.q.forEach(function (q) {
      var item;
      if (q.k === "testo") item = form.addTextItem();
      else if (q.k === "para") item = form.addParagraphTextItem();
      else if (q.k === "scelta") { item = form.addMultipleChoiceItem(); item.setChoiceValues(q.c); }
      else if (q.k === "multi") { item = form.addCheckboxItem(); item.setChoiceValues(q.c); }
      else if (q.k === "scala") { item = form.addScaleItem(); item.setBounds(1, 5).setLabels(q.a, q.b); }
      item.setTitle(q.t);
      if (q.h) item.setHelpText(q.h);
      if (q.r) item.setRequired(true);
    });
  });
  var foglio = SpreadsheetApp.create("Risposte - " + DATI.titolo);
  form.setDestination(FormApp.DestinationType.SPREADSHEET, foglio.getId());
  Logger.log("LINK DA CONDIVIDERE: " + form.getPublishedUrl());
  Logger.log("Per modificare il modulo: " + form.getEditUrl());
  Logger.log("Foglio delle risposte: " + foglio.getUrl());
}
