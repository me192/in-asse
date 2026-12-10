const D=require('./dati.js');
const builder=`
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
`;
const gs="var DATI = "+JSON.stringify(D,null,1)+";\n"+builder;
require('fs').writeFileSync('checkup-perdita.gs',gs);
// prova con FormApp finto
const log=[];let n=0;const item=()=>{n++;const o={};["setChoiceValues","setBounds","setLabels","setTitle","setHelpText","setRequired"].forEach(m=>o[m]=()=>o);return o;};
global.FormApp={DestinationType:{SPREADSHEET:1},create:()=>({setDescription(){},setProgressBar(){},setAllowResponseEdits(){},setConfirmationMessage(){},addPageBreakItem:item,addSectionHeaderItem:item,addTextItem:item,addParagraphTextItem:item,addMultipleChoiceItem:item,addCheckboxItem:item,addScaleItem:item,setDestination(){},getPublishedUrl:()=>"pub",getEditUrl:()=>"edit"})};
global.SpreadsheetApp={create:()=>({getId:()=>1,getUrl:()=>"sheet"})};global.Logger={log:x=>log.push(x)};
eval(gs+";creaQuestionario();");
const nq=D.sezioni.reduce((a,s)=>a+s.q.length,0);
console.log("sezioni",D.sezioni.length,"domande",nq,"elementi creati",n,log);
// documento
const esc=v=>String(v??"").replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const tipo={testo:"Risposta breve",para:"Risposta lunga",scelta:"Una scelta",multi:"Più scelte",scala:"Scala da 1 a 5"};
let h=`<html><head><meta charset="utf-8"></head><body><h1>${esc(D.titolo)}</h1>
<h2>Come creare il modulo (2 minuti)</h2><ol>
<li>Apri <a href="https://script.google.com/home/projects/create">script.google.com</a> con il tuo account Google: si apre un nuovo progetto.</li>
<li>Cancella il testo che c'è e incolla tutto lo script che trovi in fondo a questo documento.</li>
<li>Premi <b>Salva</b>, controlla che in alto sia selezionata la funzione <b>creaQuestionario</b> e premi <b>Esegui</b>.</li>
<li>Google chiede l'autorizzazione: scegli il tuo account, poi «Avanzate» → «Vai al progetto» → «Consenti». È normale: lo script crea il modulo nel tuo Drive.</li>
<li>Nel «Registro di esecuzione» in basso trovi tre link: quello <b>da condividere</b> con il cliente, quello per modificare il modulo e il foglio dove arrivano le risposte.</li></ol>
<p>Le risposte arrivano nel foglio Google. Google Moduli non permette di creare con uno script la domanda «carica un file», quindi i documenti si chiedono via email o WhatsApp. Se vuoi, puoi aggiungere a mano una domanda «Caricamento file» dall'editor del modulo: chi risponde dovrà però accedere con un account Google.</p>
<h2>Le domande (${nq} in ${D.sezioni.length} sezioni)</h2><p>${esc(D.descrizione)}</p>`;
D.sezioni.forEach((s,i)=>{h+=`<h3>${i+1}. ${esc(s.t)}</h3><p><i>${esc(s.d)}</i></p><ol>`+s.q.map(q=>`<li>${esc(q.t)}${q.r?" <b>(obbligatoria)</b>":""} — <i>${tipo[q.k]}${q.c?": "+esc(q.c.join(" / ")):""}${q.k==="scala"?": 1 = "+esc(q.a)+" … 5 = "+esc(q.b):""}</i>${q.h?"<br><small>"+esc(q.h)+"</small>":""}</li>`).join("")+`</ol>`;});
h+=`<h2>Lo script da incollare</h2><pre style="font-family:monospace;font-size:9pt">${esc(gs)}</pre></body></html>`;
require('fs').writeFileSync('doc.html',h);
