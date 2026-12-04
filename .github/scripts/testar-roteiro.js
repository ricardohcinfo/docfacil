const fs=require('fs'), dir=process.argv[2];
const src=fs.readFileSync(dir+'/documentos.js','utf8')+'\n'+fs.readFileSync(dir+'/roteiro.js','utf8').split('// ---------------------------------------------------------------------\n//  Tela do roteiro')[0]+';module.exports={DOCUMENTOS,PERGUNTAS,montarRoteiro};';
const m=new module.constructor(); m._compile(src,'x.js'); const {DOCUMENTOS,PERGUNTAS,montarRoteiro}=m.exports;
const titulos=new Set(DOCUMENTOS.map(d=>d.titulo)); let combos=0, faltando=new Set(), vazios=0, max=0, usados=new Set();
function rec(i,r){ if(i===PERGUNTAS.length){ combos++; const e=montarRoteiro(r); let n=0; e.forEach(et=>et.passos.forEach(p=>{n++; if(p.doc){ if(!titulos.has(p.doc)) faltando.add(p.doc); usados.add(p.doc);} })); if(!n) vazios++; max=Math.max(max,n); return;} for(const [v] of PERGUNTAS[i].opcoes) rec(i+1,{...r,[PERGUNTAS[i].id]:v}); }
rec(0,{});
console.log('combinações:',combos,'| sem passos:',vazios,'| máx passos:',max);
console.log('títulos inexistentes:',[...faltando]);
console.log('cards nunca usados:',DOCUMENTOS.map(d=>d.titulo).filter(t=>!usados.has(t)).length);
const ex=montarRoteiro({diag:'tea',idade:'crianca',cidade:'osasco',laudo:'nao',renda:'naosei',transporte:'publico',plano:'sim'});
ex.forEach(et=>console.log('\n#',et.nome, et.passos.map(p=>'\n  - '+(p.doc||p.texto)).join('')));
