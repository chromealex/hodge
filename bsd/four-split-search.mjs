import {gcd,sqrtInt} from "./triangle.mjs";
import {reconstruct,span} from "./covering-wide.mjs";
import {certificate} from "./bsd.mjs";
import {conv,masks,evaluate} from "./quartic-reduced.mjs";
import {charts} from "./four-intermediate.mjs";
import {model,recover} from "./four-full-open.mjs";
import {verifyWitness} from "./four-global.mjs";
import {improve,primesTo,checkTransform} from "./quartic-invariant.mjs";
import {splitModel,conic} from "./four-split.mjs";

function abs(x){return x<0n?-x:x}

function gg(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}

function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}

function sq(a){if(a<0n)return null;const t=sqrtInt(a);return t*t===a?t:null}

function qeval(f,a,b){return f[0]*a*a+f[1]*a*b+f[2]*b*b}

function pair(a,b){const g=gg(a,b);if(!g)throw Error("zero pair");a/=g;b/=g;return a<0n||(!a&&b<0n)?[-a,-b]:[a,b]}

function rationalSquare(a,b){
 if(!a||!b||a*b<0n)return null;
 const g=gg(a,b);a=abs(a/g);b=abs(b/g);
 const u=sq(a),v=sq(b);return u===null||v===null?null:[u,v]
}

function inverse(C,d,sign,u,v,z){
 if((v-BigInt(sign)*u)**2n+u*u!==d*z*z)throw Error("point not on norm conic");
 const X=v-BigInt(sign)*u,cos=C.a*X+C.b*u,sin=C.a*u-C.b*X;
 const [r,s]=d*z===cos?[1n,0n]:pair(sin,d*z-cos);
 const Z=qeval(C.Z,r,s);
 if(qeval(C.U,r,s)*z!==u*Z||qeval(C.V,r,s)*z!==v*Z)throw Error("norm conic inverse");
 return [r,s,Z];
}

function project(n,cover,C,M,coords){
 const [r,s,t,w]=coords.map(BigInt),d=BigInt(M.d),e=BigInt(M.e),gamma=BigInt(M.gamma),h=BigInt(M.h),j=BigInt(M.j),N=BigInt(n);
 const A=conic(d,1),B=conic(e,-1),U=qeval(A.U,r,s),V=qeval(A.V,r,s),X=qeval(A.Z,r,s),Y=gamma*qeval(B.Z,t,w);
 if((!r&&!s)||(!t&&!w)||U!==gamma*qeval(B.U,t,w)||V!==gamma*qeval(B.V,t,w))throw Error("quadric equations");
 const D=model(n,cover,C,{a:M.twist[0],b:M.twist[1]});
 const den=h*j*N,coordsD=[X*(den/h),Y*(den/j),U*(den/N),V*den];
 const [m,l,z,v]=coordsD,L=BigInt(D.linear[0])*m+BigInt(D.linear[1])*l;
 if(!z||!L)return null;
 const a=D.equations[2].map(BigInt),mon=[m*m,m*l,l*l,z*z,z*v,v*v],rad=-a[6]*mon.reduce((sum,x,i)=>sum+x*a[i],0n),root=sq(rad);
 if(root===null)throw Error("third square condition failed");
 const full=[...coordsD.map(x=>a[6]*x),root].map(String);
 // Discard exceptional points of the chosen open chart; do not claim a negative result.
 const denom=BigInt(D.lambda)*BigInt(D.beta),T=denom*qeval(D.T.map(BigInt),BigInt(full[0]),BigInt(full[1]));
 if(!T)return null;
 const U0=[];
 for(let i=0;i<2;i++)U0[D.order[i]]=denom*qeval(D.U[i].map(BigInt),BigInt(full[0]),BigInt(full[1]));
 U0[D.k]=BigInt(full[2])**2n-BigInt(D.lambda)*qeval(D.V.map(BigInt),BigInt(full[0]),BigInt(full[1]));
 const X0=[T,...U0];if(D.tangents.some(t=>t.reduce((s,x,i)=>s+BigInt(x)*X0[i],0n)===0n))return null;
 const X1=recover(D,full),point=reconstruct(n,cover.ds,C.order,C.P,m,l);
 if(!point)return null;
 const Ls=cover.tangents.map(t=>t.line.reduce((s,x,i)=>s+BigInt(x)*X1[i],0n));
 const zn=sq(BigInt(M.twist[0])*Ls[0]*Ls[2]),wn=sq(BigInt(M.twist[1])*Ls[1]*Ls[2]);
 if(zn===null||wn===null)throw Error("full lift");
 const fourCover={coordinates:X1.map(String),zNumerator:String(zn),wNumerator:String(wn)};
 verifyWitness(n,cover,{a:M.twist[0],b:M.twist[1]},fourCover);
 return {point,twist:M.twist,quadricCoordinates:coords.map(String),intermediateCoordinates:full,fourCover};
}

function quarticFor(A,otherD,otherSign){
 const V=A.V.map((v,i)=>v-BigInt(otherSign)*A.U[i]),F=conv(V,V),G=conv(A.U,A.U);
 return F.map((x,i)=>otherD*(x+G[i]))
}

function searchGroup(n,cover,C,ms,side,H,ps){
 const d=BigInt(ms[0].d),e=BigInt(ms[0].e),A=conic(d,1),B=conic(e,-1);
 const first=side===0?A:B,other=side===0?B:A,otherD=side===0?e:d,otherSign=side===0?-1:1;
 const F=quarticFor(first,otherD,otherSign),R=improve(F,n,ps);
 checkTransform(F,R);
 const ts=masks(R.f,H),W=ts[0].W;let tested=0,normRoots=0,quadricHits=0;
 const trial={side,d:String(d),e:String(e),matrix:R.M.map(String),scale:String(R.scale),quartic:R.f.map(String)};
 const result=()=>({...trial,tested,normRoots,quadricHits});
 for(let a=0;a<=H;a++){
  const off=ts.map(t=>(a%t.m)*W);
  for(let w=0;w<W;w++){
   let v=ts[0].words[off[0]+w]&ts[1].words[off[1]+w];
   for(let i=2;i<ts.length&&v;i++)v&=ts[i].words[off[i]+w];
   while(v){
    const bit=31-Math.clz32(v&-v),b=32*w+bit-H;v&=v-1;
    if(b>H||(!a&&Math.abs(b)!==1)||gcd(a,Math.abs(b))!==1)continue;
    tested++;
    const aa=BigInt(a),bb=BigInt(b),y=evaluate(R.f,aa,bb),root=sq(y);
    if(root===null||!root)continue;
    const r=R.M[0]*aa+R.M[1]*bb,s=R.M[2]*aa+R.M[3]*bb;
    if(F.reduce((v,x,i)=>v+x*r**BigInt(4-i)*s**BigInt(i),0n)!==R.scale**2n*y)throw Error("quartic mapping");
    if(R.scale*root%otherD)throw Error("squarefree norm root not integral");
    const z=R.scale*root/otherD,u=qeval(first.U,r,s),v0=qeval(first.V,r,s);
    normRoots++;
    for(const sig of [1n,-1n]){
     const y0=sig*z,[t,w0,Z]=inverse(other,otherD,otherSign,u,v0,y0);
     for(const M of ms){
      const gamma=BigInt(M.gamma),ratio=side===0?rationalSquare(y0,gamma*Z):rationalSquare(gamma*y0,Z);
      if(!ratio)continue;
      const [x0,x1]=ratio,coords=side===0?[x1*r,x1*s,x0*t,x0*w0]:[x0*t,x0*w0,x1*r,x1*s];
      quadricHits++;
      const h=project(n,cover,C,M,coords);
      if(h)return {trial:result(),hit:{...h,side,parameters:[a,b],projectedParameters:[String(r),String(s)],modelKey:[M.d,M.e,M.gamma]}}
     }
    }
   }
  }
 }
 return {trial:result(),hit:null}
}

function grouped(ms){
 const map=new Map();
 for(const M of ms){const k=M.d+","+M.e;if(!map.has(k))map.set(k,[]);map.get(k).push(M)}
 return [...map.values()]
}

function searchClass(n,cover,ms,H,ps){
 const C=charts(n,cover).find(c=>c.k===1&&c.i===0);
 if(!C)throw Error("missing chart");
 const trials=[];
 for(const group of grouped(ms))for(const side of [0,1]){
  const h=searchGroup(n,cover,C,group,side,H,ps);
  trials.push(h.trial);
  if(h.hit)return {trials,hit:h.hit}
 }
 return {trials,hit:null}
}

function run(s29,s32,s33,H=3072){
 if(!Number.isInteger(H)||H<1||H>4096)throw Error("search bound");
 const ps=primesTo(10000),prior=new Map(s29.rows.map(r=>[r.n,r])),old=s32.rows.filter(r=>r.rank<2),selected=new Map(s33.rows.map(r=>[r.n,r]));
 const rows=[];let searched=0,tested=0,normRoots=0,quadricHits=0,additional=0;
 for(const r of old){
  const n=r.n,points=r.points.slice();let rank=r.rank,report=null;
  const target=selected.get(n);
  if(target){
   const cov=prior.get(n).covers.find(c=>same(c.ds,target.ds));
   if(!cov||span(n,points).has(cov.ds.slice(0,2).join(",")))throw Error("invalid target class");
   report=searchClass(n,cov,target.models,H,ps);
   searched++;tested+=report.trials.reduce((s,t)=>s+t.tested,0);normRoots+=report.trials.reduce((s,t)=>s+t.normRoots,0);quadricHits+=report.trials.reduce((s,t)=>s+t.quadricHits,0);
   if(report.hit){const c=certificate(n,[...points,report.hit.point]);if(c.lower!==rank+1||c.upper!==2)throw Error("rank jump");points.push(report.hit.point);rank++;additional++}
  }
  rows.push({n,previousRank:r.rank,rank,points,report})
 }
 return {summary:{targets:rows.length,height:H,splitClassesSearched:searched,searchedNormQuartics:rows.reduce((s,r)=>s+(r.report?.trials.length||0),0),exactNormQuarticTests:tested,rationalNormRoots:normRoots,quadricHits,additionalPoints:additional,newRankTwo:rows.filter(r=>r.rank===2).length,rankOneOnly:rows.filter(r=>r.rank===1).length,noPointYet:rows.filter(r=>r.rank===0).length},rows}
}

function verifyReport(s29,s32,s33,result){
 const old=s32.rows.filter(r=>r.rank<2),prior=new Map(s29.rows.map(r=>[r.n,r])),selected=new Map(s33.rows.map(r=>[r.n,r]));
 if(!same(old.map(r=>r.n),result.rows.map(r=>r.n)))throw Error("coverage");
 let hits=0,r2=0,r1=0,r0=0;
 for(let i=0;i<old.length;i++){
  const r=result.rows[i],o=old[i],c=certificate(r.n,r.points),t=selected.get(r.n);
  if(r.previousRank!==o.rank||c.lower!==r.rank||c.upper!==2||!same(r.points.slice(0,o.points.length),o.points)||Boolean(r.report)!==Boolean(t))throw Error("prior rank");
  const h=r.report?.hit;
  if(h){
   const M=t.models.find(M=>same(M.twist,h.twist)&&same([M.d,M.e,M.gamma],h.modelKey)),cover=prior.get(r.n).covers.find(x=>same(x.ds,t.ds)),C=charts(r.n,cover).find(c=>c.k===1&&c.i===0);
   if(!M)throw Error("missing model");
   const q=project(r.n,cover,C,M,h.quadricCoordinates);
   if(!q||["point","twist","quadricCoordinates","intermediateCoordinates","fourCover"].some(k=>!same(q[k],h[k]))||!same(q.point,r.points.at(-1))||r.rank!==o.rank+1)throw Error("invalid full quadric witness");
   hits++
  }else if(r.rank!==o.rank)throw Error("uncertified rank jump");
  if(r.rank===2)r2++;else if(r.rank===1)r1++;else if(r.rank===0)r0++;else throw Error("rank");
 }
 if(hits!==result.summary.additionalPoints||r2!==result.summary.newRankTwo||r1!==result.summary.rankOneOnly||r0!==result.summary.noPointYet)throw Error("summary");
 return true
}

function selftest(s10){
 const old=s10.rows.find(r=>r.n===41).covers.find(c=>same(c.ds,[1,41,41])),cover={ds:old.ds,tangents:old.tangents,twists:old.lifts.map(({a,b})=>({a,b}))};
 const C=charts(41,cover).find(c=>c.k===1&&c.i===0);
 if(!C)throw Error("split control");
 const ms=cover.twists.map(t=>splitModel(41,cover,C,t)),out=searchClass(41,cover,ms,128,primesTo(10000));
 if(!out.hit||certificate(41,[out.hit.point]).lower!==1)throw Error("E41 control");
 return {models:ms.length,point:out.hit.point,twist:out.hit.twist,coordinates:out.hit.quadricCoordinates}
}

export {run,verifyReport,selftest};
