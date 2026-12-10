// Uso: node typeform.js [dati-completo.js|dati.js] -> typeform.json (da inviare a POST o PUT https://api.typeform.com/forms[/id])
const file=process.argv[2]||'dati-completo.js';const D=require('./'+file);
const fields=[];let probRef=null,probChoices={};const secRef=[];const lastOf=[];
D.sezioni.forEach((s,i)=>{
  secRef[i]=`sez_${i+1}`;
  fields.push({ref:secRef[i],type:"statement",title:`${i+1}. ${s.t}`,properties:{description:s.d,button_text:"Continua",hide_marks:true}});
  s.q.forEach((q,j)=>{const ref=q.id||`q_${i+1}_${j+1}`;const f={ref,title:q.t,properties:{}};
    if(q.h)f.properties.description=q.h;
    if(q.k==="testo")f.type="short_text";
    else if(q.k==="para")f.type="long_text";
    else if(q.k==="scelta"||q.k==="multi"){f.type="multiple_choice";f.properties.choices=q.c.map((c,k)=>({ref:`${ref}_${k+1}`,label:c}));f.properties.allow_multiple_selection=q.k==="multi";f.properties.vertical_alignment=true;
      if(q.id==="problema"){probRef=ref;q.c.forEach((c,k)=>probChoices[c]=`${ref}_${k+1}`);}}
    else if(q.k==="scala"){f.type="opinion_scale";f.properties.steps=5;f.properties.start_at_one=true;f.properties.labels={left:q.a,right:q.b};}
    f.validations={required:!!q.r};fields.push(f);lastOf[i]=ref;});
});
// Logica: le sezioni "solo" si aprono solo per il problema scelto
const logic=[];const cond=D.sezioni.map((s,i)=>s.solo?i:-1).filter(i=>i>=0);
if(cond.length&&probRef){
  const prima=cond[0]-1,dopo=cond[cond.length-1]+1;
  const salto=(to,c)=>({action:"jump",details:{to:{type:"field",value:to}},condition:c});
  logic.push({type:"field",ref:lastOf[prima],actions:[...cond.map(i=>salto(secRef[i],{op:"is",vars:[{type:"field",value:probRef},{type:"choice",value:probChoices[D.sezioni[i].solo]}]})),salto(secRef[dopo],{op:"always",vars:[]})]});
  cond.forEach(i=>logic.push({type:"field",ref:lastOf[i],actions:[salto(secRef[dopo],{op:"always",vars:[]})]}));
}
const form={title:D.titolo,type:"form",
 settings:{language:"it",progress_bar:"proportion",show_progress_bar:true,is_public:true,meta:{allow_indexing:false}},
 welcome_screens:[{ref:"benvenuto",title:D.titolo,properties:{description:D.descrizione,show_button:true,button_text:"Inizia"}}],
 thankyou_screens:[{ref:"grazie",title:"Grazie! Il tuo coach leggerà le risposte prima del vostro incontro.",properties:{show_button:false,share_icons:false,description:"Ricordati di mandargli per email o WhatsApp i documenti che hai indicato."}}],
 fields,logic};
require('fs').writeFileSync(__dirname+'/typeform.json',JSON.stringify(form));
console.log("campi",fields.length,"domande",fields.filter(f=>f.type!=="statement").length,"regole",logic.length);
