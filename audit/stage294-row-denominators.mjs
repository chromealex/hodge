// Stages 293–294: exact rowwise binary numerator and partial-sum valuations.
function audit(){
const zero=()=>Array.from({length:5},()=>Array(5).fill(0n));
const I=zero();for(let i=0;i<5;i++)I[i][i]=1n;
const M0=zero(),M1=zero();
for(let i=0;i<4;i++){M0[i][i]=-BigInt(i+1);M0[i][i+1]=1n;M1[i][i]=BigInt(i+1);M1[i][i+1]=-1n}
M0[4]=[1n,-31n,90n,-65n,10n];M1[4][4]=5n;
const add=(a,b)=>a.map((r,i)=>r.map((v,j)=>v+b[i][j]));
const scale=(a,k)=>a.map(r=>r.map(v=>v*k));
const mul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,i)=>s+v*b[i][j],0n)));
const R=add(M0,M1),abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function valuation(a,p){if(!a)return Infinity;let n=0;while(a%p===0n){a/=p;n++}return n}
const content=A=>A.reduce(gcd,0n);
const mod=(a,p)=>(a%p+p)%p;
let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
const a=27n,b=125n,k=b-a,A=add(scale(R,b),scale(M1,-k)),rnum=34937n,rden=35937n;
let prev=zero(),cur=I,partial=I,denPrev=1n,fact=1n;
const maxOrder=100,results=[];
for(let n=0;n<maxOrder;n++){
 const N=n+1;
 const nxt=add(mul(add(A,scale(I,-6n*(k-a)*BigInt(n))),cur),
                scale(mul(add(scale(M1,k),scale(I,6n*k*BigInt(n-1))),prev),6n*a*BigInt(n)));
 for(let i=0;i<4;i++)for(let j=0;j<5;j++)ck(nxt[i][j]===k*(cur[i+1][j]-BigInt(i+1+6*n)*cur[i][j]),'first four row recurrence');
 prev=cur;cur=nxt;fact*=BigInt(N);
 const den=(6n*k)**BigInt(N)*fact,denNow=den*rden**BigInt(N);
 partial=add(scale(partial,denNow/denPrev),scale(cur,(-rnum)**BigInt(N)));denPrev=denNow;
 const vals=[];
 for(let i=0;i<5;i++){
  const h=4-i;
  if(N>=h)ck(valuation(content(cur[i]),2n)>=h,'row divisibility');
  if(N>=h+1){
   ck(cur[i].every((v,j)=>mod(v/(k**BigInt(h)),2n)===mod(R[4][j],2n)),'row leading parity');
   ck(valuation(content(cur[i]),2n)===h,'exact row valuation');
  }
  if(N>=6){
   ck(valuation(partial[i][0],2n)===h,'partial sum exact content lower witness');
   ck(valuation(content(partial[i]),2n)===h,'partial sum exact content');
  }
  vals.push(valuation(den,2n)-valuation(content(cur[i]),2n));
 }
 if([6,20,60,100].includes(N))results.push({order:N,binaryDenominatorExponents:vals});
}
ck(8n*rnum>rden,'exponential barrier');
return {status:'PASS',checks,maxOrder,results};
}
console.log(JSON.stringify(audit(),null,2));
