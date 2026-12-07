import {sqrtInt} from "./triangle.mjs";
import {span} from "./covering-wide.mjs";
import {certificate} from "./bsd.mjs";
import {conv} from "./quartic-reduced.mjs";
import {charts} from "./four-intermediate.mjs";
import {model} from "./four-full-open.mjs";

function abs(x){return x<0n?-x:x}

function gg(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}

function trim(a){while(a.length>1&&a.at(-1)===0n)a.pop();return a}

function add(a,b){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n)))}

function scale(a,c){return trim(a.map(x=>x*c))}

function mul(a,b){return trim(conv(a,b))}

function sub(a,b){return add(a,scale(b,-1n))}

function samePoly(a,b){return a.length===b.length&&a.every((x,i)=>x===b[i])}

function zero(a){return a.every(x=>x===0n)}

function exactSquare(n){if(n<0n)return null;const t=sqrtInt(n);return t*t===n?t:null}

function polySquareRoot(p){
 p=trim(p.slice());if(zero(p))return [0n];if(p.length%2===0)return null;
 const n=(p.length-1)/2,c=exactSquare(p.at(-1));if(c===null||c===0n)return null;
 const r=Array(n+1).fill(0n);r[n]=c;
 for(let j=n-1;j>=0;j--){
  let t=p[n+j];for(let k=j+1;k<n;k++){const l=n+j-k;if(l>j&&l<n)t-=r[k]*r[l]}
  if(t%(2n*c))return null;r[j]=t/(2n*c)
 }
 return samePoly(mul(r,r),p)?r:null
}

function squareUpToScalar(p){
 if(zero(p))return null;
 const a=p.at(-1),s=polySquareRoot(scale(p,a));return s?{a,s}:null
}

function radical(n,ps){
 if(n===0n)throw Error("zero squareclass");
 let d=n,s=1n;
 for(const p of ps){const z=BigInt(p);while(d%(z*z)===0n){d/=z*z;s*=z}}
 const q=exactSquare(abs(d));if(q!==null){s*=q;d=d<0n?-1n:1n}
 if(d*s*s!==n)throw Error("squareclass extraction");
 return {d,s}
}

function factors(n){const p=[2];let x=n;for(let q=2;q*q<=x;q++)if(x%q===0){if(q!==2)p.push(q);while(x%q===0)x/=q}if(x>1&&!p.includes(x))p.push(x);return p}

function smallPrimes(N){const a=new Uint8Array(N+1),p=[];for(let i=2;i<=N;i++)if(!a[i]){p.push(i);if(i*i<=N)for(let k=i*i;k<=N;k+=i)a[k]=1}return p}

function sumSquares(d){
 if(d<=0n||d>20000n)return null;
 for(let b=0n;b*b<=d;b++){const a=exactSquare(d-b*b);if(a!==null)return [a,b]}
 return null
}

function conic(d,sign){
 const c=sumSquares(d);if(!c)throw Error("sum-of-squares contact missing "+d);
 const [a,b]=c,X=[a,-2n*b,-a],U=[b,2n*a,-b],Z=[1n,0n,1n],V=X.map((x,i)=>x+BigInt(sign)*U[i]);
 if(!samePoly(add(mul(X,X),mul(U,U)),scale(mul(Z,Z),d)))throw Error("conic parametrization");
 return {a,b,U,V,Z}
}

function lin(q,P){return q.reduce((s,x,i)=>add(s,scale(P[i],x)),[0n])}

function detBlock(A,B){const [a,b,c]=A,[d,e,f]=B;return [4n*a*c-b*b,4n*(a*f+c*d)-2n*b*e,4n*d*f-e*e]}

function invs(f){const [a,b,c,d,e]=f,I=12n*a*e-3n*b*d+c*c,J=72n*a*c*e+9n*b*c*d-27n*a*d*d-27n*b*b*e-2n*c*c*c;return {I,J,D:4n*I**3n-J*J}}

function splitModel(n,c,C,t){
 const N=BigInt(n),M=model(n,c,C,t),lam=BigInt(M.lambda),K=C.K;
 if(c.ds.join(",")!==`1,${n},${n}`||C.k!==1||C.i!==0||K!==2n*N*N||C.V[0]!==-N||C.V[1]||C.V[2]!==-N*N||C.Q[0]!==1n||C.Q[1]||C.Q[2]!==-N||lam>=0n)throw Error("unsupported special chart");
 const A=-4n*lam*K*N,ps=factors(n),d0=radical(A,ps),e0=radical(A*N,ps),d=d0.d,e=e0.d,h=d0.s,j=e0.s;
 const p=conic(d,1),q=conic(e,-1),den=h*j*N*e;
 const U=p.U.slice().reverse(),V=p.V.slice().reverse(),X=p.Z.slice().reverse();
 const G=scale(add(mul(add(V,U),add(V,U)),mul(U,U)),e);
 const m=scale(X,den/h),z=scale(U,den/N),w=scale(V,den),lc=den/(e*j),a=M.equations[2].map(BigInt);
 let R=lin([a[0],a[2]*lc*lc,a[3],a[4],a[5]],[mul(m,m),G,mul(z,z),mul(z,w),mul(w,w)]);
 R=scale(R,-a[6]);const S=scale(m,-a[6]*a[1]*lc);
 const l1=[2n*d],l2=scale(add(scale(V,q.a),scale(U,q.a+q.b)),-1n);
 const H0=mul(l1,add(mul(R,l2),mul(S,G))),H1=mul(l1,add(R,mul(S,l2)));
 let proof,c0;
 if(zero(H1)){
  let t=squareUpToScalar(H0);
  if(t){c0=t.a;proof={kind:"rational",s:t.s.map(String),a:String(t.a)}}
  else {t=squareUpToScalar(mul(H0,G));if(!t)throw Error("no squareclass certificate");c0=t.a;proof={kind:"radical",s:t.s.map(String),a:String(t.a)}}
 }else{
  const norm=sub(mul(H0,H0),mul(mul(H1,H1),G)),nr=polySquareRoot(norm);
  if(nr===null)throw Error("norm not square "+n);
  let t,root;
  for(const sgn of [1n,-1n]){root=scale(nr,sgn);t=squareUpToScalar(add(H0,root));if(t)break}
  if(!t)throw Error("no square root over constants "+n);
  c0=2n*t.a;proof={kind:"norm",r:root.map(String),s:t.s.map(String),a:String(t.a)}
 }
 const rad=radical(c0*d*e,smallPrimes(10000)),gamma=rad.d;
 const eq1=[...p.U,...q.U.map(x=>-gamma*x)],eq2=[...p.V,...q.V.map(x=>-gamma*x)];
 const F=conv(detBlock(eq1.slice(0,3),eq2.slice(0,3)),detBlock(eq1.slice(3),eq2.slice(3)));
 const {I,J,D}=invs(F);
 if(!D||I<=0n||J!==0n)throw Error("invalid Jacobian "+n);
 const num=27n*I,denom=N*N,g=gg(num,denom),rr=exactSquare(num/g),ss=exactSquare(denom/g);
 if(rr===null||ss===null||exactSquare(rr)===null||exactSquare(ss)===null)throw Error("Jacobian twist mismatch "+n+" "+String(I));
 return {n,ds:c.ds,twist:[t.a,t.b],k:C.k,i:C.i,d:String(d),e:String(e),h:String(h),j:String(j),gamma:String(gamma),gammaScale:String(rad.s),contacts:[[p.a,p.b],[q.a,q.b]].map(a=>a.map(String)),equations:[eq1,eq2].map(a=>a.map(String)),projection:[p.U,p.V,p.Z,q.Z].map(a=>a.map(String)),invariants:{I:String(I),J:String(J),D:String(D)},proof,sourceEquation:M.equations[2]};
}

function run(s29,s30,s32){
 const rows=[],old=s32.rows.filter(r=>r.rank<2),supported=[];
 for(const r of old){
  const cov=s29.rows.find(x=>x.n===r.n),sp=span(r.n,r.points),cert=certificate(r.n,r.points);
  if(cert.lower!==r.rank||cert.upper!==2)throw Error("bad rank source");
  for(const c of cov.covers.filter(c=>!sp.has(c.ds.slice(0,2).join(",")))){
   if(c.ds.join(",")!==`1,${r.n},${r.n}`||r.n%2===0)continue;
   const C=charts(r.n,c).find(x=>x.k===1&&x.i===0);
   if(!C||C.K!==2n*BigInt(r.n)**2n||C.V[0]!==-BigInt(r.n)||C.V[1]||C.Q[0]!==1n)continue;
   const ms=c.twists.map(t=>splitModel(r.n,c,C,t));rows.push({n:r.n,ds:c.ds,models:ms});
   supported.push(r.n)
  }
 }
 return {summary:{targets:old.length,missingClasses:old.reduce((s,r)=>s+2-r.rank,0),specialClasses:rows.length,standardQuadricModels:rows.reduce((s,r)=>s+r.models.length,0),parameters:supported,verifiedJacobian:rows.reduce((s,r)=>s+r.models.length,0),newRankTwoProofs:0},rows}
}

export {run,splitModel,conic,invs,detBlock};
