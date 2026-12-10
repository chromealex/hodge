// AR109: combine exact Frey signed traces and the preceding higher descent.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url),'utf8'));
const old=read('./ar105-regular-sieve.json'), newer=read('./ar107-zero-second.json'), spread=read('./ar108-result.json');
const m11=x=>((x%11)+11)%11;
function makeTrace(p){
 const m=x=>((x%p)+p)%p;
 const eta=new Int8Array(p);eta.fill(-1);eta[0]=0;
 const cubes=new Int32Array(p);
 for(let i=1;i<p;i++)eta[i*i%p]=1;
 for(let i=0;i<p;i++)cubes[i]=m(m(i*i)*i);
 function trace(a,b){a=m(a);b=m(b);let s=0,v=b;for(let x=0;x<p;x++){let q=cubes[x]+v;if(q>=p)q-=p;s-=eta[q];v+=a;if(v>=p)v-=p;}return s}
 const target=trace(-30,65),allow=a=>[m11(target),m11(-target)].includes(m11(a));
 function chart(t){
  if(t===p)return trace(0,-5);
  assert(m(5+cubes[t])!==0,'singular case handled separately');
  return trace(15*t,m(5*m(5-cubes[t])));
 }
 return {target,allow,chart};
}
const p0=98473, f0=makeTrace(p0);
assert.equal(f0.target,178);
const hist=Array.from({length:11},()=>({total:0,pass:0,labels:Array(11).fill(0)}));
const oldTraces=[];
for(const r of old.rows){
 const tr=f0.chart(r.t),ok=f0.allow(tr);oldTraces.push([r.t,tr,ok]);
 const S=r.S[0],h=hist[S];assert(r.S.every(s=>s===S));
 assert.equal(m11(r.T.reduce((a,b)=>a+b,0)),S);
 h.total++;if(ok){h.pass++;for(let k=0;k<11;k++)h.labels[k]+=r.labels[k+','+S]||0;}
}
assert.equal(oldTraces.length,806);assert.equal(oldTraces.filter(r=>r[2]).length,162);
assert.deepEqual(hist.map(h=>h.pass),[0,15,24,3,24,15,15,24,3,24,15]);
const oldCaps=[];
for(let beta=0;beta<11;beta++){
 let cap=0;for(let S=0;S<11;S++)cap+=hist[S].labels[m11(2+beta*(S-9))];
 oldCaps.push(cap);
}
assert(oldCaps.every(n=>n===1782));
assert(old.summary.singular.length===3&&f0.allow(p0+1));
const p=980893,f=makeTrace(p);assert.equal(f.target,-1150);
const newTraces=newer.fixed.map(r=>{const tr=f.chart(r.t);return [r.t,tr,f.allow(tr)]});
assert.equal(newTraces.length,696);
const passed=new Set(newTraces.filter(r=>r[2]).map(r=>r[0]));
assert.equal(passed.size,123);
const rows=newer.rows.filter(r=>passed.has(r.t));assert.equal(rows.length,1353);
function pc(x){let n=0;while(x){x&=x-1n;n++}return n}
const caps=[];
for(let s=0;s<11;s++){
 const rs=rows.filter(r=>r.n===m11(s*r.k)),A=[],B=[];
 for(let a=0;a<11;a++)for(let b=0;b<11;b++)for(let c=0;c<11;c++){
  let am=0n,bm=0n;
  for(let i=0;i<rs.length;i++){const r=rs[i],v=m11(a*r.k+b*r.u[0]+c*r.u[1]);if(v===r.y[0])am|=1n<<BigInt(i);if(v===r.y[1])bm|=1n<<BigInt(i);}
  A.push({am,abc:[a,b,c],n:pc(am)});B.push({am:bm,abc:[a,b,c],n:pc(bm)});
 }
 A.sort((a,b)=>b.n-a.n);B.sort((a,b)=>b.n-a.n);
 let best=0,example=null;
 for(const a of A){if(a.n<=best)break;for(const b of B){if(b.n<=best)break;const n=pc(a.am&b.am);if(n>best){best=n;example=[a.abc,b.abc]}}}
 assert(example&&rs.filter(r=>example.every((v,i)=>m11(v[0]*r.k+v[1]*r.u[0]+v[2]*r.u[1])===r.y[i])).length===best);
 caps.push({d:s,fourth:rs.length,best,example});
}
assert.deepEqual(caps.map(r=>r.best),[12,10,10,9,10,10,9,10,10,10,11]);
const previous=[24,22,21,22,22,23,24,23,21,22,25];
const gain=Math.min(...caps.map((r,i)=>previous[i]-r.best));assert.equal(gain,11);
const classLink=Array.from({length:11},(_,S)=>({newAbsolute:S,oldAbsolute:m11(9+8*(S-2))}));
assert.equal(classLink[5].oldAbsolute,0);
const result={status:'PASS',old:{p:p0,target:f0.target,regular:806,pass:162,regularCap:1782,allDiskCap:1815,counts:hist.map(h=>h.pass),traceRows:oldTraces},newKnown:{p,target:f.target,regular:696,pass:123,thirdCompatible:1353,cap:12,caps,traceRows:newTraces},classLink,uniformGain:gain,newRationalBranchCap:688-gain,globalTraceCurvePointBound:396};
console.log(JSON.stringify({...result,old:{...result.old,traceRows:undefined},newKnown:{...result.newKnown,traceRows:undefined}},null,2));
if(process.argv[2])writeFileSync(process.argv[2],JSON.stringify(result,null,2)+'\n');
