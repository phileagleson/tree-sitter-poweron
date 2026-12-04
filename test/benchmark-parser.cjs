const fs = require('node:fs');
const path = require('node:path');
const {performance} = require('node:perf_hooks');
const repo = path.resolve(process.argv[2] || '.');
const root = path.resolve(process.argv[3] || '.');
const Parser = require(require.resolve('tree-sitter', {paths:[repo]}));
const parser = new Parser();
parser.setLanguage(require(repo));
const files = ['Common/RD.LOANAPP.DEF','Common/RD.LOANAPP.FMP','Common/RD.COLLECTION.SCREEN.WIN.PRO','Common/PS.HOEPA','EAR/EAR.NAME.741','Common/RD.MAW.PRO','ELA/ELA.COMMON.PRO.741'];
const samples = Number(process.argv[4] || 50);
function stats(a) { a.sort((x,y)=>x-y); return {mean_ms:+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(3),median_ms:+a[Math.floor(a.length/2)].toFixed(3),p95_ms:+a[Math.ceil(a.length*.95)-1].toFixed(3)}; }
for (const file of files) {
 const filename=path.join(root,file);
 if (!fs.existsSync(filename)) { console.error('Missing: '+filename); continue; }
 const source=fs.readFileSync(filename,'utf8');
 const options={bufferSize:Math.max(1024*1024,Buffer.byteLength(source,'utf8')*2+1024)};
 for(let i=0;i<10;i++) parser.parse(source, null, options);
 if(global.gc) global.gc();
 const times=[]; let tree;
 for(let i=0;i<samples;i++) { const t=performance.now(); tree=parser.parse(source, null, options); times.push(performance.now()-t); }
 console.log(JSON.stringify({file,bytes:Buffer.byteLength(source),has_error:tree.rootNode.hasError,...stats(times)}));
}
console.log(JSON.stringify({peak_rss_kib:process.resourceUsage().maxRSS,node:process.version,samples}));
