const fs=require('fs'),D=require('../moduli/dati-utile.js');
fs.writeFileSync(__dirname+'/index.html',fs.readFileSync(__dirname+'/template.html','utf8').replace('/*DATI*/',JSON.stringify(D).replace(/</g,'\\u003c')));
