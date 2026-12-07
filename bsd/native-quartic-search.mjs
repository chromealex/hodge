import {prepareMore} from "./factor-descent-contacts.mjs";
import {canonical} from "./factor-descent-wide.mjs";
import {primesTo} from "./quartic-invariant.mjs";
import {hit as liftFactor} from "./factor-descent.mjs";
import {reconstruct as lift40} from "./quadratic-norm-descent.mjs";
import {reconstruct as lift41} from "./general-quadratic-descent.mjs";
import {field} from "./real-quadratic.mjs";
import {certificate} from "./bsd.mjs";

function ck(ok,msg){if(!ok)throw Error(msg)}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function abs(a){return a<0n?-a:a}
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function fnv(s){let h=14695981039346656037n;for(let i=0;i<s.length;i++){ck(s.charCodeAt(i)<128,"non-ASCII manifest");h=BigInt.asUintN(64,(h^BigInt(s.charCodeAt(i)))*1099511628211n)}return h.toString(16).padStart(16,"0")}
function cmp(a,b){for(let i=0;i<Math.min(a.length,b.length);i++)if(a[i]!==b[i])return a[i]-b[i];return a.length-b.length}
function modelKey(m){return [m.n,m.stage,m.j,m.k].join(" ")}
function height(f){return Math.max(...f.map(c=>Math.abs(Number(c))))}
function prepare(s36,s39,s40,s41,s42){
 const out=[],cache=new Map(),catalogs=new Map(),ps=primesTo(10000);
 for(const r of s42.rows){
  ck(r.rankLower===1&&r.rankUpper===2,"prior certificate");
  const o=s36.rows.find(x=>x.n===r.n),old=s39.rows.find(x=>x.n===r.n);
  ck(o&&old&&same(old.points,r.points)&&certificate(r.n,r.points).lower===1,"target prefix");
  const queue=prepareMore(o,512,ps,2,2).queue;cache.set(r.n,queue);
  let rows=queue.map((q,j)=>({n:r.n,stage:39,j,k:0,f:q.T.reduction.quartic}));
  for(const [stage,s] of [[40,s40],[41,s41]]){
   const t=s.rows.find(x=>x.n===r.n);ck(t&&same(t.points,r.points),"norm prefix");
   catalogs.set(r.n+":"+stage,t.reports);
   for(let j=0;j<t.reports.length;j++)for(let k=0;k<t.reports[j].models.length;k++)rows.push({n:r.n,stage,j,k,f:t.reports[j].models[k].reduction.quartic})
  }
  const unique=new Map();
  for(const t of rows){const key=canonical(t.f);if(!unique.has(key))unique.set(key,t)}
  rows=[...unique.values()].filter(r=>r.f.every(c=>abs(BigInt(c))<1000000000n)).sort((a,b)=>height(a.f)-height(b.f)||a.stage-b.stage||a.j-b.j||a.k-b.k);
  // Executed stage: complete compact list for the first two curves, twelve
  // smallest representatives for the other four. Other choices are not searched.
  if(r.n!==3593&&r.n!==4481)rows=rows.slice(0,12);
  for(const t of rows)out.push({...t,f:t.f.map(Number)})
 }
 return {models:out,cache,catalogs}
}
function manifest(models){return models.map(m=>[m.n,m.stage,m.j,m.k,...m.f].join(" ")).join("\n")+"\n"}
function jobs(models){const full=models.map(m=>({...m,H:65536,L:0})),wide=models.filter(m=>m.n!==9281&&m.stage===39&&m.j<12).map(m=>({...m,H:131072,L:65536}));return [...full,...wide]}
function jobKey(t){return [t.n,t.stage,t.j,t.k,t.H,t.L].join(" ")}
function normalize(dones,roots){
 const a=dones.map(t=>[t.n,t.stage,t.j,t.k,t.H,t.L,t.tested,t.roots]).sort(cmp);
 const b=roots.map(t=>[t.n,t.stage,t.j,t.k,t.a,t.b]).sort(cmp);
 return a.map(t=>t.join(" ")+"\n").join("")+b.map(t=>"ROOT "+t.join(" ")+"\n").join("")
}
function parseLog(log,expected){
 const map=new Map(expected.map(t=>[jobKey(t),t])),seen=new Set(),dones=[],roots=[],pending=[];
 for(const raw of log.split(/\r?\n/)){
  const s=raw.trim();if(!s)continue;
  const p=s.split(/\s+/),kind=p.shift();ck(p.every(x=>/^-?(0|[1-9]\d*)$/.test(x)),"invalid log integer");
  const v=p.map(Number);ck(v.every(Number.isSafeInteger),"unsafe log integer");
  if(kind==="ROOT"){
   ck(v.length===6,"root record");const [n,stage,j,k,a,b]=v;pending.push({n,stage,j,k,a,b});continue
  }
  ck(kind==="DONE"&&v.length===9,"done record");
  const [n,stage,j,k,H,L,tested,count,ms]=v,t={n,stage,j,k,H,L,tested,roots:count},key=jobKey(t),m=map.get(key);
  ck(m&&!seen.has(key)&&tested>=count&&count>=0&&ms>=0,"unexpected pass");
  ck(pending.length===count,"root count");
  const rs=new Set();
  for(const r of pending){
   ck(modelKey(r)===modelKey(t)&&r.a>=0&&r.a<=H&&Math.abs(r.b)<=H&&(!L||Math.max(r.a,Math.abs(r.b))>L)&&gcd(BigInt(r.a),BigInt(r.b))===1n,"root bounds");
   const rk=r.a+","+r.b;ck(!rs.has(rk),"duplicate root");rs.add(rk);
   roots.push(r)
  }
  pending=[];seen.add(key);dones.push(t)
 }
 ck(!pending.length&&seen.size===map.size,"incomplete log");
 return {dones,roots}
}
function liftRoot(P,r){
 const q=P.cache.get(r.n),a=BigInt(r.a),b=BigInt(r.b);
 if(r.stage===39){const t=q[r.j],h=liftFactor(r.n,t.M,t.S,t.T,a,b);return h?{point:h.witness.point,proof:h}:null}
 const report=P.catalogs.get(r.n+":"+r.stage)[r.j],t=report.models[r.k],p=report.norm;
 if(r.stage===40){
  const R={A:p.A.map(BigInt),B:p.B.map(BigInt),C:BigInt(p.numerator),D:BigInt(p.denominator),res:BigInt(p.resultant)},h=lift40(r.n,q[report.queueIndex],R,t,a,b);
  return h?{point:h.point,proof:h}:null
 }
 ck(r.stage===41,"unsupported stage");
 const R={A:p.A.map(BigInt),B:p.B.map(BigInt),N:BigInt(p.numerator),D:BigInt(p.denominator),res:BigInt(p.resultant),contentClass:p.contentClass},h=lift41(r.n,q[report.queueIndex],R,field(report.field),t,a,b);
 return h?{point:h.point,proof:h}:null
}
function report(s42,P,dones,roots){
 const expected=jobs(P.models),map=new Map(expected.map(t=>[jobKey(t),t])),seen=new Set(),counts=new Map();
 ck(dones.length===expected.length,"pass count");
 for(const t of dones){const key=jobKey(t);ck(map.has(key)&&!seen.has(key)&&Number.isSafeInteger(t.tested)&&Number.isSafeInteger(t.roots)&&t.tested>=t.roots&&t.roots>=0,"bad pass");seen.add(key);counts.set(key,0)}
 const modelMap=new Map(P.models.map(m=>[modelKey(m),m])),unique=new Set();
 for(const r of roots){
  const m=modelMap.get(modelKey(r)),H=r.a>65536||Math.abs(r.b)>65536?131072:65536,L=H===131072?65536:0;
  const key=jobKey({...r,H,L}),rk=modelKey(r)+" "+r.a+" "+r.b;
  ck(m&&counts.has(key)&&!unique.has(rk)&&Number.isSafeInteger(r.a)&&Number.isSafeInteger(r.b)&&r.a>=0&&r.a<=H&&Math.abs(r.b)<=H&&gcd(BigInt(r.a),BigInt(r.b))===1n,"bad root");
  unique.add(rk);counts.set(key,counts.get(key)+1);
  const a=BigInt(r.a),b=BigInt(r.b),y=m.f.reduce((s,c,i)=>s+BigInt(c)*a**BigInt(4-i)*b**BigInt(i),0n);
  ck(y>0n,"nonpositive root");
  let lo=0n,hi=1n;while(hi*hi<y)hi*=2n;while(hi-lo>1n){const mid=(hi+lo)/2n;if(mid*mid<y)lo=mid;else hi=mid}
  ck(hi*hi===y,"nonsquare root")
 }
 for(const t of dones)ck(counts.get(jobKey(t))===t.roots,"root accounting");
 const orderedDones=dones.slice().sort((a,b)=>cmp([a.n,a.stage,a.j,a.k,a.H,a.L],[b.n,b.stage,b.j,b.k,b.H,b.L]));
 const orderedRoots=roots.slice().sort((a,b)=>cmp([a.n,a.stage,a.j,a.k,a.a,a.b],[b.n,b.stage,b.j,b.k,b.a,b.b]));
 const rows=[];let lifted=0;
 for(const o of s42.rows){
  const points=o.points.slice(),hits=[];let rank=o.rankLower;
  for(const r of orderedRoots.filter(t=>t.n===o.n)){
   const h=liftRoot(P,r);
   if(!h){hits.push({...r,point:null,independent:false});continue}
   lifted++;const c=certificate(o.n,[...points,h.point]);ck(c.upper===2&&c.lower>=rank&&c.lower<=rank+1,"invalid rank");
   const independent=c.lower>rank;
   if(independent){points.push(h.point);rank=c.lower}
   hits.push({...r,...h,independent,certificate:c})
  }
  const c=certificate(o.n,points);ck(c.lower===rank&&c.upper===2,"rank replay");
  rows.push({n:o.n,previousRank:o.rankLower,rank,analyticRank:o.analyticRank,points,hits,certificate:c})
 }
 return {summary:{targets:rows.length,models:P.models.length,fullHeight:65536,wideHeight:131072,wideModels:expected.length-P.models.length,searchPasses:expected.length,exactQuarticTests:orderedDones.reduce((s,r)=>s+r.tested,0),rationalQuarticRoots:orderedRoots.length,liftedRoots:lifted,newRankTwo:rows.filter(r=>r.rank===2).length,rankOneOnly:rows.filter(r=>r.rank===1).length},manifestHash:fnv(manifest(P.models)),resultHash:fnv(normalize(orderedDones,orderedRoots)),passes:orderedDones,roots:orderedRoots,rows}
}
export {prepare,manifest,jobs,parseLog,report,fnv};
