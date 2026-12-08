import {readFileSync} from 'node:fs';
function verify60(Hs,inputs){
const mod=x=>(x%3+3)%3;
const H=inputs["hilbert58.json"].fields[0].H;
const H0=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>i<4&&j<4?H[i][j]:i>=4&&j>=4?mod(-H[i-4][j-4]):0));
const matrices=[H0,...Hs];
const W=[inputs["local28-independent.json"].rref,inputs["local29-summary.json"].rows,inputs["local30-summary.json"].rows];
function rank(a){a=a.map(r=>r.map(mod));let h=0;for(let j=0;j<a[0].length&&h<a.length;j++){let i=h;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[h]]=[a[h],a[i]];let u=a[h][j];a[h]=a[h].map(x=>mod(x*u));for(let k=h+1;k<a.length;k++){let v=a[k][j];a[k]=a[k].map((x,t)=>mod(x-v*a[h][t]));}h++;}return h;}
const pair=(x,y,P)=>mod(x.reduce((s,t,i)=>s+t*y.reduce((u,v,j)=>u+P[i][j]*v,0),0));
let gramChecks=0;
for(let i=0;i<3;i++){let P=matrices[i];if(rank(P)!==P.length)throw Error("degenerate");if(P.some((r,i)=>r.some((x,j)=>mod(x+P[j][i]))))throw Error("skew");for(let x of W[i])for(let y of W[i]){if(pair(x,y,P))throw Error("Gram");gramChecks++;}}
const ref=inputs["local36-tests.json"].models["864b1"].referenceBlocks,g=inputs["global39-summary.json"].models["864b1"];
if(!g.ordinarySupportCertified)throw Error("support");
const other=g.triadicRows;
const symbols=matrices.map((P,i)=>pair(ref[i],other[i],P));
if(mod(symbols.reduce((a,b)=>a+b,0)))throw Error("global reciprocity");
return {status:"PASS",model:"864b1",matrixRanks:matrices.map(rank),gramChecks,selectedFactorSymbols:symbols,globalReciprocitySum:mod(symbols.reduce((a,b)=>a+b,0)),globalWitnessPairs:1};
}
const read=p=>JSON.parse(readFileSync(new URL('./results/'+p,import.meta.url),'utf8'));
const inputs=Object.fromEntries(["hilbert58.json","local28-independent.json","local29-summary.json","local30-summary.json","local36-tests.json","global39-summary.json"].map(p=>[p,read(p)]));
process.stdout.write(JSON.stringify(verify60(read('hilbert60-b1-matrices.json').blocks.map(b=>b.matrix),inputs),null,2)+'\n');
