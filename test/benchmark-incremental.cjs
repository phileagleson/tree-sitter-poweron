const fs = require('node:fs');
const path = require('node:path');
const {performance} = require('node:perf_hooks');
const repo = path.resolve(process.argv[2] || '.');
const root = path.resolve(process.argv[3] || '.');
const samples = Number(process.argv[4] || 50);
if (!Number.isInteger(samples) || samples < 1 || !global.gc) throw Error('Use --expose-gc and a positive sample count');
const Parser = require(require.resolve('tree-sitter', {paths:[repo]}));
const parser = new Parser();
parser.setLanguage(require(repo));
const files = ['Common/RD.LOANAPP.DEF','Common/RD.LOANAPP.FMP','Common/RD.COLLECTION.SCREEN.WIN.PRO','Common/PS.HOEPA','EAR/EAR.NAME.741','Common/RD.MAW.PRO','ELA/ELA.COMMON.PRO.741'];
function stats(a) { a.sort((x,y)=>x-y); return {mean_ms:+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(3),median_ms:+a[Math.floor(a.length/2)].toFixed(3),p95_ms:+a[Math.ceil(a.length*.95)-1].toFixed(3)}; }
function point(s,i) { const prefix=s.slice(0,i); return {row:prefix.split('\n').length-1,column:i-prefix.lastIndexOf('\n')-1}; }
for (const file of files) {
 const source=fs.readFileSync(path.join(root,file),'utf8');
 const options={bufferSize:Math.max(1024*1024,Buffer.byteLength(source)*2+1024)};
 const matches=[...source.matchAll(/^[ \t]*([A-Za-z][A-Za-z0-9_]*)[ \t]*=/gm)];
 if (!matches.length) { console.error('No assignment-like line: '+file); continue; }
 const m=matches[Math.floor(matches.length/2)];
 const start=m.index+m[0].indexOf(m[1]);
 for(const [scenario,index,removed,added] of [['identifier_insert',start+m[1].length,'','X'],['remove_equals',m.index+m[0].length-1,'=',''],['whitespace_insert',start,'',' ']]) {
  const changed=source.slice(0,index)+added+source.slice(index+removed.length);
  const forward={startIndex:index,oldEndIndex:index+removed.length,newEndIndex:index+added.length,startPosition:point(source,index),oldEndPosition:point(source,index+removed.length),newEndPosition:point(changed,index+added.length)};
  const reverse={startIndex:index,oldEndIndex:forward.newEndIndex,newEndIndex:forward.oldEndIndex,startPosition:forward.startPosition,oldEndPosition:forward.newEndPosition,newEndPosition:forward.oldEndPosition};
  const expected=parser.parse(changed,null,options).rootNode.toString();
  const original=parser.parse(source,null,options).rootNode.toString();
  let tree=parser.parse(source,null,options); const insert=[],undo=[];
  for(let i=0;i<samples+10;i++) {
   tree.edit(forward); let t=performance.now(); tree=parser.parse(changed,tree,options); let elapsed=performance.now()-t;
   if(i===0 && tree.rootNode.toString()!==expected) throw Error('Incremental mismatch: '+file+' '+scenario);
   if(i>=10) insert.push(elapsed);
   tree.edit(reverse); t=performance.now(); tree=parser.parse(source,tree,options); elapsed=performance.now()-t;
   if(i===0 && tree.rootNode.toString()!==original) throw Error('Undo mismatch: '+file+' '+scenario);
   if(i>=10) undo.push(elapsed);
   if(i%10===0) global.gc();
  }
  tree=null; global.gc();
  console.log(JSON.stringify({file,scenario,index,samples,edit:stats(insert),undo:stats(undo),rss_kib:Math.round(process.memoryUsage().rss/1024)}));
 }
}
console.log(JSON.stringify({peak_rss_kib:process.resourceUsage().maxRSS,node:process.version}));
