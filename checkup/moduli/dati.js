const NUM="Scrivi il numero, oppure «non lo so».";
const EUR="In euro. Scrivi il numero, oppure «non lo so».";
const T=(t,o={})=>({k:"testo",t,...o}),A=(t,o={})=>({k:"para",t,...o}),M=(t,c,o={})=>({k:"scelta",t,c,...o}),C=(t,c,o={})=>({k:"multi",t,c,...o}),SC=(t,a,b,o={})=>({k:"scala",t,a,b,...o});
const SINO=["Sì","No"];
module.exports={
titolo:"Check-up aziendale: perché fatturo tanto ma sono in perdita?",
descrizione:"Questo questionario serve a capire perché l'azienda, pur avendo un fatturato importante, chiude in perdita. Ci vogliono circa 30 minuti. Usa i dati dell'ultimo bilancio o una stima: se non conosci un numero scrivi «non lo so», è un'informazione utile anche quella. Le risposte sono riservate e le legge solo il tuo coach.",
sezioni:[
{t:"L'azienda",d:"Partiamo dalle basi: chi siete e cosa fate.",q:[
 T("Nome dell'azienda",{r:1}),T("Il tuo nome e il tuo ruolo",{r:1}),T("Email o telefono per ricontattarti",{r:1}),
 T("Chi prende le decisioni in azienda?",{h:"Tu oppure un'altra persona: in quel caso scrivi nome e ruolo."}),
 A("Settore e cosa vendete, in una frase"),T("Da quanti anni è attiva l'azienda?"),T("Quanti dipendenti avete?"),T("Quanti titolari o soci lavorano in azienda?"),
 M("I vostri clienti sono…",["Aziende (B2B)","Privati (B2C)","Entrambi","Pubblica amministrazione"]),
 C("Dove vendete?",["Nella mia città","Nella mia regione","In tutta Italia","Anche all'estero","Online"]),
 M("Da quando l'azienda è in perdita?",["Dall'ultimo anno","Da 1–2 anni","Da più di 2 anni","Da sempre"]),
 M("Hai già provato a risolvere il problema?",SINO),A("Se sì: come, e con quali risultati?")]},
{t:"I numeri degli ultimi anni",d:"Usa il bilancio o il conto economico. Scrivi le perdite con il segno meno (per esempio -50.000).",q:[
 T("Fatturato dell'ultimo anno chiuso",{h:EUR}),T("Fatturato dell'anno precedente",{h:EUR}),T("Fatturato di due anni fa",{h:EUR}),
 T("Risultato prima delle tasse dell'ultimo anno (utile o perdita)",{h:EUR}),T("Risultato prima delle tasse dell'anno precedente",{h:EUR}),T("Risultato prima delle tasse di due anni fa",{h:EUR}),
 T("Fatturato previsto per quest'anno",{h:EUR}),T("Risultato previsto per quest'anno",{h:EUR}),
 T("Quanto prende il titolare in un anno (compenso più prelievi)?",{h:EUR}),
 T("Quanto pagate di interessi e commissioni bancarie in un anno?",{h:EUR}),
 T("Debiti finanziari totali (mutui, finanziamenti, fidi utilizzati)",{h:EUR}),T("Liquidità disponibile oggi",{h:EUR}),
 T("Crediti da incassare dai clienti oggi",{h:EUR}),T("Di questi, quanti sono già scaduti?",{h:EUR}),
 T("In media dopo quanti giorni incassate una vendita?",{h:NUM}),T("In media dopo quanti giorni pagate i fornitori?",{h:NUM}),
 T("Valore del magazzino (se lo avete)",{h:EUR})]},
{t:"I margini",d:"È qui che di solito si nasconde il problema: si vende tanto, ma su ogni vendita resta poco o niente.",q:[
 T("Margine lordo medio su quello che vendete (%)",{h:"Prezzo di vendita meno i costi diretti (materiali, merce, lavorazioni esterne, manodopera diretta), diviso il prezzo. "+NUM}),
 M("Sai quanto guadagni o perdi su ogni prodotto o servizio?",["Sì, per tutti","Solo per alcuni","No"]),
 A("Quali sono i 3–5 prodotti o servizi principali e quanto pesano sul fatturato, più o meno?"),
 A("Ci sono prodotti o servizi su cui pensi di perdere soldi? Quali?"),
 M("Sai quanto guadagni su ogni cliente importante?",["Sì","Solo per alcuni","No"]),
 A("Ci sono clienti su cui pensi di perdere soldi? Perché?"),
 M("Negli ultimi 2 anni il costo di materiali e merce rispetto al fatturato è…",["Aumentato molto","Aumentato poco","Rimasto uguale","Diminuito","Non lo so"])]},
{t:"Prezzi e sconti",d:"Come si decide quanto far pagare.",q:[
 M("Quando avete aumentato i prezzi l'ultima volta?",["Negli ultimi 12 mesi","1–2 anni fa","Più di 2 anni fa","Mai"]),
 M("Come decidete i prezzi?",["Costi più un ricarico","Guardiamo la concorrenza","In base al valore per il cliente","A sensazione"]),
 M("Prima di fare un preventivo calcolate i costi?",["Sempre, con un calcolo preciso","A occhio","No"]),
 SC("Quanto spesso fate sconti per chiudere una vendita?","Mai","Quasi sempre"),
 T("Sconto medio concesso (%)",{h:NUM}),
 M("Chi può concedere sconti?",["Solo io","Anche i venditori, entro un limite","Chiunque, senza limiti"]),
 SC("Quanto spesso un lavoro o una commessa finisce per costare più del previsto?","Mai","Quasi sempre"),
 M("Quanto pesa il cliente più grande sul fatturato?",["Meno del 10%","10–20%","20–40%","Più del 40%"]),
 M("Avete contratti a prezzo bloccato con clienti importanti?",["Sì","No","Non lo so"])]},
{t:"I costi",d:"Dove vanno i soldi.",q:[
 A("Quali sono le 5 voci di costo più grandi?"),
 T("Costi fissi al mese (affitto, stipendi, utenze, leasing, consulenti…)",{h:EUR}),
 T("Costo totale del personale in un anno",{h:EUR}),
 A("Quali costi sono aumentati di più negli ultimi 2 anni?"),
 M("Quando avete rinegoziato l'ultima volta con i fornitori principali?",["Nell'ultimo anno","1–3 anni fa","Mai"]),
 A("Ci sono costi che pagate per abitudine e che non portano risultati?"),
 SC("Quanto pesano sprechi, scarti e lavori da rifare?","Per niente","Moltissimo"),
 A("Ci sono sedi, mezzi o macchinari usati poco?")]},
{t:"Personale e produttività",d:"Le persone sono spesso il costo più grande.",q:[
 M("Negli ultimi 2 anni il numero di persone è cresciuto più del fatturato?",["Sì","No","Non lo so"]),
 SC("Quanto spesso si fanno straordinari?","Mai","Sempre"),
 M("Misurate la produttività (ore lavorate e ore fatturate, pezzi prodotti, pratiche chiuse…)?",["Sì, con regolarità","Ogni tanto","No"]),
 A("Ci sono persone o reparti poco produttivi? Perché secondo te?"),
 M("Ognuno sa esattamente di cosa è responsabile?",["Sì, è scritto","Più o meno","No"]),
 M("Qualcuno ha premi o compensi legati ai risultati?",["Sì","Solo alcuni","No"])]},
{t:"Vendite e clienti",d:"Come arrivano i clienti e cosa vendete loro.",q:[
 M("Chi si occupa delle vendite?",["Solo io","Io e un venditore","Una squadra commerciale","Nessuno in modo dedicato"]),
 M("Gli obiettivi di chi vende sono sul fatturato o sul margine?",["Sul fatturato","Sul margine","Su tutti e due","Non ci sono obiettivi"]),
 C("Da dove arrivano i nuovi clienti?",["Passaparola","Clienti che tornano","Social","Pubblicità online","Sito e Google","Agenti o rivenditori","Fiere ed eventi","Contatto diretto (telefono, visite)","Gare e bandi"]),
 T("Quanto spendete in marketing al mese?",{h:EUR}),
 SC("Quanto spesso i clienti pagano in ritardo?","Mai","Sempre"),
 A("Ci sono clienti che non conviene più servire? Perché li tenete?")]},
{t:"Controllo dei numeri",d:"Come vengono tenuti sotto controllo i conti.",q:[
 M("Ogni quanto guardi i numeri dell'azienda?",["Ogni settimana","Ogni mese","Ogni tre mesi","Solo a fine anno con il commercialista","Quasi mai"]),
 M("Chi tiene i conti?",["Il commercialista","Un'amministrazione interna","Io personalmente","Nessuno in modo preciso"]),
 M("Sai quanto dovete fatturare ogni mese per andare in pareggio?",["Sì, con precisione","Più o meno","No"]),
 M("Fate un budget annuale?",["Sì, e lo controlliamo durante l'anno","Sì, ma non lo controlliamo","No"]),
 M("Usate un gestionale?",["Sì e lo usiamo bene","Sì ma poco","No, usiamo fogli Excel","No, niente"]),
 C("Quali numeri controllate regolarmente?",["Fatturato","Margini per prodotto","Margini per cliente","Incassi e liquidità","Costi","Produttività del personale","Nessuno"])]},
{t:"Tu e il tuo tempo",d:"Spesso il limite dell'azienda è il tempo di chi la guida.",q:[
 T("Quante ore lavori a settimana?",{h:NUM}),
 T("Che parte del tuo tempo va nel lavoro operativo (%)?",{h:"Produrre, consegnare, rispondere, risolvere urgenze. "+NUM}),
 M("Se sparissi per un mese, l'azienda…",["Andrebbe avanti senza problemi","Rallenterebbe","Si bloccherebbe in parte","Si fermerebbe"]),
 SC("Come stai oggi, come energia e motivazione?","A terra","Al massimo")]},
{t:"Per finire",d:"Il tuo punto di vista.",q:[
 A("Secondo te, perché l'azienda perde soldi pur fatturando molto?",{r:1}),
 A("Qual è il miglior risultato che avete avuto? Quando, e cosa c'era di diverso?"),
 T("Che risultato vuoi ottenere tra 12 mesi?",{h:"Per esempio: tornare in utile di 50.000 €."}),
 A("Cosa sei disposto a cambiare da subito?"),A("C'è qualcosa che non vuoi assolutamente cambiare?"),
 C("Quali documenti puoi condividere con il coach?",["Bilanci degli ultimi 2 anni","Situazione contabile dell'anno in corso","Conto economico per prodotto o per cliente","Listino prezzi","Elenco dei clienti principali con il fatturato","Organigramma","Estratti conto degli ultimi 6 mesi"],{h:"Mandali al tuo coach per email o WhatsApp dopo aver inviato il questionario."}),
 A("Vuoi aggiungere qualcosa?")]}
]};
