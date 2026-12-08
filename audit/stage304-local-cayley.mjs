// Stages 303–304: certified local Cayley chart bounds and exact composition.
function audit(){
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero den');if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const plus=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],sub=(a,b)=>plus(a,neg(b)),mul=([a,b],[c,d])=>Q(a*c,b*d),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>sub(a,b)[0]===0n;
const Z=()=>Array.from({length:5},()=>Array.from({length:5},()=>Q(0))),I=Z();for(let i=0;i<5;i++)I[i][i]=Q(1);
const J=Z();for(let i=0;i<5;i++)J[i][4-i]=Q((-1)**i);
const add=(a,b)=>a.map((r,i)=>r.map((v,j)=>plus(v,b[i][j]))),scale=(a,k)=>a.map(r=>r.map(v=>mul(v,k))),tr=a=>a[0].map((_,i)=>a.map(r=>r[i]));
const mm=(a,b)=>a.map((r,i)=>b[0].map((_,j)=>r.reduce((s,v,k)=>plus(s,mul(v,b[k][j])),Q(0))));
const meq=(a,b)=>a.every((r,i)=>r.every((v,j)=>eq(v,b[i][j])));
function solve(A,B){
 const n=A.length,m=B[0].length,T=A.map((r,i)=>r.concat(B[i]));
 for(let i=0;i<n;i++){let p=i;while(p<n&&!T[p][i][0])p++;if(p===n)return null;[T[p],T[i]]=[T[i],T[p]];
  const v=T[i][i];for(let j=i;j<n+m;j++)T[i][j]=div(T[i][j],v);
  for(let k=0;k<n;k++)if(k!==i&&T[k][i][0]){const v=T[k][i];for(let j=i;j<n+m;j++)T[k][j]=sub(T[k][j],mul(v,T[i][j]));}
 }
 return T.map(r=>r.slice(n));
}
const inverse=a=>solve(a,I),msub=(a,b)=>add(a,scale(b,Q(-1)));
const lcm=(a,b)=>a/gcd(a,b)*b,denom=a=>a.flat().reduce((s,v)=>lcm(s,v[1]),1n);
function vp(a){if(!a)throw Error('zero valuation');let v=0;while(a%2n===0n){a/=2n;v++}return v}
function det(A){if(!A.length)return Q(1);return A[0].reduce((s,v,j)=>plus(s,mul(mul(Q((-1)**j),v),det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))))),Q(0))}
let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
function gramB(c){
 const s=sub(Q(1),c),s2=mul(s,s),s3=mul(s2,s),s4=mul(s3,s);
 const c2=mul(c,c),c3=mul(c,c2);
 const K=J.map(r=>r.slice());
 function put(i,j,v){K[i][j]=K[j][i]=v}
 put(1,4,div(Q(-9),s));put(2,3,div(Q(3),s));
 put(2,4,div(plus(mul(Q(20),c),Q(7)),s2));
 put(3,3,div(sub(Q(14),mul(Q(5),c)),s2));
 put(3,4,div(plus(plus(mul(Q(-10),c2),mul(Q(35),c)),Q(56)),s3));
 put(4,4,div(plus(plus(plus(c3,mul(Q(217),c2)),mul(Q(238),c)),Q(273)),s4));
 let B=I.map(r=>r.slice());
 function row(i,j,k){B[i]=B[i].map((v,h)=>plus(v,mul(k,B[j][h])))}
 row(4,0,div(neg(K[4][4]),Q(2)));
 for(let i=1;i<=3;i++)row(i,0,neg(K[i][4]));
 row(3,1,div(K[3][3],Q(2)));row(2,1,K[2][3]);
 ck(meq(mm(mm(B,K),tr(B)),J),'split Gram');
 return {B,H:scale(K,div(Q(1),s)),K};
}

// Balance the constant split form by diag(1,1/4,...,1/256).
const L=I.map((r,i)=>r.map((v,j)=>i===j?Q(1,4n**BigInt(i)):Q(0)));
const Linv=I.map((r,i)=>r.map((v,j)=>i===j?Q(4n**BigInt(i)):Q(0)));
ck(meq(mm(mm(L,J),tr(L)),scale(J,Q(1,256))),'balanced pairing');
const c0=Q(27,125),c1=Q(8,1331),b0=gramB(c0),b1=gramB(c1);
const r=Q(1,16),x=mul(c0,plus(Q(1),r)),s=sub(Q(1),x);
const less=(a,b)=>sub(a,b)[0]<0n;
const d=div(plus(x,Q(5)),mul(Q(3),s)),e=div(plus(x,Q(4)),mul(Q(6),s)),h=Q(2,3);
const ell=div(Q(65,24),s),m=div(Q(15,16),s),p=div(plus(mul(Q(5),x),Q(14)),mul(Q(48),mul(s,s)));
const v=div(plus(plus(plus(mul(Q(61),mul(x,mul(x,x))),mul(Q(618),mul(x,x))),mul(Q(207),x)),Q(35)),mul(Q(768),mul(mul(s,s),mul(s,s))));
const sum=xs=>xs.reduce(plus,Q(0));
const bounds=[[d,h],[ell,e,h],[m,p,h],[v,p,e,h],[v,m,ell,d]].map(xs=>div(sum(xs),sub(Q(1),r)));
ck(bounds.every(v=>less(v,Q(8))),'uniform row norm <8');
const knots=[c0];
for(let j=0;j<5;j++){
 const a=knots.at(-1);
 for(let i=1;i<=32;i++)knots.push(mul(a,Q(64-i,64)));
}
const a=knots.at(-1);
for(let i=1;i<=4;i++)knots.push(plus(a,mul(Q(i,4),sub(c1,a))));
ck(eq(knots.at(-1),c1)&&knots.length===165,'partition endpoints');
const maxOrder=4,orders=[1,2,4];
const zi=()=>Array.from({length:5},()=>Array(5).fill(0n));
const ii=zi();for(let i=0;i<5;i++)ii[i][i]=1n;
const ji=J.map(r=>r.map(v=>v[0]));
const imul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((z,v,k)=>z+v*b[k][j],0n)));
const itr=a=>a[0].map((_,i)=>a.map(r=>r[i]));
function clear(A){const d=denom(A);return {a:A.map(r=>r.map(([x,y])=>x*(d/y))),d}}
function red(A,d){let g=A.flat().reduce(gcd,d);return {a:A.map(r=>r.map(x=>x/g)),d:d/g}}
function compose(a,b){return red(imul(a.a,b.a),a.d*b.d)}
const prod=Object.fromEntries(orders.map(n=>[n,{a:ii,d:1n}]));
const maxLocal=Object.fromEntries(orders.map(n=>[n,0])),maxBinary=Object.fromEntries(orders.map(n=>[n,0]));
const pa=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n));
const ps=(a,b)=>a.map(x=>x*b);
function pm(a,b){let r=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];return r}
function pp(a,n){let r=[1n];while(n--)r=pm(r,a);return r}
function local(a,b){
 const [x,y]=a,t=div(sub(b,a),a);
 ck(t[0]<0n&&!less(t,Q(-1,32)),'local step bound');
 const S=[y-x,-x],X=[x,x],S2=pp(S,2),S3=pm(S,S2),S4=pm(S2,S2);
 const dp=ps(pm([1n,1n],S4),768n);
 const d=ps(pm(pa(X,[5n*y]),S3),-256n),e=ps(pm(pa([4n*y],ps(X,-1n)),S3),128n),
       h=ps(S4,512n),l=ps(S3,-2080n*y),m=ps(S3,-720n*y),p=ps(pm(pa([14n*y],ps(X,-5n)),S2),16n*y),
       v=ps(pa(pa(pa(ps(pp(X,3),61n),ps(pp(X,2),-618n*y)),ps(X,-207n*y*y)),[35n*y*y*y]),y);
 const z=[0n],P=[[d,h,z,z,z],[l,e,h,z,z],[m,p,z,h,z],[v,z,p,ps(e,-1n),h],[z,v,ps(m,-1n),l,ps(d,-1n)]];
 const coeff=n=>P.map(row=>row.map(a=>Q(a[n]||0n)));
 for(let n=0;n<=4;n++){const A=coeff(n);ck(meq(add(mm(A,J),mm(J,tr(A))),Z()),'polynomial numerator skew')}
 const U=[I],K=[Z()];let W=Z(),tp=Q(1),fact=1n;
 for(let n=1;n<=maxOrder;n++){
  let rhs=Z();
  for(let j=0;j<n;j++)rhs=add(rhs,mm(coeff(j),U[n-1-j]));
  for(let j=1;j<Math.min(n,dp.length);j++)rhs=msub(rhs,scale(U[n-j],Q(dp[j]*BigInt(n-j))));
  U.push(scale(rhs,Q(1,dp[0]*BigInt(n))));
  fact*=BigInt(n);ck((dp[0]**BigInt(n)*fact)%denom(U[n])===0n,'fundamental coefficient clearing');
  let z=Z();for(let j=0;j<=n;j++)z=add(z,mm(mm(U[j],J),tr(U[n-j])));
  ck(meq(z,Z()),'local formal orthogonality');
  let C=U[n];for(let j=1;j<n;j++)C=msub(C,mm(K[j],U[n-j]));K.push(scale(C,Q(1,2)));
  ck(meq(add(mm(K[n],J),mm(J,tr(K[n]))),Z()),'local Cayley skew');
  ck(((2n*dp[0])**BigInt(n)*fact)%denom(K[n])===0n,'Cayley coefficient clearing');
  tp=mul(tp,t);W=add(W,scale(K[n],tp));
  if(!orders.includes(n))continue;
  const w=clear(W),D=w.d;
  ck(w.a.every(row=>2n*row.reduce((z,x)=>z+abs(x),0n)<=D),'truncated Cayley norm <=1/2');
  const Cinv=inverse(msub(I,W));ck(!!Cinv,'local endpoint inverse');
  const Y=mm(Cinv,add(I,W));ck(meq(mm(mm(Y,J),tr(Y)),J)&&eq(det(Y),Q(1)),'local exact SO5');
  const detDen=det(msub(scale(I,Q(D)),w.a.map(row=>row.map(v=>Q(v)))));
  ck(detDen[1]===1n&&detDen[0]%D===0n,'odd-dimensional determinant factor');
  const y=clear(Y);ck(abs(detDen[0]/D)%y.d===0n,'quartic denominator divisor');
  ck(32n*abs(detDen[0]/D)<=243n*D**4n,'quartic denominator bound');
  const sufficient=(2n*dp[0]*t[1])**BigInt(n)*fact;
  ck(sufficient%D===0n,'evaluated skew clearing');
  prod[n]=compose(y,prod[n]);
  maxLocal[n]=Math.max(maxLocal[n],String(y.d).length);
  maxBinary[n]=Math.max(maxBinary[n],vp(y.d));
 }
}
for(let j=0;j<knots.length-1;j++)local(knots[j],knots[j+1]);
const results=[];
const left=clear(mm(inverse(b1.B),Linv)),right=clear(mm(L,b0.B));
for(const n of orders){
 const P=prod[n],D=P.d;
 const z=imul(imul(P.a,ji),itr(P.a));
 ck(z.every((r,i)=>r.every((v,j)=>v===ji[i][j]*D*D)),'global product orthogonal');
 const X=compose(compose(left,P),right);
 results.push({n,localMaxDigits:maxLocal[n],localMaxBinary:maxBinary[n],productDigits:String(D).length,projectiveDigits:String(X.d).length,projectiveBinary:vp(X.d)});
}
return {status:'PASS',checks,charts:knots.length-1,maxOrder,uniformNormBounds:bounds.map(v=>v.map(String)),results};
}

console.log(JSON.stringify(audit(),null,2));
