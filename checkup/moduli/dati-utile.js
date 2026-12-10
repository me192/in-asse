// Check-up aziendale centrato sull'utile: conto economico, costi variabili e fissi, prezzi, cassa e controllo.
const NUM="Scrivi il numero, oppure «non lo so».";
const EUR="In euro. Scrivi il numero, oppure «non lo so».";
const PF="In percentuale sul fatturato. "+NUM;
const DOC="Se sì, mandalo al tuo coach per email o WhatsApp dopo aver inviato il questionario.";
const T=(t,o={})=>({k:"testo",t,...o}),A=(t,o={})=>({k:"para",t,...o}),M=(t,c,o={})=>({k:"scelta",t,c,...o}),C=(t,c,o={})=>({k:"multi",t,c,...o}),SC=(t,a,b,o={})=>({k:"scala",t,a,b,...o});
const SINO=["Sì","No"];
module.exports={
titolo:"Check-up aziendale",
descrizione:"Questo questionario serve a capire dove si forma e dove si perde l'utile della tua azienda, per decidere dove intervenire. Ci vogliono circa 35 minuti. Usa i dati dell'ultimo bilancio o una stima: se non conosci un numero scrivi «non lo so», è un'informazione utile anche quella. Le risposte sono riservate e le legge solo il tuo coach.",
sezioni:[
{t:"L'azienda",d:"Partiamo dalle basi.",q:[
 T("Nome dell'azienda",{r:1}),T("Il tuo nome e il tuo ruolo",{r:1}),T("Email o telefono per ricontattarti",{r:1}),
 A("Settore e cosa vendete, in una frase"),T("Da quanti anni è attiva l'azienda?"),T("Quanti dipendenti avete?"),T("Quanti titolari o soci lavorano in azienda?"),
 M("I vostri clienti sono…",["Aziende (B2B)","Privati (B2C)","Entrambi","Pubblica amministrazione"]),
 M("Da quanto tempo l'utile non vi soddisfa?",["Dall'ultimo anno","Da 1–2 anni","Da più di 2 anni","Da sempre"]),
 A("Cosa avete già provato per aumentare l'utile? Con quali risultati?")]},
{t:"Obiettivi",d:"Dove vuoi arrivare nei prossimi 12 mesi.",q:[
 T("Quanto utile vuoi fare tra 12 mesi, prima delle tasse?",{h:EUR}),T("Quanto fatturato vuoi fare tra 12 mesi?",{h:EUR}),
 T("Quanto vuoi prendere tu dall'azienda in un anno?",{h:EUR})]},
{t:"I numeri degli ultimi anni",d:"Usa il bilancio o il conto economico. Scrivi le perdite con il segno meno (per esempio -50.000).",q:[
 T("Fatturato dell'ultimo anno chiuso",{h:EUR}),T("Fatturato dell'anno precedente",{h:EUR}),T("Fatturato di due anni fa",{h:EUR}),
 T("Risultato prima delle tasse dell'ultimo anno (utile o perdita)",{h:EUR}),T("Risultato prima delle tasse dell'anno precedente",{h:EUR}),T("Risultato prima delle tasse di due anni fa",{h:EUR}),
 T("Fatturato previsto per quest'anno",{h:EUR}),T("Risultato previsto per quest'anno",{h:EUR}),
 T("Quanto prende il titolare in un anno (compenso più prelievi)?",{h:EUR}),
 M("Avete il bilancio o il conto economico degli ultimi due anni?",SINO,{h:"Serve il documento più vicino possibile alla realtà. "+DOC}),
 M("Ci sono ricavi o costi che non passano dal bilancio?",["Sì","No","Preferisco parlarne a voce"])]},
{t:"I ricavi",d:"Da dove arriva il fatturato.",q:[
 A("Quali sono i 3–5 prodotti o servizi principali e quanto pesano sul fatturato, più o meno?"),
 T("Quanti clienti attivi avete in un anno?",{h:NUM}),
 M("Quanto pesa il cliente più grande sul fatturato?",["Meno del 10%","10–20%","20–40%","Più del 40%"]),
 T("Quanto pesano i primi 5 clienti sul fatturato (%)?",{h:NUM}),
 T("Valore medio di una vendita",{h:EUR}),
 T("Che percentuale del fatturato arriva da clienti che riacquistano?",{h:NUM}),
 M("Il fatturato è stagionale?",["No, è costante","Un po'","Molto: ci sono mesi forti e mesi vuoti"]),
 C("Da dove arrivano i nuovi clienti?",["Passaparola","Clienti che tornano","Social","Pubblicità online","Sito e Google","Agenti o rivenditori","Fiere ed eventi","Contatto diretto (telefono, visite)","Gare e bandi"])]},
{t:"Prezzi e sconti",d:"Come si decide quanto far pagare.",q:[
 M("Quando avete aumentato i prezzi l'ultima volta?",["Negli ultimi 12 mesi","1–2 anni fa","Più di 2 anni fa","Mai"]),
 M("Come decidete i prezzi?",["Costi più un ricarico","Guardiamo la concorrenza","In base al valore per il cliente","A sensazione"]),
 M("Prima di fare un preventivo calcolate i costi?",["Sempre, con un calcolo preciso","A occhio","No"]),
 SC("Quanto spesso fate sconti per chiudere una vendita?","Mai","Quasi sempre"),
 T("Sconto medio concesso (%)",{h:NUM}),
 M("Chi può concedere sconti?",["Solo io","Anche i venditori, entro un limite","Chiunque, senza limiti"]),
 M("Gli obiettivi di chi vende sono sul fatturato o sul margine?",["Sul fatturato","Sul margine","Su tutti e due","Non ci sono obiettivi"]),
 M("Avete contratti a prezzo bloccato con clienti importanti?",["Sì","No","Non lo so"]),
 A("Perché un cliente dovrebbe scegliere voi invece di un concorrente?")]},
{t:"I costi variabili",d:"I costi che crescono o calano insieme alle vendite: materiali, merce, lavorazioni esterne, provvigioni, trasporti.",q:[
 T("Materie prime o merce acquistata",{h:PF}),
 T("Lavorazioni esterne e subappalti",{h:PF}),
 T("Provvigioni ad agenti o venditori",{h:PF}),
 T("Trasporti, spedizioni e imballi",{h:PF}),
 T("Altri costi variabili (quali e quanto?)",{h:PF}),
 T("Margine lordo medio su quello che vendete (%)",{h:"Prezzo di vendita meno i costi variabili, diviso il prezzo. "+NUM}),
 M("Sai quanto guadagni o perdi su ogni prodotto o servizio?",["Sì, per tutti","Solo per alcuni","No"]),
 A("Su quale prodotto o servizio guadagni di più? E su quale di meno?"),
 A("Ci sono prodotti o servizi su cui pensi di perdere soldi? Quali?"),
 M("Sai quanto guadagni su ogni cliente importante?",["Sì","Solo per alcuni","No"]),
 A("Ci sono clienti su cui pensi di perdere soldi? Perché li tenete?"),
 M("Negli ultimi 2 anni il costo di materiali e merce rispetto al fatturato è…",["Aumentato molto","Aumentato poco","Rimasto uguale","Diminuito","Non lo so"]),
 SC("Quanto spesso un lavoro o una commessa finisce per costare più del previsto?","Mai","Quasi sempre"),
 SC("Quanto pesano sprechi, scarti, resi e lavori da rifare?","Per niente","Moltissimo"),
 M("Quando avete rinegoziato l'ultima volta con i fornitori principali?",["Nell'ultimo anno","1–3 anni fa","Mai"]),
 M("Per gli acquisti principali confrontate più fornitori?",["Sempre","A volte","No, sempre gli stessi"])]},
{t:"I costi fissi",d:"I costi che paghi anche se non vendi nulla.",q:[
 T("Costi fissi totali al mese (personale escluso)",{h:EUR}),
 T("Affitti e spese della sede al mese",{h:EUR}),
 T("Energia e utenze al mese",{h:EUR}),
 T("Leasing, noleggi e rate di macchinari o mezzi al mese",{h:EUR}),
 T("Commercialista, consulenti e servizi esterni al mese",{h:EUR}),
 T("Software, abbonamenti e telefonia al mese",{h:EUR}),
 T("Marketing e pubblicità al mese",{h:EUR}),
 T("Assicurazioni al mese",{h:EUR}),
 A("Quali sono le 5 voci di costo più grandi dell'azienda?"),
 A("Quali costi sono aumentati di più negli ultimi 2 anni?"),
 A("Ci sono costi che pagate per abitudine e che non portano risultati?"),
 A("Ci sono sedi, spazi, mezzi o macchinari usati poco?")]},
{t:"Il costo del personale",d:"Solo i numeri: quanto costano le persone e quanto rendono.",q:[
 T("Costo totale del personale in un anno (stipendi, contributi, TFR)",{h:EUR}),
 A("Come sono divise le persone? Quante in produzione o nel servizio al cliente, quante nelle vendite, quante in amministrazione e uffici"),
 T("Quante persone lavorano direttamente su ciò che vendete (produzione, cantiere, servizio)?",{h:NUM}),
 T("Costo degli straordinari in un anno",{h:EUR}),
 T("Costo di collaboratori esterni, interinali o partite IVA in un anno",{h:EUR}),
 M("Negli ultimi 2 anni il numero di persone è cresciuto più del fatturato?",["Sì","No","Non lo so"]),
 M("Misurate quante ore lavorate diventano ore fatturate (o pezzi prodotti, pratiche chiuse)?",["Sì, con regolarità","Ogni tanto","No"]),
 T("Su 100 ore pagate, quante sono fatturate o produttive?",{h:NUM}),
 M("Qualcuno ha premi o compensi legati ai risultati?",["Sì, legati al margine o all'utile","Sì, legati al fatturato","No"]),
 A("Ci sono ruoli o reparti che costano più di quanto rendono?")]},
{t:"Cassa e debiti",d:"I soldi che entrano, escono e quanto costano.",q:[
 T("Liquidità disponibile oggi",{h:EUR}),
 T("Debiti finanziari totali (mutui, finanziamenti, fidi utilizzati)",{h:EUR}),
 T("Quanto pagate di interessi e commissioni bancarie in un anno?",{h:EUR}),
 T("Crediti da incassare dai clienti oggi",{h:EUR}),T("Di questi, quanti sono già scaduti?",{h:EUR}),
 T("In media dopo quanti giorni incassate una vendita?",{h:NUM}),T("In media dopo quanti giorni pagate i fornitori?",{h:NUM}),
 T("Valore del magazzino (se lo avete)",{h:EUR}),
 M("Avete debiti scaduti con fisco, contributi o fornitori?",["No","Sì, pochi","Sì, importanti","Preferisco parlarne a voce"])]},
{t:"Controllo dei numeri",d:"Come vengono tenuti sotto controllo i conti.",q:[
 M("Ogni quanto guardi i numeri dell'azienda?",["Ogni settimana","Ogni mese","Ogni tre mesi","Solo a fine anno con il commercialista","Quasi mai"]),
 M("Chi tiene i conti?",["Il commercialista","Un'amministrazione interna","Io personalmente","Nessuno in modo preciso"]),
 M("Sai quanto dovete fatturare ogni mese per andare in pareggio?",["Sì, con precisione","Più o meno","No"]),
 M("Sapete dividere i costi tra fissi e variabili?",["Sì","Più o meno","No"]),
 M("Fate un budget annuale?",["Sì, e lo controlliamo durante l'anno","Sì, ma non lo controlliamo","No"]),
 M("Avete una situazione contabile aggiornata durante l'anno?",["Ogni mese","Ogni tre mesi","Solo a fine anno"]),
 M("Usate un gestionale?",["Sì e lo usiamo bene","Sì ma poco","No, usiamo fogli Excel","No, niente"]),
 C("Quali numeri controllate regolarmente?",["Fatturato","Margini per prodotto","Margini per cliente","Costi fissi","Costi variabili","Incassi e liquidità","Ore lavorate e fatturate","Nessuno"])]},
{t:"Per finire",d:"Il tuo punto di vista.",q:[
 A("Secondo te, perché l'azienda non fa l'utile che dovrebbe?",{r:1}),
 A("Qual è il miglior risultato che avete avuto? Quando, e cosa c'era di diverso?"),
 A("Cosa sei disposto a cambiare da subito?"),A("C'è qualcosa che non vuoi assolutamente cambiare?"),
 C("Quali documenti puoi condividere con il coach?",["Bilanci degli ultimi 2 anni","Situazione contabile dell'anno in corso","Conto economico per prodotto o per cliente","Listino prezzi","Elenco dei clienti principali con il fatturato","Elenco dei costi fissi","Estratti conto degli ultimi 6 mesi"],{h:"Mandali al tuo coach per email o WhatsApp dopo aver inviato il questionario."}),
 A("Vuoi aggiungere qualcosa?")]}
]};
