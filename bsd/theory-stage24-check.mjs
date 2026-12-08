import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
function run(){
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const weights=[[17,0],[13,4],[9,8]];
 function compute(outPrec){
 const n=3,M=outPrec*25,mod=(a,m=M)=>((a%m)+m)%m;
 const ipow=(a,e,m=M)=>{let r=1;for(a=mod(a,m);e;e=Math.floor(e/2),a=mod(a*a,m))if(e%2)r=mod(r*a,m);return r};
 const invNum=(a,m=M)=>{let r=m,s=mod(a,m),x=0,y=1;while(s){let q=Math.floor(r/s);[r,s]=[s,r-q*s];[x,y]=[y,x-q*y]}assert(r===1,"nonunit scalar");return mod(x,m)};
 const R=a=>[mod(a),0,0,0,0,0,0,0],Z=R(0),O=R(1), X=[0,1,0,0,0,0,0,0],Y=[0,0,0,0,1,0,0,0];
 const add=(a,b)=>a.map((v,i)=>mod(v+b[i])),neg=a=>a.map(v=>mod(-v)),sub=(a,b)=>add(a,neg(b)),scale=(a,c)=>a.map(v=>mod(v*mod(c))),eq=(a,b)=>a.every((v,i)=>v===b[i]);
 const A=2*n*n,B=mod(n**4*invNum(3));
 // O=Z/5^s[x,y]/(x^4-2n²x²-n⁴/3, y²-x³+n²x).
 function mul(a,b){
  const c=[Array(10).fill(0),Array(10).fill(0)];
  for(let j=0;j<8;j++)if(a[j])for(let k=0;k<8;k++)if(b[k]){
   const u=(j>>2)+(k>>2),v=(j&3)+(k&3),t=mod(a[j]*b[k]);
   if(u===2){c[0][v+3]+=t;c[0][v+1]-=n*n*t}else c[u][v]+=t;
  }
  for(const d of c){for(let j=9;j>=4;j--){const t=mod(d[j]);d[j-2]+=A*t;d[j-4]+=B*t}for(let j=0;j<4;j++)d[j]=mod(d[j])}
  return c[0].slice(0,4).concat(c[1].slice(0,4))
 }
 function pow(a,e){let r=O;for(;e;e=Math.floor(e/2),a=mul(a,a))if(e%2)r=mul(r,a);return r}
 const eq5=(a,b)=>a.every((v,i)=>mod(v-b[i],5)===0);
 // If y has full Frobenius degree 8 and x has degree 4, ring is field:
 // check x^5^4=x, x^5^2 != x; y^5^4 !=y, y^5^8=y.
 assert(eq5(pow(X,625),X)&&!eq5(pow(X,25),X),"quartic irreducibility");
 assert(eq5(pow(Y,390625),Y)&&!eq5(pow(Y,625),Y),"quadratic extension irreducibility");
 function inv(a){
  assert(!eq5(a,Z),"nonunit in local ring");
  let b=pow(a,390623);
  for(let k=1;k<M;k*=k===1?5:5){b=mul(b,sub(R(2),mul(a,b)));if(eq(mul(a,b),O))return b}
  throw Error("inverse precision")
 }
 const div=(a,b)=>mul(a,inv(b));
 let i=2;for(let q=5;q<M;q*=5){let t=0;while(t<5&&mod((i+t*q)**2+1,q*5)!==0)t++;assert(t<5,"root");i+=t*q}
 assert(mod(i*i+1)===0,"i lift");
 const cm=P=>P&&[neg(P[0]),scale(P[1],i)],minus=P=>P&&[P[0],neg(P[1])];
 const eqp=(P,Q)=>!P||!Q?P===Q:eq(P[0],Q[0])&&eq(P[1],Q[1]);
 const valid=P=>!P||eq(mul(P[1],P[1]),sub(mul(pow(P[0],2),P[0]),scale(P[0],n*n)));
 function sum(P,Q){
  if(!P)return {P:Q,s:null};if(!Q)return {P,s:null};
  if(eq(P[0],Q[0])&&eq(P[1],neg(Q[1])))return {P:null,s:null};
  const s=eqp(P,Q)?div(sub(scale(pow(P[0],2),3),R(n*n)),scale(P[1],2)):div(sub(Q[1],P[1]),sub(Q[0],P[0]));
  const x=sub(sub(pow(s,2),P[0]),Q[0]),y=sub(mul(s,sub(P[0],x)),P[1]);return {P:[x,y],s}
 }
 const plus=(P,Q)=>sum(P,Q).P;
 function scalar(P,k){let r=null;if(k<0)return scalar(minus(P),-k);for(;k;k=Math.floor(k/2),P=plus(P,P))if(k%2)r=plus(r,P);return r}
 const P3=[X,Y];assert(valid(P3)&&scalar(P3,3)===null,"3 torsion");assert(!eqp(cm(P3),P3)&&!eqp(cm(P3),minus(P3)),"independent CM basis");
 const sqrt3=scale(sub(scale(pow(X,2),invNum(n*n)),O),mod(3*invNum(2)));
 assert(eq(pow(sqrt3,2),R(3)),"sqrt3");
 const P2=[R(n*i),scale(sqrt3,n*(1-i))];assert(valid(P2)&&eqp(scalar(P2,2),[Z,Z])&&scalar(P2,4)===null,"4 torsion");
 const Q=plus(P2,P3);assert(valid(Q)&&scalar(Q,12)===null&&scalar(Q,6)!==null&&scalar(Q,4)!==null,"primitive conductor point");
 function f1(P,N){
  let r=P,c=Z;
  for(const bit of (N-1).toString(2).slice(1)){
   let d=sum(r,r);assert(d.P&&d.s,"F1 doubling");r=d.P;c=add(scale(c,2),d.s);
   if(bit==="1"){d=sum(r,P);assert(d.P&&d.s,"F1 add");r=d.P;c=add(c,d.s)}
  }
  assert(eqp(r,minus(P)),"F1 terminal");
  return scale(c,-invNum(N))
 }
 const fact=[1];for(let j=1;j<=17;j++)fact.push(fact[j-1]*j);
 const C=(a,b)=>b<0||b>a?0:Math.round(fact[a]/fact[b]/fact[a-b]);
 function deriv(P,N){
  const d=[P[0],scale(P[1],2)];for(let r=0;r<=15;r++){let t=Z;for(let j=0;j<=r;j++)t=add(t,scale(mul(d[j],d[r-j]),6*C(r,j)));d.push(r===0?sub(t,R(2*n*n)):t)}
  const f=f1(P,N),h=(a,b)=>{
   if(a===0&&b===1)return f;
   let t=scale(neg(d[a+b-2]),5**Math.floor(b/4));
   if(a===0&&b===4)t=add(t,R(2*n*n));
   if(a===0&&b===8)t=add(t,R(240*n**4)); // 48 n^4/5 *25
   return t
  };
  const U=Array.from({length:18},()=>Array.from({length:10},()=>Z));U[0][0]=O;
  for(let a=0;a<=16;a++)for(let b=1;b<=9&&a+b<=17;b++){
   let t=Z;
   for(let j=0;j<=a;j++)for(let v=0;v<b;v++){
    const c=5**(Math.floor(b/4)-Math.floor((v+1)/4)-Math.floor((b-v-1)/4));
    t=add(t,scale(mul(h(j,v+1),U[a-j][b-1-v]),C(a,j)*C(b-1,v)*c))
   }
   U[a][b]=t
  }
  return weights.map(([k,l])=>{
   const b=l+1,h5=5**(Math.floor(b/4)+(b===5?1:0)),d=b===5?1:b;
   const val=U[k-1][b];assert(val.every(v=>v%h5===0),"EK integral");
   return val.map(v=>mod(v/h5*invNum(d,outPrec),outPrec))
  })
 }
 const radd=(a,b)=>a.map((v,i)=>mod(v+b[i],outPrec)),rscale=(a,k)=>a.map(v=>mod(v*k,outPrec)),req=(a,b)=>a.every((v,i)=>v===b[i]);
 const vec0=()=>weights.map(()=>R(0));
 const join=(a,b,k=1)=>a.map((v,j)=>radd(v,rscale(b[j],k)));
 const K2=deriv(P2,4);let full=K2,weighted=vec0(),direct=vec0(),orbitRows=[];
 for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a||b){
  const T=plus(scalar(P3,a),scalar(cm(P3),b)),P=plus(P2,T);
  assert(valid(P)&&scalar(P,12)===null&&scalar(P,6)!==null&&scalar(P,4)!==null,"CRT point");
  const sign=mod(a*a+b*b,3)===1?1:-1,K=deriv(P,12);
  full=join(full,K);weighted=join(weighted,K,sign);orbitRows.push({a,b,sign,K});
  // independent CRT lift alpha=a'+b'i: alpha=1 mod (1+i)^3, alpha=a+bi mod3
  const ar=Array.from({length:12},(_,x)=>x).find(x=>x%3===a&&x%4===1),br=Array.from({length:12},(_,x)=>x).find(x=>x%3===b&&x%4===0);
  const directP=plus(scalar(Q,ar),scalar(cm(Q),br));assert(eqp(P,directP),"CRT direct multiplier");
  // rotate through four Gaussian units, evaluate independently and apply unit character
  let rot=directP,phase=1;
  for(let j=0;j<4;j++){
   let values=deriv(rot,12);for(let t=0;t<3;t++){let expected=rscale(K[t],ipow(i,(4-j)%4,outPrec));assert(req(values[t],expected),"unit covariance")}
   direct=join(direct,values,sign*phase);
   rot=cm(rot);phase=mod(phase*i,outPrec);
  }
 }
 const K3=deriv(scalar(P2,3),4);for(let j=0;j<3;j++){
  const [k,l]=weights[j];assert(req(full[j],rscale(K3[j],ipow(3,k-l,outPrec))),"distribution "+k);
  assert(req(weighted[j],rscale(direct[j],invNum(4,outPrec))),"full unit orbit check");
  assert(weighted[j].slice(1).every(v=>v===0),"trace rationality");
 }
 // local Euler factors: psi at p = -pi for twist 3; epsilon = -1 for primary pi,pibar.
 const pi=mod(-1-2*i),pibar=mod(-1+2*i);
 assert(pi%5===0&&pibar%5!==0,"orientation");
 const values=weights.map(([k,l],j)=>{
  // Euler 1: valuation k-1 >=8, hence 1 at precision <=5^4.
  const e1=1,e2=mod(1+ipow(pi,l,outPrec)*ipow(invNum(pibar,outPrec),k,outPrec),outPrec);
  const trace=weighted[j][0],V=mod(mod(trace*ipow(72,l,outPrec),outPrec)*e1*e2,outPrec);
  return {k,l,trace,V,euler1:e1,euler2:e2};
 });
 // Frobenius orbit of T in F9*, pi=-1-2i mod3; exact 8 distinct, alternating norm signs
 const pairs=[];let a=1,b=0;for(let j=0;j<8;j++){pairs.push([a,b]);[a,b]=[mod(-a+2*b,3),mod(-2*a-b,3)]}
 assert(a===1&&b===0&&new Set(pairs.map(r=>r.join())).size===8,"Frobenius orbit");
 return {precision:outPrec,extensionDegree:8,crtPoints:8,unitRotatedPoints:32,distributionChecks:3,weightedTraceChecks:3,values,orbit:pairs,unweightedDistributionMatched:true};
 }
 const a=compute(125),b=compute(625);for(let j=0;j<3;j++){assert(a.values[j].V===b.values[j].V%125&&a.values[j].trace===b.values[j].trace%125,"precision consistency")}
 assert(new Set(a.values.map(v=>v.V%5)).size===1,"common constant term");
 return {curve:3,p:5,results:[a,b],actualTarget10011KatzValuesComputed:0,newRankEqualities:0,tests:"PASS"};
}
const result=run();
assert.deepEqual(result,JSON.parse(readFileSync(new URL("theory-stage24-results.json",import.meta.url),"utf8")));
console.log(JSON.stringify(result,null,2));
