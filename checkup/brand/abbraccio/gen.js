const fs=require('fs');const R="#e4002b",K="#111111",W="#ffffff";
const F="Archivo, 'Helvetica Neue', Arial, sans-serif";
const txt=(x,y,c2=R)=>`<text x="${x}" y="${y}" font-family="${F}" font-size="60" font-weight="800" fill="${K}" letter-spacing="1">LEONE</text><text x="${x+2}" y="${y+48}" font-family="${F}" font-size="30" font-weight="500" fill="${c2}" letter-spacing="9">CONSULTING</text>`;
const V=[
// A: braccia che si chiudono sulla L
{n:"Braccia",m:`<path d="M96 52 V134 H150" fill="none" stroke="${K}" stroke-width="26"/>
<path d="M160 30 C140 14 118 8 98 8 C46 8 14 46 14 94 C14 142 46 180 98 180 C126 180 150 170 166 150" fill="none" stroke="${R}" stroke-width="18" stroke-linecap="round"/>
<path d="M160 30 C170 40 168 56 150 60" fill="none" stroke="${R}" stroke-width="18" stroke-linecap="round"/>`},
// B: C che termina toccando le due estremità della L
{n:"Guscio",m:`<path d="M84 34 V150 H170" fill="none" stroke="${K}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M84 34 C40 40 16 76 16 108 C16 152 52 182 100 182 C136 182 162 168 170 150" fill="none" stroke="${R}" stroke-width="12" stroke-linecap="round"/>`},
// D: abbraccio stretto, la C segue la forma della L
{n:"Stretto",m:`<path d="M80 40 V146 H150" fill="none" stroke="${K}" stroke-width="24"/>
<path d="M166 34 C150 18 130 10 108 10 C60 10 30 44 30 96 C30 148 60 180 108 180 C134 180 156 170 170 152" fill="none" stroke="${R}" stroke-width="14" stroke-linecap="round"/>
<path d="M166 34 C150 18 130 10 108 10" fill="none" stroke="${R}" stroke-width="14" stroke-linecap="round"/>`},
// E: abbraccio pieno, C spessa a mezzaluna che contiene la L
{n:"Mezzaluna",m:`<path d="M178 46 C160 22 132 10 104 10 C52 10 12 48 12 96 C12 144 52 182 104 182 C132 182 160 170 178 146 L156 130 C142 148 124 156 104 156 C68 156 40 130 40 96 C40 62 68 36 104 36 C124 36 142 44 156 62 Z" fill="${R}"/>
<path d="M84 62 V124 H128" fill="none" stroke="${K}" stroke-width="20"/>`},
// F: icona in negativo
{n:"Icona",m:`<rect x="10" y="4" width="184" height="184" rx="40" fill="${K}"/><path d="M160 58 C148 42 128 32 104 32 C66 32 38 60 38 96 C38 132 66 160 104 160 C128 160 148 150 160 134" fill="none" stroke="${R}" stroke-width="16" stroke-linecap="round"/><path d="M94 64 V122 H136" fill="none" stroke="${W}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>`}
];
const out=[];V.forEach((v,i)=>{const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 240" width="720" height="240"><rect width="720" height="240" fill="#fff"/><g transform="translate(46,24)">${v.m}</g>${txt(290,122)}</svg>`;
 const f=String.fromCharCode(65+i)+"-"+v.n.toLowerCase();fs.writeFileSync(f+".svg",svg);out.push({f,n:v.n,svg});});
fs.writeFileSync("tavola.html",`<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;800&display=swap"><style>body{margin:0;font-family:Archivo,sans-serif;background:#f2f2f2}.g{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:24px}.c{background:#fff}.c p{margin:0;padding:8px 14px;font-size:15px;border-top:1px solid #eee}.c svg{display:block;width:100%;height:auto}</style></head><body><div class="g">${out.map(o=>`<div class="c">${o.svg}<p><b>${o.f[0]}.</b> ${o.n}</p></div>`).join("")}</div></body></html>`);
fs.writeFileSync("list.json",JSON.stringify(out.map(o=>o.f)));
