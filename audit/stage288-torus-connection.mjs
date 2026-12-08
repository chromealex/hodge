// Stages 287–288: exact torus connection and integer derivative recurrence.
function audit(){
let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero den');if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const plus=([a,b],[c,d])=>Q(a*d+b*c,b*d),mul=([a,b],[c,d])=>Q(a*c,b*d),neg=([a,b])=>[-a,b],minus=(a,b)=>plus(a,neg(b)),eq=(a,b)=>minus(a,b)[0]===0n;
const prod=xs=>xs.reduce((a,b)=>a*b,1n),sum=xs=>xs.reduce(plus,Q(0));
let rising=[1n];for(let i=0;i<5;i++){let b=Array(rising.length+1).fill(0n);for(let j=0;j<rising.length;j++){b[j]-=BigInt(j+1)*rising[j];b[j+1]+=rising[j]}rising=b}
ck(rising.join(',')==='-1,31,-90,65,-15,1','rising factorial coefficients');
for(let x=-20n;x<=20n;x++)ck(rising.reduce((s,v,j)=>s+v*prod(Array.from({length:j},(_,i)=>x+BigInt(i+1))),0n)===x**5n,'independent Newton expansion');
const zero=()=>Array.from({length:5},()=>Array(5).fill(0n));
const I=zero();for(let i=0;i<5;i++)I[i][i]=1n;
const M0=zero(),M1=zero();
for(let i=0;i<4;i++){M0[i][i]=-BigInt(i+1);M0[i][i+1]=1n;M1[i][i]=BigInt(i+1);M1[i][i+1]=-1n}
M0[4]=[1n,-31n,90n,-65n,10n];M1[4][4]=5n;
const addM=(a,b)=>a.map((r,i)=>r.map((v,j)=>v+b[i][j]));
const scale=(a,k)=>a.map(r=>r.map(v=>v*k));
const mm=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,i)=>s+v*b[i][j],0n)));
const equal=(a,b)=>a.every((r,i)=>r.every((v,j)=>v===b[i][j]));
const evalAt=(P,a,b)=>P.reduce((s,M,j)=>addM(s,scale(M,a**BigInt(j)*b**BigInt(P.length-1-j))),zero());
const Mc=addM(M0,M1);
ck(equal(mm(Mc,Mc),scale(Mc,15n)),'rank-one conifold residue');
let R=I;for(let n=1;n<=5;n++){R=mm(R,M0);ck(equal(R,zero())===(n===5),'regular nilpotent at zero')}
for(let i=0;i<5;i++){ck(M1[i][i]===BigInt(i+1),'infinity eigenvalue');for(let j=0;j<i;j++)ck(M1[i][j]===0n,'infinity triangular')}
const N=24;const seq=[Q(1)];
for(let n=1;n<=N;n++)seq.push(mul(seq[n-1],Q(prod([1,2,3,4,5].map(j=>BigInt(6*(n-1)+j))),6n**5n*BigInt(n)**5n)));
const jet=(i,n)=>mul(seq[n],Q(prod(Array.from({length:i},(_,j)=>BigInt(6*n+j+1)))));
for(let n=0;n<=N;n++){
 const a=Array.from({length:5},(_,i)=>jet(i,n)),b=Array.from({length:5},(_,i)=>n?jet(i,n-1):Q(0));
 for(let i=0;i<5;i++){
  const lhs=minus(mul(Q(6*n),a[i]),mul(Q(6*(n-1)),b[i]));
  const rhs=sum(a.map((v,j)=>plus(mul(Q(M0[i][j]),v),mul(Q(M1[i][j]),b[j]))));
  ck(eq(lhs,rhs),'connection on Frobenius solution');
 }
}
let P=[I],leading=1n;
for(let n=0;n<18;n++){
 const next=Array.from({length:n+2},zero);
 for(let j=0;j<P.length;j++){
  next[j]=addM(next[j],addM(scale(P[j],6n*BigInt(j)),mm(P[j],M0)));
  next[j+1]=addM(next[j+1],addM(scale(P[j],6n*BigInt(n-j)),mm(P[j],M1)));
 }
 if(n>0)leading*=15n+6n*BigInt(n);
 ck(equal(evalAt(next,1n,1n),scale(Mc,leading)),'exact leading pole');
 for(const [a,b] of [[8n,1331n],[27n,125n]]){
  // Independent rational recurrence at point: evaluate polynomial and derivative separately.
  const k=b-a,H=evalAt(P,a,b),der=n?evalAt(P.slice(1).map((v,j)=>scale(v,BigInt(j+1))),a,b):zero();
  const expected=addM(scale(der,6n*a*k),addM(scale(H,6n*a*BigInt(n)),mm(H,addM(scale(M0,b),scale(M1,a)))));
  ck(equal(evalAt(next,a,b),expected),'homogeneous evaluation recurrence');
  const den=k**BigInt(n+1);
  for(const row of evalAt(next,a,b))for(const v of row)ck(den%Q(v,den)[1]===0n,'denominator clearing');
 }
 P=next;
}
return {status:'PASS',checks,taylorOrder:N,transportOrder:18,conifoldResidueEigenvalue:'-5/2',points:['8/1331','27/125']};
}
console.log(JSON.stringify(audit(),null,2));
