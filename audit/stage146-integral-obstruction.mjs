// Stage 146: exact checks of multinomial valuations, minimal base-series denominators and shifted Legendre norms.
// This does not decide the rationality of special values or exclude arbitrary Padé methods.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},lcm=(a,b)=>a/gcd(a,b)*b;
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d);
const C=(n,k)=>{let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n+1-i)/BigInt(i);return r};
function vp(n,p){let v=0;while(n%p===0n){n/=p;v++}return v}
function leg(n,p){let s=0;while(n){n/=p;s+=Number(n)}return s}
function logp(n,p){let r=0;while(n>=p){n/=p;r++}return r}
let coeff=1n,checks=0;
const bases=[{M:198n,primes:[2n,3n,11n],den:1n},{M:60n,primes:[2n,3n,5n],den:1n}];
const snapshots=[];
for(let n=1;n<=128;n++){
 const N=BigInt(n),numer=Array.from({length:6},(_,i)=>6n*(N-1n)+BigInt(i+1)).reduce((a,b)=>a*b,1n),d=N**6n;
 ck(coeff*numer%d===0n,"multinomial recurrence");coeff=coeff*numer/d;
 for(const p of [2n,3n,5n,11n]){
  let v=vp(coeff,p);
  ck(v===leg(6n*N,p)-6*leg(N,p)&&v<=5*logp(6n*N,p),"valuation bound");checks++;
 }
 for(const r of bases){
  const upper=r.M**(3n*N),den=upper/gcd(upper,coeff);
  r.den=lcm(r.den,den);
  ck(upper%r.den===0n&&r.den*(6n*N)**15n>=upper,"common denominator bounds");checks++;
 }
 if([1,16,64,128].includes(n))snapshots.push({n,denominatorDigits:bases.map(r=>r.den.toString().length)});
}
let orthogonalChecks=0;
for(let n=0;n<=12;n++){
 const p=Array.from({length:n+1},(_,k)=>BigInt((n-k)%2?-1:1)*C(n,k)*C(n+k,k));
 ck(p[n]===C(2*n,n),"Legendre leading coefficient");
 for(let j=0;j<n;j++){
  const m=p.reduce((s,v,k)=>add(s,Q(v,k+j+1)),Q(0));
  ck(m[0]===0n,"orthogonality");orthogonalChecks++;
 }
 const norm=p.reduce((s,v,i)=>p.reduce((t,w,j)=>add(t,Q(v*w,i+j+1)),s),Q(0));
 ck(norm[0]===1n&&norm[1]===BigInt(2*n+1),"Legendre norm");orthogonalChecks++;
 ck(C(2*n,n)<=4n**BigInt(n),"binomial bound");
}
ck(8n*31n**4n>7n*32n**4n,"product density cutoff");
const intervalFactors=[8n,27n].map(a=>{const [n,d]=Q(3n*a,16n);ck(n>d,"growth factor >1");return {numerator:a.toString(),base:`${n}/${d}`,squaredBase:Q(n*n,d*d).map(String).join("/")};});
return {status:"PASS",valuationAndDenominatorChecks:checks,orthogonalChecks,snapshots,intervalFactors};
}
console.log(JSON.stringify(audit(),null,2));
