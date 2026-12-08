// Stages 291–292: divided-power recurrence, local bounds, partial sum cancellation.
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
const tail=(n,p,e)=>{let r=0;for(let q=p**(e+1);q<=n;q*=p)r+=Math.floor(n/q);return r};
let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
ck(eq(mul(R,R),scale(R,15n)),'rank one');
const S=zero(); S[4][0]=1n;
for(let j=1;j<5;j++){S[j][j]=1n;S[0][j]=-R[4][j]}
const diag=zero();diag[0][0]=15n;ck(eq(mul(R,S),mul(S,diag)),'diagonalizing lattice');
function det(A){if(!A.length)return 1n;return A[0].reduce((s,v,j)=>s+BigInt((-1)**j)*v*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n)}
ck(abs(det(S))===15n,'lattice determinant');
const Nmax=100,results=[];
for(const [a,b] of [[8n,1331n],[27n,125n]]){
 const k=b-a,A=add(scale(R,b),scale(M1,-k));
 let prev=zero(),cur=I,fact=1n,partial=I,denPrev=1n;
 const rnum=34937n,rden=35937n; // absolute relative displacement between marked points
 for(let n=0;n<Nmax;n++){
  const N=n+1;
  const nxt=add(mul(add(A,scale(I,-6n*(k-a)*BigInt(n))),cur),
                scale(mul(add(scale(M1,k),scale(I,6n*k*BigInt(n-1))),prev),6n*a*BigInt(n)));
  prev=cur;cur=nxt;fact*=BigInt(N);
  const den=(6n*k)**BigInt(N)*fact;
  const common=den/gcd(den,content(cur));
  ck(valuation(common,7n)<=2*N+tail(N,7,2),'7-adic divided powers');
  if(a===8n)ck(valuation(common,3n)<=3*N+tail(N,3,1)+1,'3-adic divided powers');
  else{
   ck(valuation(cur[4][0],2n)===0,'exact odd numerator entry');
   ck(valuation(common,2n)===2*N+valuation(fact,2n),'exact binary exponent');
   // partial sum evaluated at the negative relative displacement
   const denNow=den*rden**BigInt(N);
   ck(denNow%denPrev===0n,'nested clearing');
   partial=add(scale(partial,denNow/denPrev),scale(cur,(-rnum)**BigInt(N)));
   denPrev=denNow;
   ck(valuation(partial[4][0],2n)===0,'no cancellation in actual partial sum');
  }
  if([10,30,60,100].includes(N))results.push({c:a+'/'+b,n:N,v7:valuation(common,7n),bound7:2*N+tail(N,7,2),vOther:valuation(common,a===8n?3n:2n)});
 }
}
ck(8n*34937n>35937n,'Taylor exponential barrier');
return {status:'PASS',checks,maxOrder:Nmax,results};
}
console.log(JSON.stringify(audit(),null,2));
