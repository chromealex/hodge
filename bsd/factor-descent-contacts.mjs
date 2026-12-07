import {sqrtInt} from "./triangle.mjs";
import {certificate} from "./bsd.mjs";
import {masks,evaluate,transform,compose} from "./quartic-reduced.mjs";
import {improve,primesTo,checkTransform} from "./quartic-invariant.mjs";
import {split,conic,substitute,hit} from "./factor-descent.mjs";
import {prepare,canonical,quadraticMasks,search,fastContact} from "./factor-descent-wide.mjs";

function ck(x,m){if(!x)throw Error(m)}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function abs(x){return x<0n?-x:x}
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function qe(f,a,b){return f[0]*a*a+f[1]*a*b+f[2]*b*b}
function size(f){return f.reduce((s,x)=>{x=abs(x);return x>s?x:s},0n)}
function normalize(P){const g=P.reduce(gcd,0n);if(!g)return null;P=P.map(x=>x/g);if(P[1]<0n||!P[1]&&P[0]<0n)P=P.map(x=>-x);if(P[2]<0n)P[2]=-P[2];return P}
function pointKey(P){return P.map(String).join(",")}
function alternativeContacts(f,d,P,R){
 const U=conic(f,d,P,P.findIndex(x=>x!==0n)),old=normalize(P),found=new Map();
 for(let a=0;a<=R;a++)for(let b=-R;b<=R;b++){if(gcd(BigInt(a),BigInt(b))!==1n)continue;const Q=normalize(U.map(x=>qe(x,BigInt(a),BigInt(b))));if(!Q||!Q[0]&&!Q[1]||pointKey(Q)===pointKey(old))continue;ck(qe(f,Q[0],Q[1])===d*Q[2]*Q[2],"alternative contact identity");found.set(pointKey(Q),Q)}
 return [...found.values()].sort((a,b)=>{const x=size(a),y=size(b);return x<y?-1:x>y?1:pointKey(a)<pointKey(b)?-1:pointKey(a)>pointKey(b)?1:0})
}
function makeChart(n,S,ds,side,P,p,ps){
 const U=conic(S.f[side],ds[side],P,p),F=substitute(S.f[1-side],U).map(x=>x*ds[1-side]),R=improve(F,n,ps);
 checkTransform(F,R);
 return {ds:ds.map(String),side,contact:P.map(String),pivot:p,forms:U.map(a=>a.map(String)),quartic:F.map(String),reduction:{matrix:R.M.map(String),scale:String(R.scale),quartic:R.f.map(String)}}
}
function prepareMore(o,B,ps,R,K){
 const {queue:base,stats}=prepare(o,B,ps),unique=new Map(),contacts=new Map();
 const add=(q,origin)=>{const key=canonical(q.T.reduction.quartic);if(!unique.has(key))unique.set(key,{...q,key,origin,size:size(q.T.reduction.quartic.map(BigInt))})};
 for(const q of base)add(q,"stage38");
 for(const q of base){const T=q.T,side=T.side,ds=T.ds.map(BigInt),f=q.S.f[side],d=ds[side],key=q.m+":"+q.k+":"+side;if(contacts.has(key))continue;const P=T.contact.map(BigInt);contacts.set(key,alternativeContacts(f,d,P,R).slice(0,K));
  for(const Q of contacts.get(key))for(let p=0;p<3;p++)if(Q[p]){const next=makeChart(o.n,q.S,ds,side,Q,p,ps);add({...q,T:next},"alternative")}
 }
 const queue=[...unique.values()].sort((a,b)=>a.size<b.size?-1:a.size>b.size?1:a.key<b.key?-1:a.key>b.key?1:0);
 return {stats:{baseCharts:stats.conicCharts,baseUnique:queue.filter(q=>q.origin==="stage38").length,contactFamilies:contacts.size,alternativeContacts:[...contacts.values()].reduce((s,a)=>s+a.length,0),alternativeUnique:queue.filter(q=>q.origin==="alternative").length,uniqueQuartics:queue.length},queue}
}
function bounds(H,B,R,K){ck(Number.isInteger(H)&&H>=4096&&H<=32768&&Number.isInteger(B)&&B>=512&&B<=1024&&Number.isInteger(R)&&R>=1&&R<=5&&Number.isInteger(K)&&K>=1&&K<=8,"bounds")}
function stages(H){return [...new Set([4096,Math.min(8192,H),H])]}
function summary(rows,H,B,R,K){const s={targets:rows.length,height:H,contactBound:B,directionBound:R,contactsPerFamily:K};for(const k of ["baseCharts","baseUnique","contactFamilies","alternativeContacts","alternativeUnique","uniqueQuartics"])s[k]=rows.reduce((v,r)=>v+r.stats[k],0);const ts=rows.flatMap(r=>r.trials);return {...s,searchedShells:ts.length,exactQuarticTests:ts.reduce((v,t)=>v+t.tested,0),rationalQuarticRoots:ts.reduce((v,t)=>v+t.roots,0),newRankTwo:rows.filter(r=>r.rank===2).length,rankOneOnly:rows.filter(r=>r.rank===1).length}}
function targets(s38,ns){const a=s38.rows.filter(r=>r.rank<2);if(ns===null)return a;ck(Array.isArray(ns)&&ns.length===new Set(ns).size&&ns.every(n=>a.some(r=>r.n===n)),"target selection");return a.filter(r=>ns.includes(r.n))}
function run(s36,s38,H=8192,B=512,R=2,K=2,ns=null){
 bounds(H,B,R,K);const prior=new Map(s36.rows.map(r=>[r.n,r])),ps=primesTo(10000),rows=[];
 for(const r of targets(s38,ns)){
  const o=prior.get(r.n),c=certificate(r.n,r.points);ck(o&&same(o.points,r.points)&&c.lower===1&&c.upper===2,"prior certificate");
  const {stats,queue}=prepareMore(o,B,ps,R,K),trials=[],points=r.points.slice();let rank=1,found=false,L=0,hitModel=null;
  for(const h of stages(H)){
   for(let j=0;j<queue.length;j++){
    const q=queue[j];if(h===4096&&B===512&&q.origin==="stage38")continue;
    const t=search(r.n,q.M,q.S,q.T,h,L);trials.push({j,height:h,lowerHeight:L,tested:t.tested,roots:t.roots,hit:t.hit});
    if(t.hit){points.push(t.hit.witness.point);const cert=certificate(r.n,points);ck(cert.lower===2&&cert.upper===2,"rank jump");rank=2;found=true;hitModel=q.T;break}
   }
   if(found)break;L=h
  }
  rows.push({n:r.n,previousRank:1,rank,points,stats,trials,hitModel})
 }
 return {summary:summary(rows,H,B,R,K),rows}
}
function verifyReport(s36,s38,result,ns=null){
 const {height:H,contactBound:B,directionBound:R,contactsPerFamily:K}=result.summary;bounds(H,B,R,K);const old=targets(s38,ns),prior=new Map(s36.rows.map(r=>[r.n,r])),ps=primesTo(10000);
 ck(same(old.map(r=>r.n),result.rows.map(r=>r.n)),"coverage");
 for(let i=0;i<old.length;i++){const o=old[i],r=result.rows[i],pre=certificate(o.n,o.points);ck(pre.lower===1&&pre.upper===2&&r.previousRank===1&&same(o.points,r.points.slice(0,o.points.length)),"prefix");
  const {stats,queue}=prepareMore(prior.get(o.n),B,ps,R,K);ck(same(stats,r.stats),"model accounting");let ti=0,L=0,found=null;
  for(const h of stages(H)){
   for(let j=0;j<queue.length;j++){const q=queue[j];if(h===4096&&B===512&&q.origin==="stage38")continue;
    const t=r.trials[ti++];ck(t&&t.j===j&&t.height===h&&t.lowerHeight===L&&Number.isSafeInteger(t.tested)&&Number.isSafeInteger(t.roots)&&t.tested>=t.roots&&t.roots>=0,"trial accounting");
    if(t.hit){const [a,b]=t.hit.parameters;ck(Number.isInteger(a)&&Number.isInteger(b)&&a>=0&&a<=h&&Math.abs(b)<=h&&(!L||Math.max(a,Math.abs(b))>L)&&gcd(BigInt(a),BigInt(b))===1n&&t.roots>=1&&same(q.T,r.hitModel),"hit model/bounds");
     const proof=hit(r.n,q.M,q.S,q.T,BigInt(a),BigInt(b));ck(proof&&same(proof,t.hit),"witness replay");found=proof.witness.point;break}
   }
   if(found)break;L=h
  }
  ck(ti===r.trials.length,"trial count");if(found)ck(r.rank===2&&r.points.length===o.points.length+1&&same(r.points.at(-1),found),"rank-two witness");else ck(r.rank===1&&same(o.points,r.points)&&r.hitModel===null,"unwitnessed rank");
  const c=certificate(r.n,r.points);ck(c.lower===r.rank&&c.upper===2,"rank replay")
 }
 ck(same(summary(result.rows,H,B,R,K),result.summary),"summary");return true
}
function selftest(){
 const f=[1n,0n,1n],P=[1n,0n,1n],a=alternativeContacts(f,1n,P,3);ck(a.length>0&&a.every(Q=>qe(f,Q[0],Q[1])===Q[2]*Q[2]),"contact control");
 ck(a.some(Q=>abs(Q[0])===3n&&abs(Q[1])===4n||abs(Q[0])===4n&&abs(Q[1])===3n),"Pythagorean contact control");
 return {alternativeContacts:a.length}
}
export {run,verifyReport,selftest,summary,prepareMore};
