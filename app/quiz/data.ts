// Dati del test attitudinale: tratti, domande, attività e settori.

export type Tratto =
  | "relazione"
  | "persuasione"
  | "analisi"
  | "creativita"
  | "manualita"
  | "organizzazione"
  | "rischio"
  | "leadership"
  | "empatia"
  | "digitale"
  | "autonomia"
  | "fisico";

export type Pesi = Partial<Record<Tratto, number>>;

export const TRATTI: Record<Tratto, { nome: string; profilo: string; descrizione: string }> = {
  relazione: {
    nome: "Relazione",
    profilo: "Il Connettore",
    descrizione: "Stai bene tra le persone e crei rapporti con facilità.",
  },
  persuasione: {
    nome: "Persuasione",
    profilo: "Il Venditore nato",
    descrizione: "Sai convincere e portare gli altri a una decisione.",
  },
  analisi: {
    nome: "Analisi",
    profilo: "L'Analista",
    descrizione: "Ragioni con numeri e dati, prima di decidere misuri.",
  },
  creativita: {
    nome: "Creatività",
    profilo: "Il Creativo",
    descrizione: "Hai idee, sai comunicare e dare forma a contenuti.",
  },
  manualita: {
    nome: "Manualità",
    profilo: "Il Costruttore",
    descrizione: "Ti piace il lavoro concreto e vedere il risultato con i tuoi occhi.",
  },
  organizzazione: {
    nome: "Organizzazione",
    profilo: "L'Organizzatore",
    descrizione: "Metodo, procedure, scadenze: con te le cose funzionano.",
  },
  rischio: {
    nome: "Propensione al rischio",
    profilo: "L'Intraprendente",
    descrizione: "Accetti l'incertezza in cambio di un potenziale più alto.",
  },
  leadership: {
    nome: "Leadership",
    profilo: "Il Leader",
    descrizione: "Ti viene naturale guidare un gruppo e prendere decisioni.",
  },
  empatia: {
    nome: "Empatia",
    profilo: "L'Empatico",
    descrizione: "Capisci le persone e sai prenderti cura di loro.",
  },
  digitale: {
    nome: "Digitale",
    profilo: "Il Nativo digitale",
    descrizione: "Impari strumenti e software in fretta, da solo.",
  },
  autonomia: {
    nome: "Autonomia",
    profilo: "L'Indipendente",
    descrizione: "Rendi al massimo quando decidi tu come e quando lavorare.",
  },
  fisico: {
    nome: "Energia fisica",
    profilo: "L'Atleta",
    descrizione: "Movimento, sport e benessere sono parte di te.",
  },
};

export type DomandaScala = {
  id: string;
  tipo: "scala";
  testo: string;
  pesi: Pesi;
};

export type DomandaScelta = {
  id: string;
  tipo: "scelta";
  testo: string;
  opzioni: { testo: string; pesi: Pesi }[];
};

export type Capitale = "basso" | "medio" | "alto";
export type Modalita = "online" | "territorio" | "misto";
export type Modello = "provvigioni" | "freelance" | "impresa";

export type DomandaVincolo = {
  id: "capitale" | "tempo" | "modalita" | "modello";
  tipo: "vincolo";
  testo: string;
  opzioni: { testo: string; valore: string }[];
};

export type Domanda = DomandaScala | DomandaScelta | DomandaVincolo;

export const SCALA = [
  "Per niente",
  "Poco",
  "Abbastanza",
  "Molto",
  "Del tutto",
];

export const DOMANDE: Domanda[] = [
  { id: "q1", tipo: "scala", testo: "Parlare con persone che non conosco mi carica, non mi stanca.", pesi: { relazione: 1 } },
  { id: "q2", tipo: "scala", testo: "Convincere qualcuno a prendere una decisione mi dà soddisfazione.", pesi: { persuasione: 1 } },
  { id: "q3", tipo: "scala", testo: "Un \"no\" non mi blocca: passo subito al prossimo.", pesi: { persuasione: 0.6, rischio: 0.4 } },
  { id: "q4", tipo: "scala", testo: "Mi piace lavorare con numeri, fogli di calcolo e dati.", pesi: { analisi: 1 } },
  {
    id: "s1",
    tipo: "scelta",
    testo: "Il tuo sabato libero ideale è…",
    opzioni: [
      { testo: "Organizzare una cena o un'uscita con tanta gente", pesi: { relazione: 0.6, organizzazione: 0.4 } },
      { testo: "Sistemare, montare o costruire qualcosa", pesi: { manualita: 1 } },
      { testo: "Creare un video, una grafica o un progetto creativo", pesi: { creativita: 0.7, digitale: 0.3 } },
      { testo: "Studiare un'opportunità di guadagno o di investimento", pesi: { analisi: 0.5, rischio: 0.5 } },
      { testo: "Allenarmi o fare sport all'aperto", pesi: { fisico: 1 } },
    ],
  },
  { id: "q5", tipo: "scala", testo: "Mi vengono spesso idee per contenuti, testi, video o grafiche.", pesi: { creativita: 1 } },
  { id: "q6", tipo: "scala", testo: "Preferisco lavorare con le mani piuttosto che stare al computer.", pesi: { manualita: 1, digitale: -0.4 } },
  { id: "q7", tipo: "scala", testo: "Imparo da solo nuovi software o app senza difficoltà.", pesi: { digitale: 1 } },
  {
    id: "s2",
    tipo: "scelta",
    testo: "In un progetto di gruppo di solito sei quello che…",
    opzioni: [
      { testo: "Trascina gli altri e decide la direzione", pesi: { leadership: 1 } },
      { testo: "Tiene i rapporti e media quando ci sono tensioni", pesi: { empatia: 0.6, relazione: 0.4 } },
      { testo: "Fa i conti e prepara il piano", pesi: { analisi: 0.5, organizzazione: 0.5 } },
      { testo: "Porta le idee nuove", pesi: { creativita: 1 } },
      { testo: "Si rimbocca le maniche ed esegue", pesi: { manualita: 0.6, organizzazione: 0.4 } },
    ],
  },
  { id: "q8", tipo: "scala", testo: "Tengo le cose in ordine: liste, scadenze, procedure.", pesi: { organizzazione: 1 } },
  { id: "q9", tipo: "scala", testo: "Accetterei un guadagno variabile in cambio di un potenziale più alto.", pesi: { rischio: 1 } },
  { id: "q10", tipo: "scala", testo: "Mi viene naturale guidare un gruppo e dire agli altri cosa fare.", pesi: { leadership: 1 } },
  {
    id: "s3",
    tipo: "scelta",
    testo: "Cosa ti motiva di più nel lavoro?",
    opzioni: [
      { testo: "Guadagnare in base ai risultati che porto", pesi: { persuasione: 0.5, rischio: 0.5 } },
      { testo: "Aiutare concretamente le persone", pesi: { empatia: 1 } },
      { testo: "Costruire qualcosa di mio, con una squadra", pesi: { leadership: 0.6, autonomia: 0.4 } },
      { testo: "Avere un percorso chiaro e stabile", pesi: { organizzazione: 1, rischio: -0.5 } },
      { testo: "Lavorare da dove voglio", pesi: { digitale: 0.6, autonomia: 0.4 } },
    ],
  },
  { id: "q11", tipo: "scala", testo: "Le persone vengono da me per sfogarsi o chiedere un consiglio.", pesi: { empatia: 1 } },
  { id: "q12", tipo: "scala", testo: "Lavoro meglio quando nessuno mi dice come e quando farlo.", pesi: { autonomia: 1 } },
  { id: "q13", tipo: "scala", testo: "Investirei parte dei miei risparmi per avviare un'attività mia.", pesi: { rischio: 0.6, autonomia: 0.4 } },
  {
    id: "s4",
    tipo: "scelta",
    testo: "Davanti a un problema tecnico (PC, impianto, app che non va)…",
    opzioni: [
      { testo: "Cerco un tutorial e lo risolvo da solo", pesi: { digitale: 0.7, autonomia: 0.3 } },
      { testo: "Apro, smonto e ci metto le mani", pesi: { manualita: 1 } },
      { testo: "Trovo la persona giusta e la coinvolgo", pesi: { relazione: 0.5, leadership: 0.5 } },
      { testo: "Lo analizzo passo per passo finché trovo la causa", pesi: { analisi: 1 } },
    ],
  },
  { id: "q14", tipo: "scala", testo: "Faccio attività fisica con costanza e curo il mio corpo.", pesi: { fisico: 1 } },
  { id: "q15", tipo: "scala", testo: "So scrivere e spiegare le cose in modo chiaro e coinvolgente.", pesi: { creativita: 0.6, persuasione: 0.4 } },
  { id: "q16", tipo: "scala", testo: "Mi diverte trattare sul prezzo e chiudere un affare.", pesi: { persuasione: 0.7, analisi: 0.3 } },
  {
    id: "s5",
    tipo: "scelta",
    testo: "In quale ambiente ti vedi meglio?",
    opzioni: [
      { testo: "Al telefono o in riunione con i clienti", pesi: { persuasione: 0.5, relazione: 0.5 } },
      { testo: "Tra cantieri, case e impianti", pesi: { manualita: 1 } },
      { testo: "Al computer, anche da casa", pesi: { digitale: 1 } },
      { testo: "In palestra o all'aria aperta", pesi: { fisico: 1 } },
      { testo: "In un locale o negozio aperto al pubblico", pesi: { relazione: 0.6, organizzazione: 0.4 } },
      { testo: "Tra eventi, viaggi e situazioni sempre nuove", pesi: { relazione: 0.5, creativita: 0.5 } },
    ],
  },
  { id: "q17", tipo: "scala", testo: "Quando qualcuno è in difficoltà, capisco subito di cosa ha bisogno.", pesi: { empatia: 0.7, relazione: 0.3 } },
  { id: "q18", tipo: "scala", testo: "Mi piace coordinare il lavoro di altre persone e controllare che sia fatto bene.", pesi: { leadership: 0.6, organizzazione: 0.4 } },
  {
    id: "s6",
    tipo: "scelta",
    testo: "Sotto pressione tu…",
    opzioni: [
      { testo: "Accelero: la pressione mi dà energia", pesi: { rischio: 0.5, leadership: 0.5 } },
      { testo: "Divido tutto in passi e mi organizzo", pesi: { organizzazione: 1 } },
      { testo: "Chiedo supporto e collaboro con gli altri", pesi: { empatia: 0.5, relazione: 0.5 } },
      { testo: "Ho bisogno di calma e di tempo per ragionare", pesi: { analisi: 0.6, rischio: -0.4 } },
    ],
  },
  {
    id: "capitale",
    tipo: "vincolo",
    testo: "Quanto potresti investire per partire?",
    opzioni: [
      { testo: "Meno di 2.000 €", valore: "basso" },
      { testo: "Tra 2.000 e 15.000 €", valore: "medio" },
      { testo: "Più di 15.000 €", valore: "alto" },
    ],
  },
  {
    id: "tempo",
    tipo: "vincolo",
    testo: "Quanto tempo puoi dedicarci all'inizio?",
    opzioni: [
      { testo: "Part-time: meno di 20 ore a settimana", valore: "parttime" },
      { testo: "Full-time", valore: "fulltime" },
    ],
  },
  {
    id: "modalita",
    tipo: "vincolo",
    testo: "Come preferisci lavorare?",
    opzioni: [
      { testo: "Online, da remoto", valore: "online" },
      { testo: "Sul territorio, a contatto diretto", valore: "territorio" },
      { testo: "Mi va bene tutto", valore: "misto" },
    ],
  },
  {
    id: "modello",
    tipo: "vincolo",
    testo: "Quale strada ti attira di più?",
    opzioni: [
      { testo: "Lavorare a provvigione per un'azienda strutturata", valore: "provvigioni" },
      { testo: "Libero professionista con i miei clienti", valore: "freelance" },
      { testo: "Avviare un'impresa e costruire una squadra", valore: "impresa" },
      { testo: "Non lo so ancora", valore: "indifferente" },
    ],
  },
];

export type Attivita = {
  id: string;
  nome: string;
  settore: string;
  modello: Modello;
  formazione: string;
  reddito: string;
  capitale: Capitale;
  modalita: Modalita;
  pesi: Pesi;
  descrizione: string;
  primiPassi: string[];
};

export const ATTIVITA: Attivita[] = [
  {
    id: "closer",
    nome: "Closer / venditore high-ticket da remoto",
    settore: "Vendite e consulenza",
    modello: "provvigioni",
    formazione: "2–4 mesi",
    reddito: "3.000–8.000 €/mese",
    capitale: "basso",
    modalita: "online",
    pesi: { persuasione: 1, relazione: 0.6, rischio: 0.5, empatia: 0.3, autonomia: 0.3, digitale: 0.2 },
    descrizione: "Chiudi in videochiamata le vendite di servizi e percorsi ad alto valore per aziende e formatori, pagato a provvigione.",
    primiPassi: [
      "Studia le basi della vendita consulenziale e della gestione obiezioni",
      "Parti come appointment setter per fare pratica sulle chiamate",
      "Candidati come closer per aziende con offerte da almeno 2.000 €",
    ],
  },
  {
    id: "agente-immobiliare",
    nome: "Agente immobiliare",
    settore: "Immobiliare",
    modello: "provvigioni",
    formazione: "6–10 mesi (corso abilitante + esame in Camera di Commercio)",
    reddito: "3.000–10.000 €/mese",
    capitale: "basso",
    modalita: "territorio",
    pesi: { persuasione: 0.9, relazione: 0.9, rischio: 0.5, autonomia: 0.4, organizzazione: 0.3 },
    descrizione: "Acquisisci immobili, li promuovi e accompagni le compravendite guadagnando sulla provvigione.",
    primiPassi: [
      "Iscriviti al corso abilitante per agenti d'affari in mediazione",
      "Entra in un'agenzia strutturata già durante il corso",
      "Scegli una zona e diventane il riferimento",
    ],
  },
  {
    id: "agente-commercio",
    nome: "Agente di commercio B2B (energia, telefonia, beni strumentali)",
    settore: "Vendite e consulenza",
    modello: "provvigioni",
    formazione: "1–3 mesi",
    reddito: "3.000–7.000 €/mese",
    capitale: "basso",
    modalita: "territorio",
    pesi: { persuasione: 1, relazione: 0.7, autonomia: 0.5, rischio: 0.4, organizzazione: 0.3 },
    descrizione: "Visiti aziende e attività del territorio proponendo prodotti e servizi, con provvigioni e spesso rendite ricorrenti.",
    primiPassi: [
      "Verifica i requisiti per l'iscrizione come agente di commercio",
      "Scegli un mandato con provvigioni ricorrenti (energia, software, noleggio)",
      "Costruisci un'agenda di 15–20 visite a settimana",
    ],
  },
  {
    id: "mediatore",
    nome: "Consulente mutui e prestiti (collaboratore di mediazione creditizia)",
    settore: "Finanza e credito",
    modello: "provvigioni",
    formazione: "4–8 mesi (prova valutativa OAM)",
    reddito: "3.000–7.000 €/mese",
    capitale: "basso",
    modalita: "misto",
    pesi: { persuasione: 0.7, analisi: 0.6, relazione: 0.6, organizzazione: 0.5, empatia: 0.4 },
    descrizione: "Aiuti famiglie e imprese a ottenere mutui e finanziamenti, guadagnando sulle pratiche concluse.",
    primiPassi: [
      "Preparati per la prova valutativa OAM",
      "Entra in una società di mediazione creditizia",
      "Crea accordi con agenzie immobiliari che ti passano clienti",
    ],
  },
  {
    id: "media-buyer",
    nome: "Media buyer (Meta / Google Ads) per aziende",
    settore: "Marketing digitale",
    modello: "freelance",
    formazione: "4–8 mesi",
    reddito: "3.000–8.000 €/mese",
    capitale: "basso",
    modalita: "online",
    pesi: { analisi: 0.9, digitale: 0.9, autonomia: 0.5, rischio: 0.3, creativita: 0.3 },
    descrizione: "Gestisci le campagne pubblicitarie online delle aziende e ottimizzi i numeri: costo per contatto, vendite, ritorno.",
    primiPassi: [
      "Studia Meta Ads e Google Ads con budget di prova piccoli",
      "Fai i primi 2–3 casi studio con attività locali",
      "Specializzati in un settore e proponi un canone mensile",
    ],
  },
  {
    id: "copywriter",
    nome: "Copywriter a risposta diretta / email marketing",
    settore: "Marketing digitale",
    modello: "freelance",
    formazione: "6–10 mesi",
    reddito: "3.000–7.000 €/mese",
    capitale: "basso",
    modalita: "online",
    pesi: { creativita: 0.8, persuasione: 0.6, autonomia: 0.6, digitale: 0.5, analisi: 0.3 },
    descrizione: "Scrivi pagine di vendita, email e annunci che fanno vendere. Si viene pagati a progetto o con percentuale sui risultati.",
    primiPassi: [
      "Scrivi ogni giorno: copia a mano lettere di vendita di successo",
      "Costruisci un portfolio con 3–5 lavori",
      "Proponiti a creator e e-commerce per gestire le loro email",
    ],
  },
  {
    id: "video-editor",
    nome: "Video editor per creator e aziende (video brevi)",
    settore: "Contenuti e media",
    modello: "freelance",
    formazione: "3–6 mesi",
    reddito: "3.000–6.000 €/mese",
    capitale: "basso",
    modalita: "online",
    pesi: { creativita: 0.9, digitale: 0.9, autonomia: 0.6, organizzazione: 0.3 },
    descrizione: "Monti reel, short e video YouTube per chi pubblica contenuti ogni giorno e non ha tempo di farlo.",
    primiPassi: [
      "Impara CapCut e Premiere/DaVinci con progetti reali",
      "Rifai 10 video di creator famosi come portfolio",
      "Proponi pacchetti mensili a creator e professionisti",
    ],
  },
  {
    id: "smm",
    nome: "Social media manager per attività locali",
    settore: "Marketing digitale",
    modello: "freelance",
    formazione: "3–6 mesi",
    reddito: "3.000–6.000 €/mese (con 6–10 clienti)",
    capitale: "basso",
    modalita: "misto",
    pesi: { creativita: 0.7, digitale: 0.7, relazione: 0.5, organizzazione: 0.5, persuasione: 0.3 },
    descrizione: "Gestisci i social di ristoranti, studi, negozi e professionisti: piano editoriale, contenuti, pubblicazione.",
    primiPassi: [
      "Impara a pianificare contenuti e a girare video con lo smartphone",
      "Fai un primo lavoro a prezzo ridotto per avere un caso reale",
      "Vendi un canone mensile fisso a 6–10 attività della tua zona",
    ],
  },
  {
    id: "automazioni-ai",
    nome: "Consulente automazioni e AI per piccole imprese",
    settore: "Tecnologia e AI",
    modello: "freelance",
    formazione: "6–12 mesi",
    reddito: "3.500–9.000 €/mese",
    capitale: "basso",
    modalita: "online",
    pesi: { digitale: 1, analisi: 0.8, organizzazione: 0.5, autonomia: 0.5, persuasione: 0.3 },
    descrizione: "Colleghi gli strumenti di un'azienda e automatizzi preventivi, email, CRM e assistenza con strumenti no-code e AI.",
    primiPassi: [
      "Impara Make o Zapier e gli strumenti AI più usati",
      "Automatizza 3 processi reali (tuoi o di conoscenti)",
      "Vendi progetti chiavi in mano più un canone di manutenzione",
    ],
  },
  {
    id: "siti-web",
    nome: "Creatore di siti e landing page (no-code)",
    settore: "Tecnologia e AI",
    modello: "freelance",
    formazione: "3–6 mesi",
    reddito: "3.000–6.000 €/mese",
    capitale: "basso",
    modalita: "online",
    pesi: { digitale: 0.9, creativita: 0.6, autonomia: 0.6, organizzazione: 0.4 },
    descrizione: "Realizzi siti e pagine di vendita per professionisti e piccole imprese con strumenti come WordPress, Webflow o Framer.",
    primiPassi: [
      "Impara uno strumento no-code fino in fondo",
      "Crea 3 siti dimostrativi per settori diversi",
      "Aggiungi un canone di manutenzione per avere entrate ricorrenti",
    ],
  },
  {
    id: "personal-trainer",
    nome: "Personal trainer / coach fitness (anche online)",
    settore: "Benessere e sport",
    modello: "freelance",
    formazione: "3–6 mesi (certificazione)",
    reddito: "3.000–6.000 €/mese",
    capitale: "basso",
    modalita: "misto",
    pesi: { fisico: 1, empatia: 0.6, relazione: 0.6, persuasione: 0.4, autonomia: 0.4 },
    descrizione: "Segui clienti in presenza e online con programmi di allenamento personalizzati e percorsi a pacchetto.",
    primiPassi: [
      "Ottieni una certificazione riconosciuta da un ente sportivo",
      "Lavora in una palestra per costruire la clientela",
      "Aggiungi il coaching online per non dipendere solo dalle ore",
    ],
  },
  {
    id: "fotovoltaico",
    nome: "Installatore fotovoltaico e climatizzazione",
    settore: "Energia e impianti",
    modello: "impresa",
    formazione: "6–12 mesi (anche patentino F-GAS)",
    reddito: "3.500–8.000 €/mese",
    capitale: "medio",
    modalita: "territorio",
    pesi: { manualita: 1, organizzazione: 0.5, autonomia: 0.4, analisi: 0.3, rischio: 0.3 },
    descrizione: "Installi pannelli solari, pompe di calore e climatizzatori: un settore con tanta domanda e pochi tecnici.",
    primiPassi: [
      "Fai un corso per installatori e il patentino F-GAS",
      "Lavora qualche mese con un'impresa installatrice",
      "Apri la partita IVA e collabora con chi vende gli impianti",
    ],
  },
  {
    id: "sicurezza-domotica",
    nome: "Installatore videosorveglianza, allarmi e domotica",
    settore: "Energia e impianti",
    modello: "impresa",
    formazione: "4–8 mesi",
    reddito: "3.000–7.000 €/mese",
    capitale: "medio",
    modalita: "territorio",
    pesi: { manualita: 0.9, digitale: 0.5, organizzazione: 0.4, autonomia: 0.4 },
    descrizione: "Installi e mantieni impianti di sicurezza e casa intelligente per famiglie, negozi e aziende.",
    primiPassi: [
      "Segui un corso sui principali sistemi di allarme e videosorveglianza",
      "Affiancati a un installatore esperto",
      "Vendi contratti di manutenzione annuale",
    ],
  },
  {
    id: "general-contractor",
    nome: "Impresa di ristrutturazioni / general contractor",
    settore: "Edilizia e casa",
    modello: "impresa",
    formazione: "6–12 mesi (gestione cantiere e sicurezza)",
    reddito: "5.000–15.000 €/mese",
    capitale: "medio",
    modalita: "territorio",
    pesi: { leadership: 0.9, organizzazione: 0.8, rischio: 0.6, manualita: 0.5, persuasione: 0.5 },
    descrizione: "Prendi in carico la ristrutturazione dal preventivo alla consegna, coordinando artigiani e fornitori.",
    primiPassi: [
      "Impara preventivi, capitolati e normativa di sicurezza",
      "Costruisci una rete di artigiani affidabili",
      "Parti da piccoli lavori (bagni, cucine) e cresci",
    ],
  },
  {
    id: "property-manager",
    nome: "Property manager di affitti brevi",
    settore: "Immobiliare",
    modello: "impresa",
    formazione: "2–4 mesi",
    reddito: "3.000–8.000 €/mese (con 10–15 immobili)",
    capitale: "basso",
    modalita: "territorio",
    pesi: { organizzazione: 0.9, relazione: 0.5, digitale: 0.5, persuasione: 0.4, empatia: 0.3 },
    descrizione: "Gestisci gli appartamenti dei proprietari su Airbnb e Booking trattenendo una percentuale sugli affitti.",
    primiPassi: [
      "Studia prezzi, piattaforme e normativa locale degli affitti brevi",
      "Trova i primi 2–3 proprietari nella tua città",
      "Organizza pulizie e check-in con collaboratori di fiducia",
    ],
  },
  {
    id: "ecommerce",
    nome: "E-commerce / brand online di nicchia",
    settore: "Commercio online",
    modello: "impresa",
    formazione: "4–8 mesi",
    reddito: "3.000–15.000 €/mese (molto variabile)",
    capitale: "medio",
    modalita: "online",
    pesi: { digitale: 0.8, rischio: 0.8, analisi: 0.7, autonomia: 0.6, creativita: 0.4 },
    descrizione: "Vendi online prodotti di una nicchia precisa, curando marchio, pubblicità e margini.",
    primiPassi: [
      "Scegli una nicchia con margini di almeno il 50%",
      "Testa la domanda con poco budget prima di riempire il magazzino",
      "Impara la pubblicità online o affidala a un professionista",
    ],
  },
  {
    id: "pulizie",
    nome: "Impresa di pulizie professionali per aziende e condomini",
    settore: "Servizi alle imprese",
    modello: "impresa",
    formazione: "1–3 mesi",
    reddito: "4.000–10.000 €/mese (con una squadra)",
    capitale: "medio",
    modalita: "territorio",
    pesi: { organizzazione: 0.9, leadership: 0.8, manualita: 0.4, persuasione: 0.4, rischio: 0.4 },
    descrizione: "Servizio con contratti ricorrenti: uffici, condomini, negozi. Il guadagno cresce con la squadra.",
    primiPassi: [
      "Apri l'attività e verifica i requisiti per la tua provincia",
      "Prendi i primi contratti con amministratori di condominio e uffici",
      "Assumi e forma una squadra, tu passi alla gestione",
    ],
  },
  {
    id: "assistenza-domiciliare",
    nome: "Agenzia di assistenza domiciliare (badanti, colf, babysitter)",
    settore: "Servizi alla persona",
    modello: "impresa",
    formazione: "2–4 mesi",
    reddito: "4.000–10.000 €/mese",
    capitale: "medio",
    modalita: "territorio",
    pesi: { empatia: 0.9, organizzazione: 0.7, relazione: 0.6, leadership: 0.5 },
    descrizione: "Selezioni e gestisci assistenti per famiglie con anziani o bambini: un bisogno in forte crescita.",
    primiPassi: [
      "Studia contratti di lavoro domestico e normativa",
      "Crea una rete di assistenti selezionati e affidabili",
      "Fai accordi con medici, farmacie e strutture della zona",
    ],
  },
  {
    id: "event-planner",
    nome: "Wedding & event planner",
    settore: "Eventi e turismo",
    modello: "freelance",
    formazione: "3–6 mesi",
    reddito: "3.000–8.000 €/mese (stagionale)",
    capitale: "basso",
    modalita: "territorio",
    pesi: { organizzazione: 0.9, relazione: 0.8, creativita: 0.7, leadership: 0.4, empatia: 0.3 },
    descrizione: "Organizzi matrimoni, eventi privati e aziendali coordinando location, fornitori e tempi.",
    primiPassi: [
      "Affiancati a un planner o a una location per una stagione",
      "Costruisci la tua rete di fornitori con commissioni concordate",
      "Mostra i tuoi eventi sui social con foto e video",
    ],
  },
  {
    id: "recruiter",
    nome: "Recruiter / head hunter freelance",
    settore: "Risorse umane",
    modello: "freelance",
    formazione: "3–6 mesi",
    reddito: "3.000–8.000 €/mese",
    capitale: "basso",
    modalita: "online",
    pesi: { relazione: 0.8, persuasione: 0.6, empatia: 0.5, organizzazione: 0.4, analisi: 0.3 },
    descrizione: "Trovi i candidati giusti per le aziende e vieni pagato per ogni assunzione, spesso il 15–20% della RAL.",
    primiPassi: [
      "Impara la ricerca candidati su LinkedIn e i colloqui",
      "Specializzati in profili difficili da trovare (tecnici, vendite)",
      "Lavora con 3–5 aziende con un compenso a successo",
    ],
  },
  {
    id: "food-truck",
    nome: "Food truck / street food",
    settore: "Ristorazione",
    modello: "impresa",
    formazione: "1–3 mesi (HACCP e requisiti per la somministrazione)",
    reddito: "3.000–9.000 €/mese",
    capitale: "alto",
    modalita: "territorio",
    pesi: { rischio: 0.8, manualita: 0.6, relazione: 0.5, fisico: 0.5, creativita: 0.4, leadership: 0.3 },
    descrizione: "Un format di cibo semplice e riconoscibile, venduto in eventi, fiere e posteggi ad alto passaggio.",
    primiPassi: [
      "Scegli un prodotto con pochi ingredienti e margini alti",
      "Ottieni HACCP e requisiti per la somministrazione",
      "Prenota eventi e fiere prima di acquistare il mezzo",
    ],
  },
  {
    id: "videomaker",
    nome: "Fotografo / videomaker per immobili, aziende ed eventi",
    settore: "Contenuti e media",
    modello: "freelance",
    formazione: "4–8 mesi",
    reddito: "3.000–6.000 €/mese",
    capitale: "medio",
    modalita: "territorio",
    pesi: { creativita: 0.9, autonomia: 0.6, digitale: 0.5, relazione: 0.4, manualita: 0.3 },
    descrizione: "Realizzi foto e video professionali per agenzie immobiliari, aziende e professionisti.",
    primiPassi: [
      "Impara a usare una fotocamera e un drone",
      "Proponi servizi fotografici alle agenzie immobiliari della zona",
      "Offri pacchetti mensili di contenuti alle aziende",
    ],
  },
  {
    id: "obm",
    nome: "Online business manager / assistente virtuale senior",
    settore: "Servizi alle imprese",
    modello: "freelance",
    formazione: "3–6 mesi",
    reddito: "3.000–5.000 €/mese",
    capitale: "basso",
    modalita: "online",
    pesi: { organizzazione: 1, digitale: 0.7, analisi: 0.4, autonomia: 0.4, empatia: 0.2 },
    descrizione: "Gestisci progetti, collaboratori e strumenti di imprenditori e professionisti da remoto.",
    primiPassi: [
      "Impara gli strumenti di gestione progetti e CRM",
      "Parti come assistente per 1–2 imprenditori",
      "Passa alla gestione completa dell'operatività con un canone più alto",
    ],
  },
  {
    id: "broker-auto",
    nome: "Broker noleggio a lungo termine e auto usate",
    settore: "Automotive",
    modello: "provvigioni",
    formazione: "1–3 mesi",
    reddito: "3.000–8.000 €/mese",
    capitale: "basso",
    modalita: "misto",
    pesi: { persuasione: 0.9, relazione: 0.6, analisi: 0.4, rischio: 0.4 },
    descrizione: "Trovi l'auto o il noleggio giusto per privati e aziende e guadagni su ogni contratto.",
    primiPassi: [
      "Collabora con un broker o una società di noleggio",
      "Punta su partite IVA e piccole aziende",
      "Chiedi presentazioni a ogni cliente soddisfatto",
    ],
  },
  {
    id: "creator",
    nome: "Creator / formatore con corsi e community online",
    settore: "Formazione e contenuti",
    modello: "impresa",
    formazione: "6–12 mesi",
    reddito: "3.000–20.000 €/mese (molto variabile)",
    capitale: "basso",
    modalita: "online",
    pesi: { creativita: 0.7, autonomia: 0.7, persuasione: 0.6, digitale: 0.6, rischio: 0.6, relazione: 0.5, leadership: 0.3 },
    descrizione: "Costruisci un pubblico su un tema che conosci e lo trasformi in corsi, consulenze o community a pagamento.",
    primiPassi: [
      "Scegli un tema in cui porti risultati concreti",
      "Pubblica ogni giorno per 6 mesi su una piattaforma",
      "Lancia una prima offerta semplice prima del corso completo",
    ],
  },
  {
    id: "franchising",
    nome: "Punto vendita in franchising",
    settore: "Commercio e franchising",
    modello: "impresa",
    formazione: "1–3 mesi (formazione del franchisor)",
    reddito: "3.000–10.000 €/mese",
    capitale: "alto",
    modalita: "territorio",
    pesi: { organizzazione: 0.8, leadership: 0.7, relazione: 0.5, rischio: 0.5, persuasione: 0.3 },
    descrizione: "Apri un'attività con un marchio e un metodo già collaudati: tu gestisci il punto vendita e la squadra.",
    primiPassi: [
      "Confronta più marchi: investimento, royalty, tempi di rientro",
      "Parla con almeno 3 affiliati già attivi",
      "Valuta la zona con dati di passaggio e concorrenza",
    ],
  },
];

// Settori imprenditoriali: idee di attività in proprio per ogni settore.
export const SETTORI: Record<string, { descrizione: string; idee: string[] }> = {
  "Vendite e consulenza": {
    descrizione: "Vendere servizi e prodotti ad alto valore, da soli o con una rete.",
    idee: ["Agenzia di vendita in outsourcing per altre aziende", "Rete di agenti con mandati ricorrenti"],
  },
  Immobiliare: {
    descrizione: "Case, affitti e compravendite: un mercato che non si ferma mai.",
    idee: ["Agenzia immobiliare di zona", "Società di gestione affitti brevi", "Home staging e servizi per chi vende casa"],
  },
  "Finanza e credito": {
    descrizione: "Accompagnare famiglie e imprese nelle scelte su mutui, prestiti e protezione.",
    idee: ["Studio di consulenza mutui con rete di agenzie partner", "Consulenza su finanza agevolata e bandi per PMI"],
  },
  "Marketing digitale": {
    descrizione: "Portare clienti alle aziende con pubblicità, contenuti e social.",
    idee: ["Agenzia di marketing specializzata in un settore (es. dentisti, palestre)", "Servizio di acquisizione contatti a risultato"],
  },
  "Contenuti e media": {
    descrizione: "Video, foto e contenuti: ogni azienda oggi ne ha bisogno.",
    idee: ["Studio di produzione video per aziende", "Agenzia di editing per creator"],
  },
  "Tecnologia e AI": {
    descrizione: "Strumenti digitali e intelligenza artificiale per far risparmiare tempo alle aziende.",
    idee: ["Agenzia di automazioni e AI per PMI", "Siti e software su misura con canone mensile"],
  },
  "Benessere e sport": {
    descrizione: "Salute, forma fisica e benessere: domanda in crescita costante.",
    idee: ["Studio di personal training", "Coaching fitness online con programmi in abbonamento"],
  },
  "Energia e impianti": {
    descrizione: "Transizione energetica e sicurezza: tanto lavoro, pochi tecnici.",
    idee: ["Impresa installatrice di fotovoltaico e pompe di calore", "Impresa di sicurezza e domotica con contratti di manutenzione"],
  },
  "Edilizia e casa": {
    descrizione: "Ristrutturazioni e manutenzioni: il patrimonio edilizio italiano è vecchio.",
    idee: ["Impresa di ristrutturazioni chiavi in mano", "Servizio di manutenzione per condomini e uffici"],
  },
  "Servizi alle imprese": {
    descrizione: "Servizi ricorrenti di cui le aziende hanno bisogno ogni mese.",
    idee: ["Impresa di pulizie professionali", "Agenzia di assistenza amministrativa e operativa da remoto"],
  },
  "Servizi alla persona": {
    descrizione: "Cura e assistenza: popolazione che invecchia, famiglie che lavorano.",
    idee: ["Agenzia di assistenza domiciliare", "Servizi di babysitting e supporto alle famiglie"],
  },
  "Eventi e turismo": {
    descrizione: "Esperienze, eventi e ospitalità.",
    idee: ["Agenzia di wedding & event planning", "Esperienze turistiche sul territorio"],
  },
  "Risorse umane": {
    descrizione: "Aiutare le aziende a trovare e tenere le persone giuste.",
    idee: ["Agenzia di selezione specializzata", "Servizio di inserimento e formazione del personale"],
  },
  "Commercio online": {
    descrizione: "Vendere prodotti online in tutta Italia e in Europa.",
    idee: ["Brand e-commerce di nicchia", "Negozio online per i prodotti delle aziende locali"],
  },
  Ristorazione: {
    descrizione: "Cibo e ospitalità con format semplici e replicabili.",
    idee: ["Food truck per eventi", "Laboratorio da asporto o consegna a domicilio"],
  },
  Automotive: {
    descrizione: "Auto, noleggio e mobilità per privati e aziende.",
    idee: ["Agenzia di noleggio a lungo termine", "Compravendita di auto usate selezionate"],
  },
  "Formazione e contenuti": {
    descrizione: "Insegnare ciò che sai fare a chi vuole imparare.",
    idee: ["Accademia online con corsi e community", "Formazione in aula per aziende"],
  },
  "Commercio e franchising": {
    descrizione: "Negozi e servizi con marchi e metodi già collaudati.",
    idee: ["Punto vendita in franchising", "Negozio specializzato di quartiere"],
  },
};
