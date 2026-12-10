const fs=require('fs');const R="#e4002b",K="#111111";
const F="Archivo, 'Helvetica Neue', Arial, sans-serif";
const testo=(x,y,o={})=>`<text x="${x}" y="${y}" font-family="${o.f||F}" font-size="${o.s1||60}" font-weight="${o.w1||800}" fill="${o.c1||K}" letter-spacing="${o.l1??1}">${o.t1||"LEONE"}</text><text x="${x+2}" y="${y+(o.gap||48)}" font-family="${o.f||F}" font-size="${o.s2||30}" font-weight="${o.w2||500}" fill="${o.c2||R}" letter-spacing="${o.l2??9}">${o.t2||"CONSULTING"}</text>`;
const L=[
// 1 Arco e L (attuale)
{n:"Arco e L",m:`<path d="M60 92 C60 38 98 14 140 14 C162 14 180 20 192 30" fill="none" stroke="${R}" stroke-width="26" stroke-linecap="round"/><path d="M60 90 V150 Q60 170 80 170 H196" fill="none" stroke="${K}" stroke-width="26"/>`,t:[282,122]},
// 2 Tratto unico rosso
{n:"Tratto unico",m:`<path d="M190 36 C172 20 152 14 128 14 C84 14 56 46 56 92 V170 H196" fill="none" stroke="${R}" stroke-width="22" stroke-linejoin="round" stroke-linecap="round"/>`,t:[282,122]},
// 3 L dentro anello C
{n:"Anello",m:`<path d="M186 48 A84 84 0 1 0 186 136" fill="none" stroke="${R}" stroke-width="18" stroke-linecap="round"/><path d="M92 50 V136 H150" fill="none" stroke="${K}" stroke-width="28"/>`,t:[290,122]},
// 4 Parentesi geometrica
{n:"Geometrico",m:`<path d="M64 0 V170 H190" fill="none" stroke="${K}" stroke-width="28"/><path d="M92 14 H176 V58" fill="none" stroke="${R}" stroke-width="28"/>`,t:[282,122]},
// 5 Spazio negativo
{n:"Quadrato",m:`<rect x="20" y="4" width="180" height="180" rx="22" fill="${R}"/><path d="M168 62 C156 44 136 36 116 36 C80 36 58 62 58 96 C58 128 80 152 116 152 C136 152 156 144 168 126" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round"/><path d="M104 76 V112 H134" fill="none" stroke="${K}" stroke-width="14"/>`,t:[290,122]},
// 6 Badge rotondo
{n:"Badge",m:`<circle cx="110" cy="94" r="92" fill="${K}"/><path d="M168 54 A70 70 0 1 0 168 134" fill="none" stroke="${R}" stroke-width="14" stroke-linecap="round"/><path d="M92 56 V130 H146" fill="none" stroke="#fff" stroke-width="22"/>`,t:[290,122]},
// 7 Elegante sottile, serif
{n:"Elegante",m:`<path d="M182 44 A80 80 0 1 0 182 144" fill="none" stroke="${R}" stroke-width="5"/><path d="M84 40 V148 H150" fill="none" stroke="${K}" stroke-width="9"/>`,t:[282,118],o:{f:"Georgia, 'Times New Roman', serif",w1:400,s1:62,l1:6,w2:400,s2:24,l2:12,c2:K}},
// 8 Verticale
{n:"Verticale",verticale:true},
// 9 Contorno
{n:"Contorno",m:`<path d="M190 36 C172 20 152 14 128 14 C84 14 56 46 56 92 V170 H196" fill="none" stroke="${K}" stroke-width="30" stroke-linejoin="round" stroke-linecap="round"/><path d="M190 36 C172 20 152 14 128 14 C84 14 56 46 56 92 V170 H196" fill="none" stroke="#fff" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/><circle cx="196" cy="170" r="12" fill="${R}"/>`,t:[282,122]},
// 10 Moduli
{n:"Moduli",m:(()=>{let s="";const q=30,g=6;const cells=[[1,0],[2,0],[3,0],[4,0],[0,1],[0,2],[0,3],[0,4],[1,5],[2,5],[3,5],[4,5],[0,5]];cells.forEach(([x,y])=>{const l=(x===0&&y>=1)||(y===5);s+=`<rect x="${40+x*(q+g)}" y="${y*(q+g)}" width="${q}" height="${q}" fill="${l?K:R}"/>`;});return s;})(),t:[282,122]},
];
const out=[];
L.forEach((l,i)=>{let svg;
 if(l.verticale){svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 240" width="720" height="240"><rect width="720" height="240" fill="#fff"/><g transform="translate(304,14) scale(0.62)"><path d="M60 92 C60 38 98 14 140 14 C162 14 180 20 192 30" fill="none" stroke="${R}" stroke-width="26" stroke-linecap="round"/><path d="M60 90 V150 Q60 170 80 170 H196" fill="none" stroke="${K}" stroke-width="26"/></g><text x="360" y="182" text-anchor="middle" font-family="${F}" font-size="44" font-weight="800" fill="${K}" letter-spacing="2">LEONE</text><text x="360" y="220" text-anchor="middle" font-family="${F}" font-size="22" font-weight="500" fill="${R}" letter-spacing="10">CONSULTING</text></svg>`;}
 else svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 240" width="720" height="240"><rect width="720" height="240" fill="#fff"/><g transform="translate(46,28)">${l.m}</g>${testo(l.t[0],l.t[1],l.o)}</svg>`;
 const f=String(i+1).padStart(2,"0")+"-"+l.n.toLowerCase().replace(/ /g,"-");fs.writeFileSync(f+".svg",svg);out.push({f,n:l.n,svg});});
fs.writeFileSync("tavola.html",`<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;800&display=swap"><style>body{margin:0;font-family:Archivo,sans-serif;background:#f2f2f2}.g{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:24px}.c{background:#fff}.c p{margin:0;padding:8px 14px;font-size:15px;border-top:1px solid #eee}.c svg{display:block;width:100%;height:auto}</style></head><body><div class="g">${out.map((o,i)=>`<div class="c">${o.svg}<p><b>${i+1}.</b> ${o.n}</p></div>`).join("")}</div></body></html>`);
fs.writeFileSync("list.json",JSON.stringify(out.map(o=>o.f)));
