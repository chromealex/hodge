// Stages 289–290: exact specialized bad-prime denominator checks.
function audit(){
const zero=()=>Array.from({length:5},()=>Array(5).fill(0n));
const I=zero();for(let i=0;i<5;i++)I[i][i]=1n;
const M0=zero(),M1=zero();
for(let i=0;i<4;i++){M0[i][i]=-BigInt(i+1);M0[i][i+1]=1n;M1[i][i]=BigInt(i+1);M1[i][i+1]=-1n}
M0[4]=[1n,-31n,90n,-65n,10n];M1[4][4]=5n;
const add=(a,b)=>a.map((r,i)=>r.map((v,j)=>v+b[i][j]));
const scale=(a,k)=>a.map(r=>r.map(v=>v*k));
const mul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,i)=>s+v*b[i][j],0n)));
const eq=(a,b)=>a.every((r,i)=>r.every((v,j)=>v===b[i][j]));
const R=add(M0,M1),abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function valuation(a,p){if(!a)return Infinity;let n=0;while(a%p===0n){a/=p;n++}return n}
const content=A=>A.flat().reduce(gcd,0n);
const mod=(a,p)=>(a%p+p)%p;
const modM=(a,p)=>a.map(r=>r.map(v=>mod(v,p)));
let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
ck(eq(mul(R,R),scale(R,15n)),'rank one');
ck(eq(modM(mul(R,R),2n),modM(R,2n)),'mod2 idempotent');
ck(eq(modM(mul(R,R),3n),zero()),'mod3 square zero');
ck(eq(modM(add(mul(R,R),scale(R,6n)),7n),zero()),'mod7 second iterate on I');
// Independent finite-field operator on truncated polynomials with denominators
// cleared: L(f/(1-t)^k) = (6*((1-t)f'+k*f)+f*R)/(1-t)^(k+1).
for(let d=0;d<12;d++)for(let row=0;row<5;row++){
 let F=Array.from({length:d+1},zero);F[d][row][row]=1n;
 for(let k=0;k<7;k++){
  const G=Array.from({length:d+1},zero);
  for(let j=0;j<F.length;j++){
    G[j]=add(G[j],add(scale(F[j],6n*BigInt(k-j)),mul(F[j],R)));
    if(j)G[j-1]=add(G[j-1],scale(F[j],6n*BigInt(j)));
  }
  F=G.map(m=>modM(m,7n));
 }
 ck(F.every(m=>eq(m,zero())),'mod7 sevenfold operator');
}
let P=[I],results=[],maxOrder=60;
for(let n=0;n<maxOrder;n++){
 const next=Array.from({length:n+2},zero);
 for(let j=0;j<P.length;j++){
  next[j]=add(next[j],add(scale(P[j],6n*BigInt(j)),mul(P[j],M0)));
  next[j+1]=add(next[j+1],add(scale(P[j],6n*BigInt(n-j)),mul(P[j],M1)));
 }
 P=next;const N=n+1,r=N%7,h=Math.floor(N/7)+(r>=2?1:0);
 let vals=[];
 for(const [a,b] of [[8n,1331n],[27n,125n]]){
  const A=P.reduce((s,m,j)=>add(s,scale(m,a**BigInt(j)*b**BigInt(N-j))),zero());
  const g=content(A),den=(b-a)**BigInt(N),reduced=den/gcd(den,g);
  const v7=valuation(g,7n);ck(v7>=h,'guaranteed seven-adic cancellation');
  const bound=a===8n?3n**BigInt(2*N+1)*7n**BigInt(2*N-h):2n**BigInt(N)*7n**BigInt(2*N-h);
  ck(bound%reduced===0n,'reduced denominator divides bound');
  if(a===8n)ck(valuation(g,3n)>=N-1,'three-adic cancellation');
  else ck(valuation(reduced,2n)===N,'exact binary denominator');
  vals.push({c:a+'/'+b,v7,other:valuation(g,a===8n?3n:2n),den:reduced.toString()});
 }
 if([1,2,7,9,15,30,60].includes(N))results.push({n:N,h,values:vals});
}
return {status:'PASS',checks,maxOrder,results};
}
console.log(JSON.stringify(audit(),null,2));
