import {sqrtInt} from "./triangle.mjs";
import {span} from "./covering-wide.mjs";
import {certificate} from "./bsd.mjs";
import {charts,lambda} from "./four-intermediate.mjs";

function abs(x){return x<0n?-x:x}

function gcdB(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}

function qeval(a,x,y){return a[0]*x*x+a[1]*x*y+a[2]*y*y}

function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}

function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}

function primitive(r){let g=r.reduce(gcdB,0n);if(!g)throw Error("zero equation");if(r.find(x=>x!==0n)<0n)g=-g;return r.map(x=>x/g)}

function model(n,cover,C,t){
 const lam=lambda(C,t),tau=[BigInt(t.a),BigInt(t.b),1n],mu=tau[C.j]*tau[C.k]*C.c;
 const L=cover.tangents[C.j].line.map(BigInt),lc=L[C.k+1],vis=C.T.map((x,r)=>L[0]*x+C.order.slice(0,2).reduce((s,a)=>s+L[a+1]*C.U[a][r],0n));
 if(!lam||!mu||!C.beta||!C.K)throw Error("degenerate chart");
 // monomials m²,ml,l²,z²,zw,w²,v².
 const q1=[...C.V.map(x=>-2n*lam*C.K*x),C.K,0n,1n,0n];
 const q2=[...C.Q.map(x=>-lam*C.K*x),0n,1n,0n,0n];
 const q3=[...vis.map((x,r)=>-mu*lam*(C.beta*x-lc*C.V[r])),-mu*lc,0n,0n,lam*C.beta];
 return {n,ds:cover.ds,twist:[t.a,t.b],k:C.k,i:C.i,order:C.order,contact:C.P,lambda:String(lam),mu:String(mu),beta:String(C.beta),tangentSquareScale:String(C.c),linear:C.linear.map(String),V:C.V.map(String),T:C.T.map(String),U:C.order.slice(0,2).map(a=>C.U[a].map(String)),tangents:cover.tangents.map(t=>t.line),equations:[q1,q2,q3].map(q=>primitive(q).map(String))};
}

function square(x){if(x<0n)return null;const t=sqrtInt(x);return t*t===x?t:null}

function recover(M,coords){
 let [m,l,z,w,v]=coords.map(BigInt);
 const lam=BigInt(M.lambda),beta=BigInt(M.beta),H=dot(M.linear.map(BigInt),[m,l]);
 if(!z||!H)throw Error("outside model open");
 const mon=[m*m,m*l,l*l,z*z,z*w,w*w,v*v];
 if(M.equations.some(q=>dot(q.map(BigInt),mon)!==0n))throw Error("not on three quadrics");
 const Cnum=z*z-lam*qeval(M.V.map(BigInt),m,l),den=lam*beta;
 const T=den*qeval(M.T.map(BigInt),m,l),U=[];
 for(let i=0;i<2;i++)U[M.order[i]]=den*qeval(M.U[i].map(BigInt),m,l);
 U[M.k]=Cnum;
 const X=[T,...U],N=BigInt(M.n),[a,b,c]=M.ds.map(BigInt);
 if(!T||a*U[0]*U[0]-b*U[1]*U[1]!==N*T*T||c*U[2]*U[2]-a*U[0]*U[0]!==N*T*T)throw Error("cover equations");
 const L=M.tangents.map(t=>dot(t.map(BigInt),X));
 if(L.some(x=>x===0n))throw Error("outside tangent open");
 const zN=square(BigInt(M.twist[0])*L[0]*L[2]),wN=square(BigInt(M.twist[1])*L[1]*L[2]);
 if(zN===null||wN===null)throw Error("full tangent-ratio check");
 return X;
}

function fromIntermediate(n,cover,C,t,h){
 const [m,l,z,w]=h.intermediateCoordinates.map(BigInt),M=model(n,cover,C,t),X=h.fourCover.coordinates.map(BigInt);
 const L=cover.tangents[C.j].line.map(BigInt),v=square(BigInt(M.mu)*dot(L,X));
 if(v===null)throw Error("third root missing");
 const coords=[m,l,z,w,v].map(String),Y=recover(M,coords),scale=BigInt(M.lambda)*BigInt(M.beta);
 if(Y.some((x,i)=>x!==scale*X[i]))throw Error("full-model projection mismatch");
 return {coords,projection:Y.map(String)};
}

function run(s29,s30){
 const prior=new Map(s29.rows.map(r=>[r.n,r])),rows=[];
 let modelCount=0,classes=0,verifiedHits=0;
 for(const r of s30.rows){
  const source=prior.get(r.n);if(!source||source.covers.length!==r.covers.length)throw Error("source mismatch");
  const checks=[];
  for(let i=0;i<r.covers.length;i++){
   const h=r.covers[i].hit;if(!h)continue;
   const c=source.covers[i],cs=charts(r.n,c),C=cs[h.chart],t=c.twists.find(t=>same([t.a,t.b],h.twist));
   if(!t||!C)throw Error("missing prior hit");
   const proof=fromIntermediate(r.n,c,C,t,h);
   const p=certificate(r.n,r.points);if(p.lower!==r.rank||p.upper!==2)throw Error("rank mismatch");
   checks.push({classIndex:i,model:model(r.n,c,C,t),...proof});verifiedHits++;
  }
  if(r.rank===2){if(checks.length)rows.push({n:r.n,rankLower:r.rank,checks,covers:[]});continue}
  const space=span(r.n,r.points),covers=[];
  for(const c of source.covers){
   if(space.has(c.ds.slice(0,2).join(",")))continue;
   const cs=charts(r.n,c);
   if(!cs.length)throw Error("no chart");
   const C=cs[0],models=c.twists.map(t=>model(r.n,c,C,t));
   if(models.length!==16)throw Error("unexpected model count");
   covers.push({ds:c.ds,models});classes++;modelCount+=models.length;
  }
  if(covers.length!==2-r.rank)throw Error("missing-class accounting "+r.n);
  rows.push({n:r.n,rankLower:r.rank,checks,covers});
 }
 const targets=s30.rows.filter(r=>r.rank<2).length;
 return {summary:{targets,missingClasses:classes,fullOpenModels:modelCount,quadricsPerModel:3,previousFullCoverWitnessesReplayed:verifiedHits,newRankTwoProofs:0},rows};
}

export {model,recover,run};
