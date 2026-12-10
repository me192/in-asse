const r=require('./resp.json').items[0],d=require('./def.json');
const esc=v=>String(v??'').replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const A={};r.answers.forEach(a=>A[a.field.ref]=a);
const val=a=>!a?'—':a.text??a.number??(a.choice&&(a.choice.label||a.choice.other))??(a.choices&&(a.choices.labels||[]).join(', '))??'';
let qa='';let open=false;
for(const f of d.fields){if(f.type==='statement'){if(open)qa+='</table>';qa+=`<h3>${esc(f.title)}</h3><table border="1" cellpadding="5" style="border-collapse:collapse;width:100%">`;open=true;continue;}
 const v=val(A[f.ref]);const nonso=/non (lo )?s[oa]|non saprei|non l so/i.test(v);
 qa+=`<tr><td width="55%">${esc(f.title)}</td><td><b${nonso?' style="color:#c00"':''}>${esc(v)}${f.type==='opinion_scale'?' / 5':''}</b></td></tr>`;}
qa+='</table>';
const tab=(h,rows)=>`<table border="1" cellpadding="6" style="border-collapse:collapse;width:100%"><tr>${h.map(x=>`<th align="left">${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const html=`<html><head><meta charset="utf-8"></head><body>
<h1>Check-up aziendale – Prova (pizzeria)</h1>
<p>Compilato da Leonardo Leone, direttore · 10 dicembre 2026 · risposta Typeform ${esc(r.response_id)}<br><i>Compilazione di prova: l'analisi mostra come sarà il report per un cliente vero.</i></p>

<h2>1. Sintesi</h2>
<p>La pizzeria ha perso il 17% del fatturato in due anni (da 3,5 a 2,9 milioni) e l'utile è passato da +260.000 € a −100.000 €. <b>Il calo dell'utile si spiega quasi tutto con il calo del fatturato</b>: con il food al 45%, su ogni euro venduto restano circa 55 centesimi per pagare personale e costi fissi. 600.000 € di fatturato in meno valgono circa 330.000 € di margine perso, cioè quasi tutti i 360.000 € di utile spariti. Personale e affitto sono rimasti, le vendite no.</p>
<p>Ci sono però due cose che vanno chiarite prima di qualunque intervento:</p>
<ul>
<li><b>I costi dichiarati non spiegano la perdita.</b> Food, personale, costi fissi e titolare fanno circa 2,47 milioni: con 2,9 milioni di fatturato dovrebbe restare un utile di circa 430.000 €, non una perdita di 100.000 €. Mancano all'appello circa <b>530.000 € di costi</b> (il 18% del fatturato). Possono essere l'IVA conteggiata nel fatturato, commissioni delle piattaforme di consegna, ammortamenti, imposte, costi che non passano dal bilancio (dichiarati presenti) o un food cost reale più alto del 45%.</li>
<li><b>La cassa è al limite.</b> 10.000 € di liquidità contro circa 97.000 € di uscite al mese (personale 75.000 € e costi fissi 20.000 €): meno di una settimana di copertura.</li>
</ul>

<h2>2. Obiettivo e distanza</h2>
${tab(["","Oggi (ultimo anno)","Obiettivo a 12 mesi","Distanza"],[
["Fatturato","2.900.000 €","3.500.000 €","+600.000 € (+21%)"],
["Utile prima delle tasse","−100.000 €","+200.000 €","+300.000 €"]])}
<p>L'obiettivo è coerente con il passato: due anni fa, con 3,5 milioni, l'utile era 260.000 €. Con il margine attuale del 55%, ogni 100.000 € di fatturato in più portano circa 55.000 € di utile. Si arriva a +200.000 € con <b>circa 550.000 € di fatturato in più</b>, oppure con un mix di più fatturato, prezzi più alti e food cost più basso (vedi il piano).</p>

<h2>3. Indicatori calcolati dalle risposte</h2>
${tab(["Indicatore","Valore","Riferimento per una pizzeria","Lettura"],[
["Food cost","45%","25–35%","<b style='color:#c00'>Alto</b>: 10 punti sopra il normale valgono circa 290.000 € l'anno"],
["Personale sul fatturato","31% (900.000 €)","28–35%","Nella norma, ma non si è ridotto con il calo delle vendite"],
["Food + personale (prime cost)","76%","60–65%","<b style='color:#c00'>Alto</b>: è qui che si perde l'utile"],
["Costi fissi (personale escluso)","8,3% (240.000 €/anno)","10–15%","Bassi, non sono il problema"],
["Affitto","4,6% (132.000 €/anno)","6–10%","Buono"],
["Margine di contribuzione stimato","55%","65–70%","Basso per effetto del food cost"],
["Fatturato di pareggio","circa 3,08 milioni","—","Oggi siete circa 180.000 € sotto"],
["Fatturato per dipendente","72.500 €","—","Da confrontare con ore e part-time"],
["Scontrino medio / coperti","25 € / circa 116.000 l'anno (circa 320 al giorno)","—","Due anni fa circa 140.000: 24.000 coperti in meno, se lo scontrino è rimasto uguale"],
["Liquidità sulle uscite mensili","circa 0,1 mesi","almeno 2 mesi","<b style='color:#c00'>Critica</b>"],
["Debiti finanziari","nessuno","—","Punto di forza: c'è spazio per un fido di sicurezza"]])}

<h2>4. Cosa frena l'utile, in ordine di impatto</h2>
<h3>1 · Il fatturato è calato e i costi non lo hanno seguito (priorità alta)</h3>
<p><b>Causa:</b> meno coperti o scontrino più basso, mentre personale e costi fissi sono rimasti quasi uguali. Il personale è un costo fisso di fatto: 40 persone per 2,9 milioni.<br><b>Impatto:</b> circa −330.000 € di margine in due anni.<br><b>Evidenze:</b> fatturato 3,5 → 3,2 → 2,9 milioni; utile 260.000 → 20.000 → −100.000 €; nessun obiettivo commerciale; si controlla solo il fatturato.</p>
<h3>2 · Food cost al 45% (priorità alta)</h3>
<p><b>Causa:</b> prezzi decisi guardando la concorrenza e fermi da 1–2 anni mentre il food è il costo cresciuto di più; sconti del 10% concessi anche dal personale; fornitori confrontati solo a volte.<br><b>Impatto:</b> ogni punto di food cost vale circa 29.000 € l'anno; scendere al 38% vale circa 200.000 €.<br><b>Evidenze:</b> food 45% dichiarato; «food» indicato come il costo aumentato di più; prezzi aumentati 1–2 anni fa.</p>
<h3>3 · I numeri non tornano e non si guardano i margini (priorità alta)</h3>
<p><b>Causa:</b> nessun conto economico mensile per margine; budget fatto ma non controllato; si guarda solo il fatturato; costi fuori bilancio.<br><b>Impatto:</b> circa 530.000 € di costi non spiegati; senza questo dato ogni intervento è alla cieca.<br><b>Evidenze:</b> margine lordo «non lo so» ma «sai quanto guadagni su ogni prodotto: sì, per tutti»; risultato previsto «non lo so»; pareggio «più o meno».</p>
<h3>4 · Personale non legato alla produttività (priorità media)</h3>
<p><b>Causa:</b> 28 persone in sala e 10 in cucina senza misura della produttività, né obiettivi, né premi. I licenziamenti hanno tagliato costi senza cambiare il modello.<br><b>Impatto:</b> portare il personale dal 31% al 28% vale circa 90.000 € l'anno a parità di fatturato.<br><b>Evidenze:</b> ore produttive «nessuna» (risposta da chiarire); straordinari ed esterni «non lo so»; nessun premio.</p>
<h3>5 · Cassa quasi a zero (priorità alta come rischio, non come causa)</h3>
<p><b>Causa:</b> perdita dell'ultimo anno senza riserve.<br><b>Impatto:</b> un mese debole può bloccare stipendi o fornitori.<br><b>Evidenze:</b> 10.000 € di liquidità; nessun debito; fornitori pagati a 30 giorni.</p>

<h2>5. Punti di forza</h2>
<ul><li>Nessun debito finanziario e nessun debito scaduto con fisco o fornitori.</li><li>Affitto e costi fissi contenuti.</li><li>Incasso immediato: nessun credito verso clienti.</li><li>Nessun cliente pesa più del 10%: rischio di concentrazione nullo.</li><li>Il titolare guarda i numeri ogni settimana ed è disposto a cambiare «tutto».</li><li>Due anni fa lo stesso locale faceva 260.000 € di utile: il modello può funzionare.</li></ul>

<h2>6. Piano dei primi 90 giorni</h2>
${tab(["Azione","Chi","Come si misura","Entro"],[
["Ricostruire il conto economico reale degli ultimi 2 anni dal bilancio, inclusi i costi fuori bilancio, e trovare i 530.000 € mancanti","Titolare + commercialista + coach","Conto economico riconciliato con il risultato","15 giorni"],
["Mettere in sicurezza la cassa: fido o linea di credito di almeno 100.000 € (non ci sono debiti) e piano incassi/pagamenti settimanale","Titolare","Liquidità ≥ 1 mese di uscite","30 giorni"],
["Food cost per piatto: schede ricetta per le 20 voci più vendute, con costo e margine","Cucina + coach","Food cost teorico vs reale","30 giorni"],
["Revisione del listino: +5–8% sulle voci a basso margine, menù progettato per spingere beverage e voci ad alto margine","Titolare","Scontrino medio e food cost %","45 giorni"],
["Gara tra almeno 3 fornitori per farina, mozzarella, pomodoro, carne e bevande","Titolare","Costo d'acquisto delle 10 materie prime principali","45 giorni"],
["Togliere al personale la possibilità di fare sconti; sconti solo autorizzati e registrati","Titolare","Sconti sul fatturato < 3%","15 giorni"],
["Turni sui coperti previsti per fascia oraria e giorno (sala e cucina)","Responsabile di sala","Fatturato per ora lavorata; personale ≤ 28%","60 giorni"],
["Cruscotto settimanale: fatturato, coperti, scontrino, food cost, ore lavorate, cassa","Titolare + coach","Report ogni lunedì","30 giorni"],
["Piano per riportare i coperti: clienti che tornano, social, eventi, asporto (verificare le commissioni delle piattaforme)","Titolare","Coperti a settimana rispetto allo stesso periodo dell'anno scorso","90 giorni"]])}

<h2>7. Numeri da monitorare</h2>
${tab(["Indicatore","Oggi","Obiettivo"],[
["Food cost","45%","35–38%"],["Personale sul fatturato","31%","28%"],["Prime cost (food + personale)","76%","63–65%"],["Scontrino medio","25 €","27–28 €"],["Coperti al giorno","circa 320","circa 370"],["Liquidità","10.000 €","≥ 100.000 €"],["Utile prima delle tasse","−100.000 €","+200.000 €"]])}

<h2>8. Domande per la sessione</h2>
<ul>
<li>Il fatturato di 2,9 milioni è con o senza IVA?</li>
<li>Quali ricavi e costi non passano dal bilancio, e quanto valgono?</li>
<li>Il calo è nei coperti o nello scontrino? In quali giorni e fasce orarie?</li>
<li>Quanto vendete con le piattaforme di consegna e quanto pagate di commissioni?</li>
<li>Il 45% di food cost è calcolato su acquisti o su consumi (con le rimanenze)? Include le bevande?</li>
<li>Dici di sapere quanto guadagni su ogni prodotto ma non conosci il margine medio: su cosa si basa?</li>
<li>Cosa intendi con «su 100 ore pagate, nessuna produttiva»?</li>
<li>Quanti dei 40 dipendenti sono part-time o stagionali? Quante ore lavorate in totale a settimana?</li>
<li>Cosa è cambiato tre anni fa, quando l'utile era 260.000 €: prezzi, menù, personale, zona, concorrenza?</li>
<li>Cosa significa «non voglio cambiare: sì, utile»?</li>
</ul>

<h2>9. Dati e documenti da chiedere</h2>
<ul><li>Bilanci 2024 e 2025 e situazione contabile 2026 (già indicati come disponibili).</li><li>Estratti conto degli ultimi 6 mesi.</li><li>Listino prezzi attuale e di due anni fa.</li><li>Vendite per prodotto dal gestionale o dalla cassa (ultimi 12 mesi).</li><li>Fatture dei 5 fornitori principali.</li><li>Ore lavorate per dipendente e tipo di contratto.</li><li>Report delle piattaforme di consegna, se le usate.</li></ul>

<h2>10. Incongruenze nelle risposte</h2>
<ul>
<li>I costi dichiarati portano a un utile di circa +430.000 €, il risultato dichiarato è −100.000 €.</li>
<li>«Sai quanto guadagni su ogni prodotto: sì, per tutti», ma il margine lordo medio è «non lo so».</li>
<li>Persone che lavorano direttamente su ciò che vendete: 10, ma 28 sono in sala e 10 in cucina.</li>
<li>Miglior risultato «80.000 € di utile», ma due anni fa il risultato dichiarato è 260.000 €.</li>
</ul>

<hr><h2>Domande e risposte</h2>${qa}
</body></html>`;
require('fs').writeFileSync('report-prova.html',html);
