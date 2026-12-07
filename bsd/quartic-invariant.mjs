import {gcd,sqrtInt} from "./triangle.mjs";
import {span,reconstruct} from "./covering-wide.mjs";
import {certificate} from "./bsd.mjs";
import {minimize,transform,compose,quartic,search as searchDirect} from "./quartic-reduced.mjs";
import {charts,search as searchProjected,norm,roots,findLift} from "./four-intermediate.mjs";

function abs(x){return x<0n?-x:x}

function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}

function mod(x,m){return (x%m+m)%m}

function size(f){return f.map(abs).reduce((a,b)=>a>b?a:b)}

function invariants(f){const [a,b,c,d,e]=f,I=12n*a*e-3n*b*d+c*c,J=72n*a*c*e+9n*b*c*d-27n*a*d*d-27n*b*b*e-2n*c*c*c;return {I,J,D:4n*I**3n-J*J}}

function primesTo(N){const a=new Uint8Array(N+1),r=[];for(let p=2;p<=N;p++)if(!a[p]){r.push(p);if(p*p<=N)for(let k=p*p;k<=N;k+=p)a[k]=1}return r}

function identity(){return [1n,0n,0n,1n]}

function checkTransform(f,R){
 const d=R.M[0]*R.M[3]-R.M[1]*R.M[2],s=R.scale;
 if(!d||s<=0n||transform(f,R.M).some((x,i)=>x!==s*s*R.f[i]))throw Error("inexact transformation");
 const a=invariants(f),b=invariants(R.f);
 if(!a.D||b.I*s**4n!==a.I*d**4n||b.J*s**6n!==a.J*d**6n||b.D*s**12n!==a.D*d**12n)throw Error("invariant covariance");
 return true
}

function squareContentAt(f,p){
 const p2=p*p;let s=1n,g=f;
 while(g.every(x=>x%p2===0n)){g=g.map(x=>x/p2);s*=p}
 return {f:g,scale:s}
}

function validCharts(f,p){
 const P=BigInt(p),p2=P*P,A=f.map(x=>Number(mod(x,p2))),m=p*p,df=A.slice(0,4).map((x,i)=>((4-i)*x)%p),out=[];
 const evalMod=(v,x,m)=>{let r=0;for(const z of v)r=(r*x+z)%m;return r};
 for(let r=0;r<p;r++){
  if(evalMod(A,r,m)||evalMod(df,r,p))continue;
  const s=BigInt(r>p/2?r-p:r);
  out.push([P,s,0n,1n])
 }
 if(A[0]===0&&A[1]%p===0)out.push([1n,0n,0n,P]);
 return out
}

function reducePrime(f,p,depth=2){
 const P=BigInt(p),p2=P*P,z=squareContentAt(f,P);
 if(z.scale>1n)return {f:z.f,M:identity(),scale:z.scale,neutral:0};
 if(!depth)return null;
 let best=null;
 for(const M of validCharts(f,p)){
  const g=transform(f,M);
  if(g.some(x=>x%p2))continue;
  const R=reducePrime(g.map(x=>x/p2),p,depth-1);
  if(!R)continue;
  const candidate={f:R.f,M:compose(M,R.M),scale:P*R.scale,neutral:1+R.neutral};
  if(abs(invariants(candidate.f).D)>=abs(invariants(f).D))throw Error("nondecreasing discriminant");
  if(!best||abs(invariants(candidate.f).D)<abs(invariants(best.f).D)||(abs(invariants(candidate.f).D)===abs(invariants(best.f).D)&&size(candidate.f)<size(best.f)))best=candidate
 }
 return best
}

function nearest(a,b){if(b<0n){a=-a;b=-b}return a>=0n?(2n*a+b)/(2n*b):-nearest(-a,b)}

function shearReduce(f){
 let g=f,M=identity(),steps=0;
 for(;steps<12;steps++){
  let best=null,s=size(g);
  const shifts=[-3n,-2n,-1n,1n,2n,3n];
  const a=g[0]?nearest(-g[1],4n*g[0]):0n,b=g[4]?nearest(-g[3],4n*g[4]):0n;
  const candidates=[...new Set([...shifts,a-1n,a,a+1n])].filter(Boolean).map(k=>[1n,k,0n,1n]).concat([...new Set([...shifts,b-1n,b,b+1n])].filter(Boolean).map(k=>[1n,0n,k,1n]));
  for(const A of candidates){const q=transform(g,A),h=size(q);if(h<s){s=h;best={A,q}}}
  if(!best)break;
  g=best.q;M=compose(M,best.A)
 }
 return {f:g,M,steps}
}

function improve(f0,n,ps){
 const initial=minimize(f0,n),initialD=abs(invariants(initial.f).D);
 let f=initial.f,M=initial.M,scale=initial.scale,neutral=0,steps=0,primeReductions=[];
 if(!initialD)throw Error("singular quartic");
 const {I,J}=invariants(f);
 for(const p of ps){
  const P=BigInt(p);
  if(I%P**4n||J%P**6n)continue;
  let count=0;
  for(let k=0;k<12;k++){
   const R=reducePrime(f,p,2);if(!R)break;
   checkTransform(f,R);
   f=R.f;M=compose(M,R.M);scale*=R.scale;neutral+=R.neutral;count++;steps++;
  }
  if(count)primeReductions.push([p,count])
 }
 const sh=shearReduce(f);f=sh.f;M=compose(M,sh.M);
 const R={f,M,scale,neutral,steps,shears:sh.steps,primeReductions,initialDiscriminant:initialD,finalDiscriminant:abs(invariants(f).D)};
 if(R.finalDiscriminant>initialD)throw Error("invariant regression");
 checkTransform(f0,R);
 return R
}

function pack(R){return {matrix:R.M.map(String),scale:String(R.scale),quartic:R.f.map(String),initialDiscriminant:String(R.initialDiscriminant),finalDiscriminant:String(R.finalDiscriminant),primeReductions:R.primeReductions,neutral:R.neutral,steps:R.steps,shears:R.shears}}

function modelList(n,cover,ps){
 const models=[];
 for(let k=0;k<3;k++){
  const order=[(k+1)%3,(k+2)%3,k],P=[cover.tangents[k].base[1],cover.tangents[k].base[2],cover.tangents[k].base[0]],f=quartic(n,cover.ds,order,P);
  const R=improve(f,n,ps);
  models.push({kind:"direct",k,order,P,R})
 }
 for(const C of charts(n,cover)){
  const R=improve(C.F,n,ps);
  models.push({kind:"projected",k:C.k,i:C.i,C:{...C,R},R})
 }
 return models.sort((a,b)=>size(a.R.f)<size(b.R.f)?-1:size(a.R.f)>size(b.R.f)?1:a.kind.localeCompare(b.kind,"en")||a.k-b.k||(a.i??-1)-(b.i??-1))
}

function run(s29,s30,s31,H=1536){
 if(!Number.isInteger(H)||H<1||H>4096)throw Error("height range");
 const ps=primesTo(10000),prior=new Map(s29.rows.map(r=>[r.n,r])),old=s30.rows.filter(r=>r.rank<2),current=new Map(s31.rows.filter(r=>r.rankLower<2).map(r=>[r.n,r]));
 if(old.length!==s31.summary.targets||current.size!==old.length)throw Error("target mismatch");
 const rows=[];
 let classes=0,prepared=0,improved=0,neutral=0,steps=0,attempts=0,tested=0,projectedRoots=0,directHits=0,projectedHits=0;
 for(const r of old){
  const n=r.n,points=r.points.slice(),reports=[];
  let rank=r.rank,space=span(n,points);
  const cov=prior.get(n),target=current.get(n);
  if(!cov||!target||target.rankLower!==rank)throw Error("cover missing "+n);
  for(const b of target.covers){
   const c=cov.covers.find(x=>same(x.ds,b.ds));if(!c||space.has(c.ds.slice(0,2).join(",")))throw Error("dependent cover");
   classes++;const ms=modelList(n,c,ps);
   prepared+=ms.length;improved+=ms.filter(x=>x.R.finalDiscriminant<x.R.initialDiscriminant).length;neutral+=ms.reduce((a,x)=>a+x.R.neutral,0);steps+=ms.reduce((a,x)=>a+x.R.steps,0);
   let hit=null;const trials=[];
   for(let j=0;j<ms.length;j++){
    const m=ms[j];
    const h=m.kind==="direct"?searchDirect(n,c.ds,m.order,m.P,m.R,H):searchProjected(n,c,m.C,H);
    attempts++;tested+=h.tested;projectedRoots+=h.pencilRoots??0;
    trials.push({kind:m.kind,k:m.k,i:m.i??null,tested:h.tested,pencilRoots:h.pencilRoots??0});
    if(!h.point)continue;
    const z=certificate(n,[...points,h.point]);if(z.lower!==rank+1||z.upper!==2)throw Error("rank jump "+n);
    hit={kind:m.kind,k:m.k,i:m.i??null,model:pack(m.R),...h};
    if(m.kind==="direct"){hit.ds=c.ds;hit.order=m.order;hit.contact=m.P;directHits++}else projectedHits++;
    points.push(h.point);rank++;space=span(n,points);break
   }
   reports.push({ds:b.ds,trials,hit})
  }
  const cert=certificate(n,points);if(cert.lower!==rank||cert.upper!==2)throw Error("rank certificate "+n);
  rows.push({n,previousRank:r.rank,rank,points,covers:reports})
 }
 return {summary:{targets:rows.length,height:H,missingClasses:classes,modelsPrepared:prepared,modelsWithLowerDiscriminant:improved,neutralChartSteps:neutral,primeReductionSteps:steps,searchedModels:attempts,exactQuarticTests:tested,rationalPencilRoots:projectedRoots,directHits,projectedHits,newRankTwo:rows.filter(r=>r.rank===2).length,additionalPoints:rows.reduce((a,r)=>a+r.rank-r.previousRank,0),rankOneOnly:rows.filter(r=>r.rank===1).length,noPointYet:rows.filter(r=>r.rank===0).length},rows}
}

function verifyReport(s29,s30,s31,report){
 const old=s30.rows.filter(r=>r.rank<2),cov=new Map(s29.rows.map(r=>[r.n,r])),target=new Map(s31.rows.filter(r=>r.rankLower<2).map(r=>[r.n,r]));
 if(!same(old.map(r=>r.n),report.rows.map(r=>r.n)))throw Error("coverage mismatch");
 let hits=0,r2=0,r1=0,r0=0;
 for(let j=0;j<old.length;j++){
  const r=report.rows[j],o=old[j];
  if(r.previousRank!==o.rank||!same(r.points.slice(0,o.points.length),o.points)||r.covers.length!==target.get(r.n).covers.length)throw Error("prior witness prefix");
  let index=o.points.length;
  for(const c0 of r.covers){
   const c=cov.get(r.n).covers.find(x=>same(x.ds,c0.ds));
   if(!c)throw Error("source class");
   const h=c0.hit;if(!h)continue;
   const R={M:h.model.matrix.map(BigInt),scale:BigInt(h.model.scale),f:h.model.quartic.map(BigInt)};
   const [a,b]=h.parameters.map(BigInt);
   if(a<0n||a>BigInt(report.summary.height)||abs(b)>BigInt(report.summary.height)||gcd(a,abs(b))!==1n)throw Error("search bounds");
   let point;
   if(h.kind==="direct"){
    const f=quartic(r.n,c.ds,h.order,h.contact);checkTransform(f,R);
    const v=evaluateLocal(R.f,a,b);if(v<=0n||sqrtInt(v)**2n!==v)throw Error("nonsquare");
    const m=R.M[0]*a+R.M[1]*b,l=R.M[2]*a+R.M[3]*b;
    if(!same([String(m),String(l)],h.originalParameters))throw Error("parameter mismatch");
    point=reconstruct(r.n,c.ds,h.order,h.contact,m,l)
   }else if(h.kind==="projected"){
    const C=charts(r.n,c).find(x=>x.k===h.k&&x.i===h.i);if(!C)throw Error("chart");
    checkTransform(C.F,R);
    const y=evaluateLocal(R.f,a,b);if(y<0n||sqrtInt(y)**2n!==y)throw Error("nonsquare discriminant");
    const [z,w]=norm(R.M[0]*a+R.M[1]*b,R.M[2]*a+R.M[3]*b),[m,l]=h.conicParameters.map(BigInt);
    if(!same([String(z),String(w)],h.projectedParameters)||!roots(C,z,w).some(x=>same(x.map(String),h.conicParameters)))throw Error("pencil root");
    const got=findLift(r.n,c,C,z,w,m,l);
    if(!got||["point","twist","conicParameters","intermediateCoordinates","fourCover"].some(k=>!same(got[k],h[k])))throw Error("full witness mismatch");
    point=got.point
   }else throw Error("unknown search type");
   if(!same(point,h.point)||!same(point,r.points[index++]))throw Error("point mismatch");
   if(abs(invariants(R.f).D)!==BigInt(h.model.finalDiscriminant)||BigInt(h.model.finalDiscriminant)>BigInt(h.model.initialDiscriminant))throw Error("invariant certificate mismatch");
   hits++
  }
  const cert=certificate(r.n,r.points);
  if(index!==r.points.length||cert.lower!==r.rank||cert.upper!==2||r.rank-r.previousRank!==r.points.length-o.points.length)throw Error("rank replay");
  if(r.rank===2)r2++;else if(r.rank===1)r1++;else if(r.rank===0)r0++;else throw Error("rank outside bound")
 }
 if(hits!==report.summary.additionalPoints||r2!==report.summary.newRankTwo||r1!==report.summary.rankOneOnly||r0!==report.summary.noPointYet)throw Error("summary mismatch");
 return true
}

function evaluateLocal(f,a,b){return f.reduce((s,x,i)=>s+x*a**BigInt(4-i)*b**BigInt(i),0n)}

function selftest(){
 const p=101n,g=[1n,2n,3n,4n,5n],f=g.map((x,i)=>x*p**BigInt(i)),r=reducePrime(f,101,2);
 if(!r||!checkTransform(f,r)||abs(invariants(r.f).D)>=abs(invariants(f).D))throw Error("prime reduction oracle");
 const q=improve(f,41,primesTo(200));if(!checkTransform(f,q)||abs(invariants(q.f).D)>abs(invariants(g).D))throw Error("wide reduction oracle");
 const M=[2n,1n,3n,2n],R={M,scale:1n,f:transform(g,M)};
 checkTransform(g,R);return true
}

export {run,verifyReport,selftest,improve,primesTo,checkTransform};
