import {gcd,sqrtInt} from "./triangle.mjs";
import {positiveClasses,span,contact,setup,reconstruct} from "./covering-wide.mjs";
import {certificate} from "./bsd.mjs";

function abs(x){return x<0n?-x:x}

function mod(a,m){return ((a%m)+m)%m}

function primes(n){
 let m=n,ps=[2];if(m%2===0)m/=2;
 for(let p=3;p*p<=m;p+=2)if(m%p===0){ps.push(p);m/=p;if(m%p===0)throw Error("non-squarefree")}
 if(m>1)ps.push(m);return ps
}

function conv(a,b){const r=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];return r}

function polyPow(a,e){let r=[1n];while(e--)r=conv(r,a);return r}

function quartic(n,ds,order,P){
 const {d,f,q,u}=setup(n,ds,order,P),a=conv(u[0],u[0]),b=conv(u[2],u[2]);
 return a.map((v,i)=>BigInt(f)*(BigInt(d)*v+BigInt(q)*b[i]))
}

function transform(f,M){
 // M stored row-major, (m,l) -> (M0*m+M1*l,M2*m+M3*l).
 const A=M.slice(0,2),B=M.slice(2),r=Array(5).fill(0n);
 for(let i=0;i<5;i++){
  const p=conv(polyPow(A,4-i),polyPow(B,i));
  for(let j=0;j<5;j++)r[j]+=f[i]*p[j]
 }
 return r
}

function compose(A,B){return [A[0]*B[0]+A[1]*B[2],A[0]*B[1]+A[1]*B[3],A[2]*B[0]+A[3]*B[2],A[2]*B[1]+A[3]*B[3]]}

function extract(f,ps){
 let g=f.map(abs).reduce(gcd,0n),d=1n;
 if(!g)throw Error("zero quartic");
 for(const p of ps){const z=BigInt(p);while(g%(z*z)===0n){g/=z*z;d*=z}}
 const s=sqrtInt(g);if(s*s===g)d*=s;
 if(f.some(x=>x%(d*d)))throw Error("bad square content");
 return {f:f.map(x=>x/(d*d)),scale:d}
}

function score(f){return f.map(abs).reduce((a,b)=>a>b?a:b)}

function nearest(a,b){return a>=0n?(2n*a+b)/(2n*b):-nearest(-a,b)}

function gauss(M){
 let u=[M[0],M[2]],v=[M[1],M[3]];
 const norm=a=>a[0]*a[0]+a[1]*a[1];
 for(let k=0;k<64;k++){
  if(norm(v)<norm(u))[u,v]=[v,u];
  const q=nearest(u[0]*v[0]+u[1]*v[1],norm(u));
  if(!q)return [u[0],v[0],u[1],v[1]];
  const w=v.map((x,i)=>x-q*u[i]);
  if(norm(w)>=norm(v))return [u[0],v[0],u[1],v[1]];
  v=w;
 }
 throw Error("lattice reduction exceeded bound")
}

function chartMatrices(f,p){
 const P=BigInt(p),a=f.map(x=>Number(mod(x,P))),all=a.every(x=>x===0);
 const b=all?f.map(x=>Number(mod(x/P,P))):a;
 const ev=(v,r)=>{let x=0;for(let i=0;i<v.length;i++)x=(x*r+v[i])%p;return x};
 const derivative=a.slice(0,4).map((x,i)=>x*(4-i)%p),out=[];
 for(let r=0;r<p;r++){
  if(ev(b,r)!==0||(!all&&ev(derivative,r)!==0))continue;
  const R=BigInt(r>p/2?r-p:r);
  let z=0n;for(const x of f)z=z*R+x;
  if(z%(P*P))continue;
  out.push(gauss([P,R,0n,1n]));
 }
 if(f[0]%(P*P)===0n&&f[1]%P===0n)out.push([1n,0n,0n,P]);
 return out
}

function minimize(f0,n){
 const ps=[...new Set([...primes(n),3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61])];
 let z=extract(f0,ps),f=z.f,scale=z.scale,M=[1n,0n,0n,1n],steps=0;
 const originalScore=score(f);
 for(;steps<8;steps++){
  let best=null,small=score(f);
  const consider=(A,required=1n)=>{
   const e=extract(transform(f,A),ps),s=score(e.f);
   if(e.scale%required===0n&&s<small){small=s;best={A,...e}}
  };
  for(const k of [-3n,-2n,-1n,1n,2n,3n]){
   consider([1n,k,0n,1n]);consider([1n,0n,k,1n]);
  }
  for(const p of primes(n))for(const A of chartMatrices(f,p))consider(A,BigInt(p));
  if(!best)break;
  f=best.f;scale*=best.scale;M=compose(M,best.A);
 }
 const det=M[0]*M[3]-M[1]*M[2];if(!det)throw Error("singular transformation");
 const exact=transform(f0,M);if(exact.some((x,i)=>x!==scale*scale*f[i]))throw Error("quartic identity failed");
 return {f,M,scale,steps,originalScore,reducedScore:score(f)}
}

function evaluate(f,m,l){let v=f[0],power=1n;for(let j=1;j<=4;j++){power*=l;v=v*m+f[j]*power}return v}

function masks(f,H){
 const W=Math.ceil((2*H+1)/32),out=[];
 for(const m of [64,9,25,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61]){
  const p=m===64?2:m===9?3:m===25?5:m,M=BigInt(m),c=f.map(x=>Number(mod(x,M)));
  const sq=new Uint8Array(m),r=new Uint8Array(m*m),words=new Uint32Array(m*W);
  for(let j=0;j<m;j++)sq[j*j%m]=1;
  let count=0;
  for(let i=0;i<m;i++)for(let j=0;j<m;j++){
   if(i%p===0&&j%p===0)continue;
   let v=c[0],power=1;for(let k=1;k<=4;k++){power=power*j%m;v=(v*i+c[k]*power)%m}
   r[i*m+j]=sq[v];count+=sq[v];
  }
  for(let i=0;i<m;i++){
   const patt=new Uint32Array(m);
   for(let j=0;j<m;j++){
    let v=0;for(let b=0;b<32;b++)if(r[i*m+(j+b)%m])v|=1<<b;
    patt[j]=v>>>0;
   }
   let j=mod(-H,m);for(let w=0;w<W;w++){words[i*W+w]=patt[j];j=(j+32)%m}
  }
  out.push({m,W,words,count});
 }
 return out.sort((a,b)=>a.count*b.m*b.m-b.count*a.m*a.m||a.m-b.m)
}

function search(n,ds,order,P,R,H){
 const ts=masks(R.f,H),W=ts[0].W;let tested=0;
 for(let a=0;a<=H;a++){
  const off=ts.map(t=>(a%t.m)*W);
  for(let w=0;w<W;w++){
   let v=ts[0].words[off[0]+w]&ts[1].words[off[1]+w];
   for(let i=2;i<ts.length&&v;i++)v&=ts[i].words[off[i]+w];
   while(v){
    const bit=31-Math.clz32(v&-v),b=32*w+bit-H;v&=v-1;
    if(b>H||(!a&&Math.abs(b)!==1)||gcd(a,Math.abs(b))!==1)continue;
    tested++;
    const A=BigInt(a),B=BigInt(b),y=evaluate(R.f,A,B);
    if(y<=0n)continue;const s=sqrtInt(y);if(s*s!==y)continue;
    const m=R.M[0]*A+R.M[1]*B,l=R.M[2]*A+R.M[3]*B;
    const point=reconstruct(n,ds,order,P,m,l);if(!point)continue;
    return {tested,parameters:[a,b],originalParameters:[String(m),String(l)],point}
   }
  }
 }
 return {tested}
}

function run(s25,s27,H=1024,B=384){
 if(!Number.isInteger(H)||H<1||H>4096||!Number.isInteger(B)||B<1||B>512)throw Error("search bounds");
 const targets=s25.rows.filter(r=>r.rank<2),rows=[];
 if(JSON.stringify(targets.map(r=>r.n))!==JSON.stringify(s27.rows.map(r=>r.n))||s27.summary.twoDistinctOrdinaryCorankTwo!==targets.length)throw Error("cross-prime target mismatch");
 let attempts=0,missing=0,tested=0,reduced=0,steps=0;
 for(const r of targets){
  const n=r.n,points=r.points.slice(),hits=[];let rank=r.rank,space=span(n,points);
  const cs=positiveClasses(n).sort((a,b)=>Math.max(...a)-Math.max(...b)||a[0]-b[0]||a[1]-b[1]);
  if(Math.log2(space.size)-1!==rank)throw Error("input rank");
  for(const ds of cs){
   if(rank===2)break;
   if(space.has(ds.slice(0,2).join(",")))continue;
   for(const order of [[0,1,2],[0,2,1],[1,2,0]]){
    const off=[0,-n,n],P=contact(off[order[0]]-off[order[1]],ds[order[0]],ds[order[1]],B);
    if(!P){missing++;continue}
    const R=minimize(quartic(n,ds,order,P),n);
    attempts++;steps+=R.steps;if(R.reducedScore<R.originalScore)reduced++;
    const h=search(n,ds,order,P,R,H);tested+=h.tested;
    if(!h.point)continue;
    points.push(h.point);space=span(n,points);rank++;
    if(Math.log2(space.size)-1!==rank)throw Error("rank jump");
    hits.push({ds,order,contact:P,matrix:R.M.map(String),scale:String(R.scale),quartic:R.f.map(String),originalScore:String(R.originalScore),reducedScore:String(R.reducedScore),parameters:h.parameters,originalParameters:h.originalParameters,point:h.point});break
   }
  }
  const c=certificate(n,points);if(c.lower!==rank||c.upper!==2)throw Error("rank certificate "+n);
  rows.push({n,previousRank:r.rank,rank,points,hits});
 }
 return {summary:{targets:rows.length,height:H,contactBound:B,quarticAttempts:attempts,reducedQuartics:reduced,reductionSteps:steps,missingContacts:missing,exactQuarticTests:tested,newRankTwo:rows.filter(r=>r.rank===2).length,additionalPoints:rows.reduce((a,r)=>a+r.hits.length,0),rankOneOnly:rows.filter(r=>r.rank===1).length,noPointYet:rows.filter(r=>r.rank===0).length},rows}
}

function verifyHit(n,h){
 const F=quartic(n,h.ds,h.order,h.contact),M=h.matrix.map(BigInt),d=BigInt(h.scale),f=h.quartic.map(BigInt),[a,b]=h.parameters.map(BigInt);
 if(d<=0n||M[0]*M[3]===M[1]*M[2]||transform(F,M).some((x,i)=>x!==d*d*f[i]))throw Error("invalid transform");
 const v=evaluate(f,a,b);if(v<=0n||sqrtInt(v)**2n!==v)throw Error("not a quartic point");
 const m=M[0]*a+M[1]*b,l=M[2]*a+M[3]*b;
 if(String(m)!==h.originalParameters[0]||String(l)!==h.originalParameters[1])throw Error("parameter mismatch");
 const p=reconstruct(n,h.ds,h.order,h.contact,m,l);if(JSON.stringify(p)!==JSON.stringify(h.point))throw Error("reconstruction mismatch");
 return true
}

function selftest(){
 const F=[3n,-2n,5n,7n,11n],M=[2n,1n,3n,2n],G=transform(F,M);
 for(const [a,b] of [[1n,0n],[2n,3n],[4n,-7n]])if(evaluate(G,a,b)!==evaluate(F,2n*a+b,3n*a+2n*b))throw Error("transformation oracle");
 const ds=[1,2,2],order=[1,2,0],P=[1,1,0],R=minimize(quartic(41,ds,order,P),41),h=search(41,ds,order,P,R,128);
 if(!h.point||certificate(41,[h.point]).lower!==1)throw Error("known curve control");
 const A=gauss([101n,40n,0n,1n]);if(abs(A[0]*A[3]-A[1]*A[2])!==101n)throw Error("lattice determinant");
 return true
}

export {run,verifyHit,selftest,minimize,masks,evaluate,conv,transform,compose,quartic,search};
