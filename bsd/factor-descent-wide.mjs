import {sqrtInt} from "./triangle.mjs";
import {certificate} from "./bsd.mjs";
import {masks,evaluate} from "./quartic-reduced.mjs";
import {improve,primesTo,checkTransform} from "./quartic-invariant.mjs";
import {build} from "./equal-pair-search.mjs";
import {split,classes,conic,substitute,hit,pack,localSmall} from "./factor-descent.mjs";

function ck(x,m){if(!x)throw Error(m)}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function abs(x){return x<0n?-x:x}
function gn(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
function height(f){return f.reduce((s,x)=>{x=abs(x);return x>s?x:s},0n)}
function mod(a,m){return ((a%m)+m)%m}
function qe(f,a,b){return f[0]*a*a+f[1]*a*b+f[2]*b*b}
function additionalLocal(S,ds){
 for(const [m,p] of [[1024,2],[243,3],[125,5],[343,7],[121,11],[169,13],[289,17],[361,19],[529,23],[841,29],[961,31]])
  if(!localSmall(...S.f,...ds,m,p))return false;
 return true
}
function quadraticMasks(f,d,H){
 const W=Math.ceil((2*H+1)/32),out=[];
 for(const m of [64,9,25,7,11,13,17,19,23,29,31,37,41]){
  const M=BigInt(m),c=f.map(x=>Number(mod(x*d,M))),sq=new Uint8Array(m),r=new Uint8Array(m*m),words=new Uint32Array(m*W);
  for(let j=0;j<m;j++)sq[j*j%m]=1;
  let count=0;
  for(let b=0;b<m;b++)for(let a=0;a<m;a++){const v=sq[(c[0]*a*a+c[1]*a*b+c[2]*b*b)%m];r[b*m+a]=v;count+=v}
  for(let b=0;b<m;b++){
   const patt=new Uint32Array(m);
   for(let j=0;j<m;j++){let v=0;for(let k=0;k<32;k++)if(r[b*m+(j+k)%m])v|=1<<k;patt[j]=v>>>0}
   let j=mod(-H,m);for(let w=0;w<W;w++){words[b*W+w]=patt[j];j=(j+32)%m}
  }
  out.push({m,W,words,count})
 }
 return out.sort((a,b)=>a.count*b.m*b.m-b.count*a.m*a.m||a.m-b.m)
}
function fastContact(f,d,B){
 if(f[1]*f[1]-4n*f[0]*f[2]<0n&&f[0]*d<0n)return null;
 for(const H of [...new Set([Math.min(32,B),Math.min(128,B),B])]){
  const ts=quadraticMasks(f,d,H),W=ts[0].W;let best=null,bestH=H+1;
  for(let b=0;b<=H&&b<=bestH;b++){
   const off=ts.map(t=>(b%t.m)*W);
   for(let w=0;w<W;w++){
    let v=ts[0].words[off[0]+w]&ts[1].words[off[1]+w];for(let i=2;i<ts.length&&v;i++)v&=ts[i].words[off[i]+w];
    while(v){const bit=31-Math.clz32(v&-v),a=32*w+bit-H;v&=v-1;
     const h=Math.max(Math.abs(a),b);if(a>H||h>=bestH||gn(a,b)!==1)continue;
     const q=qe(f,BigInt(a),BigInt(b));if(q%d||q/d<0n)continue;const z=sqrtInt(q/d);if(z*z!==q/d)continue;
     best=[BigInt(a),BigInt(b),z];bestH=h
    }
   }
  }
  if(best)return best
 }
 return null
}
function allCharts(n,S,ds,B,ps,cache){
 const out=[];
 for(let side=0;side<2;side++){
  const f=S.f[side],g=S.f[1-side],d=ds[side],e=ds[1-side],key=f.join(",")+":"+d;
  if(!cache.has(key))cache.set(key,fastContact(f,d,B));
  const P=cache.get(key);if(!P)continue;
  for(let p=0;p<3;p++)if(P[p]){
   const U=conic(f,d,P,p),F=substitute(g,U).map(x=>x*e),R=improve(F,n,ps);
   checkTransform(F,R);
   out.push({ds:ds.map(String),side,contact:P.map(String),pivot:p,forms:U.map(a=>a.map(String)),quartic:F.map(String),reduction:{matrix:R.M.map(String),scale:String(R.scale),quartic:R.f.map(String)}})
  }
 }
 return out.sort((a,b)=>{const x=height(a.reduction.quartic.map(BigInt)),y=height(b.reduction.quartic.map(BigInt));return x<y?-1:x>y?1:a.side-b.side||a.pivot-b.pivot})
}
function canonical(f){
 const a=f.map(BigInt),b=a.map((x,i)=>i%2?-x:x);
 return [a,b,a.slice().reverse(),b.slice().reverse()].map(q=>q.join(",")).sort()[0]
}
function search(n,M,S,T,H,L=0){
 const f=T.reduction.quartic.map(BigInt),ts=masks(f,H),W=ts[0].W;let tested=0,roots=0;
 for(let a=0;a<=H;a++){
  const off=ts.map(t=>(a%t.m)*W);
  for(let w=0;w<W;w++){
   if(L&&a<=L&&32*w-H>=-L&&32*w+31-H<=L)continue;
   let v=ts[0].words[off[0]+w]&ts[1].words[off[1]+w];for(let i=2;i<ts.length&&v;i++)v&=ts[i].words[off[i]+w];
   while(v){const bit=31-Math.clz32(v&-v),b=32*w+bit-H;v&=v-1;
    if(b>H||L&&a<=L&&Math.abs(b)<=L||gn(a,b)!==1)continue;
    tested++;const A=BigInt(a),B=BigInt(b),y=evaluate(f,A,B);if(y<=0n)continue;const z=sqrtInt(y);if(z*z!==y)continue;
    roots++;const h=hit(n,M,S,T,A,B);if(h)return {tested,roots,hit:h}
   }
  }
 }
 return {tested,roots,hit:null}
}
function prepare(o,B,ps){
 const stats={baseModels:0,squareclassesEnumerated:0,stage37Admissible:0,strongerAdmissible:0,classesWithContacts:0,conicCharts:0},queue=[],cache=new Map();
 for(let m=0;m<o.models.length;m++){
  const M=o.models[m],S=split(M),C=classes(S);stats.baseModels++;stats.squareclassesEnumerated+=C.candidates;stats.stage37Admissible+=C.out.length;
  for(let k=0;k<C.out.length;k++){
   const ds=C.out[k];if(!additionalLocal(S,ds))continue;stats.strongerAdmissible++;
   const models=allCharts(o.n,S,ds,B,ps,cache);if(models.length)stats.classesWithContacts++;stats.conicCharts+=models.length;
   for(let j=0;j<models.length;j++){const T=models[j];queue.push({m,k,j,T,S,M,key:canonical(T.reduction.quartic),size:height(T.reduction.quartic.map(BigInt))})}
  }
 }
 queue.sort((a,b)=>a.size<b.size?-1:a.size>b.size?1:a.m-b.m||a.k-b.k||a.j-b.j);
 return {stats,queue}
}
function bounds(H,B){ck(Number.isInteger(H)&&H>=512&&H<=4096&&Number.isInteger(B)&&B>=128&&B<=1024,"bounds")}
function stages(H){return [...new Set([512,Math.min(1536,H),H])]}
function summary(rows,H,B){
 const ts=rows.flatMap(r=>r.trials),s={targets:rows.length,height:H,contactBound:B};
 for(const k of ["baseModels","squareclassesEnumerated","stage37Admissible","strongerAdmissible","classesWithContacts","conicCharts"])s[k]=rows.reduce((v,r)=>v+r.stats[k],0);
 return {...s,chartSearchPasses:ts.length,negativeCacheReuses:ts.filter(t=>t.cached).length,exactQuarticTests:ts.reduce((v,t)=>v+t.tested,0),rationalQuarticRoots:ts.reduce((v,t)=>v+t.roots,0),newRankTwo:rows.filter(r=>r.rank===2).length,rankOneOnly:rows.filter(r=>r.rank===1).length}
}
function targets(s37,ns){
 const old=s37.rows.filter(r=>r.rank<2);if(ns===null)return old;
 ck(Array.isArray(ns)&&ns.length===new Set(ns).size&&ns.every(n=>old.some(r=>r.n===n)),"target selection");
 return old.filter(r=>ns.includes(r.n))
}
function run(s36,s37,H=4096,B=512,ns=null){
 bounds(H,B);const prior=new Map(s36.rows.map(r=>[r.n,r])),ps=primesTo(10000),rows=[];
 for(const r of targets(s37,ns)){
  const o=prior.get(r.n),pre=certificate(r.n,r.points);ck(o&&r.rank===1&&pre.lower===1&&pre.upper===2&&same(o.points,r.points),"prior certificate");
  const {stats,queue}=prepare(o,B,ps),trials=[],points=r.points.slice();let rank=1,found=null,L=0,hitModel=null;
  for(const h of stages(H)){
   const negatives=new Set();
   for(const q of queue){
    const cached=negatives.has(q.key),t=cached?{tested:0,roots:0,hit:null}:search(r.n,q.M,q.S,q.T,h,L);
    if(!t.roots&&!t.hit)negatives.add(q.key);
    trials.push({m:q.m,k:q.k,j:q.j,height:h,lowerHeight:L,cached,tested:t.tested,roots:t.roots,hit:t.hit});
    if(t.hit){found=t.hit.witness.point;hitModel=q.T;points.push(found);const c=certificate(r.n,points);ck(c.lower===2&&c.upper===2,"rank jump");rank=2;break}
   }
   if(found)break;L=h
  }
  rows.push({n:r.n,previousRank:1,rank,points,stats,trials,hitModel})
 }
 return {summary:summary(rows,H,B),rows}
}
function verifyReport(s36,s37,result,ns=null){
 const {height:H,contactBound:B}=result.summary;bounds(H,B);const ps=primesTo(10000),prior=new Map(s36.rows.map(r=>[r.n,r])),old=targets(s37,ns);
 ck(same(old.map(r=>r.n),result.rows.map(r=>r.n)),"coverage");
 for(let i=0;i<old.length;i++){
  const o=old[i],r=result.rows[i],pre=certificate(o.n,o.points);ck(pre.lower===1&&pre.upper===2&&r.previousRank===1&&same(o.points,r.points.slice(0,o.points.length)),"prefix");
  const {stats,queue}=prepare(prior.get(o.n),B,ps);ck(same(stats,r.stats),"model accounting");
  let ti=0,L=0,found=null;
  for(const h of stages(H)){
   const negatives=new Set();
   for(const q of queue){
    const t=r.trials[ti++];ck(t&&t.m===q.m&&t.k===q.k&&t.j===q.j&&t.height===h&&t.lowerHeight===L&&t.cached===negatives.has(q.key)&&Number.isSafeInteger(t.tested)&&Number.isSafeInteger(t.roots)&&t.tested>=t.roots&&t.roots>=0,"trial accounting");
    if(t.cached)ck(!t.tested&&!t.roots&&!t.hit,"negative cache");
    if(!t.roots&&!t.hit)negatives.add(q.key);
    if(t.hit){const [a,b]=t.hit.parameters;ck(Number.isInteger(a)&&Number.isInteger(b)&&a>=0&&a<=h&&Math.abs(b)<=h&&(!L||Math.max(a,Math.abs(b))>L)&&gn(a,b)===1&&t.roots>=1&&same(r.hitModel,q.T),"hit bounds/model");const proof=hit(r.n,q.M,q.S,q.T,BigInt(a),BigInt(b));ck(proof&&same(proof,t.hit),"witness replay");found=proof.witness.point;break}
   }
   if(found)break;L=h
  }
  ck(ti===r.trials.length,"extra or truncated trials");if(found)ck(r.rank===2&&r.points.length===o.points.length+1&&same(r.points.at(-1),found),"rank-two witness");else ck(r.rank===1&&same(o.points,r.points)&&r.hitModel===null,"unwitnessed rank");
  const c=certificate(r.n,r.points);ck(c.lower===r.rank&&c.upper===2,"rank replay")
 }
 ck(same(summary(result.rows,H,B),result.summary),"summary");return true
}
function selftest(){
 const base=build(41,[1,2,2],128),R=improve(base.quartic.map(BigInt),41,primesTo(10000)),M={index:0,base,reduction:{matrix:R.M.map(String),scale:String(R.scale),quartic:R.f.map(String)}},S=split(M),C=classes(S);
 // Compare the modular contact filter to exhaustive search on small exact controls.
 for(const f of [[1n,0n,1n],[1n,2n,-3n],[-2n,0n,-1n]])for(const d of [1n,-1n,2n,3n,5n,7n]){
  let exists=false;for(let b=0;b<=12;b++)for(let a=-12;a<=12;a++){if(gn(a,b)!==1)continue;const q=qe(f,BigInt(a),BigInt(b));if(q%d||q/d<0n)continue;const z=sqrtInt(q/d);if(z*z===q/d)exists=true}
  const P=fastContact(f,d,12);ck(Boolean(P)===exists&&(!P||qe(f,P[0],P[1])===d*P[2]*P[2]),"contact oracle")
 }
 const cache=new Map();
 for(const ds of C.out)if(additionalLocal(S,ds))for(const T of allCharts(41,S,ds,128,primesTo(10000),cache)){
  const h=search(41,M,S,T,128);if(h.hit){ck(certificate(41,[h.hit.witness.point]).lower===1&&same(hit(41,M,S,T,...h.hit.parameters.map(BigInt)),h.hit),"control");return h.hit.witness.point}
 }
 throw Error("E41 all-chart control")
}
export {run,verifyReport,selftest,summary,fastContact,prepare,canonical,additionalLocal,quadraticMasks,search};
