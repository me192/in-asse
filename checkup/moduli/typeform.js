const D=require('./dati.js');
const fields=[];let n=0;
D.sezioni.forEach((s,i)=>{
  fields.push({ref:`sez_${i+1}`,type:"statement",title:`${i+1}. ${s.t}`,properties:{description:s.d,button_text:"Continua",hide_marks:true}});
  s.q.forEach((q,j)=>{const ref=`q_${i+1}_${j+1}`;const f={ref,title:q.t,properties:{}};
    if(q.h)f.properties.description=q.h;
    if(q.k==="testo")f.type="short_text";
    else if(q.k==="para")f.type="long_text";
    else if(q.k==="scelta"||q.k==="multi"){f.type="multiple_choice";f.properties.choices=q.c.map((c,k)=>({ref:`${ref}_${k+1}`,label:c}));f.properties.allow_multiple_selection=q.k==="multi";f.properties.vertical_alignment=true;}
    else if(q.k==="scala"){f.type="opinion_scale";f.properties.steps=5;f.properties.start_at_one=true;f.properties.labels={left:q.a,right:q.b};}
    f.validations={required:!!q.r};fields.push(f);});
});
const form={title:D.titolo,type:"form",workspace:{href:"https://api.typeform.com/workspaces/92FxkJ"},
 settings:{language:"it",progress_bar:"proportion",show_progress_bar:true,is_public:true,meta:{allow_indexing:false}},
 welcome_screens:[{ref:"benvenuto",title:D.titolo,properties:{description:D.descrizione,show_button:true,button_text:"Inizia"}}],
 thankyou_screens:[{ref:"grazie",title:"Grazie! Il tuo coach leggerà le risposte prima del vostro incontro.",properties:{show_button:false,share_icons:false,description:"Ricordati di mandargli per email o WhatsApp i documenti che hai indicato."}}],
 fields};
require('fs').writeFileSync(__dirname+'/typeform.json',JSON.stringify(form));console.log(fields.length);
