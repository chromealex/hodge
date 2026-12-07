import {S,floor,ceil,mul,expBound,leg,coefficients,fixedFloat,intervalProduct} from "./analytic.mjs";
import {cmTable,createWorkspace} from "./analytic-wide.mjs";

function prepareTable(limit){return {limit,primes:cmTable(limit)}}

function oddCoefficients(n,M,table){
 if(!Number.isSafeInteger(M)||M<1||M>2400000||table.limit<M)throw Error("incomplete coefficient table");
 const a=new Int32Array(Math.floor((M+1)/2));a[0]=1;
 for(const [p,b] of table.primes){
  if(p>M)break;if(n%p===0)continue;
  const c=b===0?0:b*leg(n,p);
  for(let q=p,v=c,w=1;q<=M;q*=p){
   if(v)for(let j=1;j*q<=M;j+=2)if(j%p!==0){
    const t=a[(j-1)/2]*v;if(Math.abs(t)>2*j*q||!Number.isSafeInteger(t))throw Error("coefficient overflow");
    a[(j*q-1)/2]=t
   }
   [v,w]=[c*v-p*w,v];
  }
 }return a
}

function oddPolynomial(a,M,ql,qh){
 if(ql<0n||qh>=S||ql>qh||qh-ql>1n<<24n)throw Error("exponential enclosure");
 const q=Number(ql>>24n)/2**48,r=q*q;
 let v=0;for(let i=Math.floor((M-1)/2);i>=0;i--)v=v*r+a[i];v*=q;
 const [lo,hi]=fixedFloat(v),d=S-qh,err=ceil((S>>44n)*S**3n,d**3n)+1n;
 return [lo-err,hi+err]
}

function derivativeOdd(n,table,ws,K=32){
 if(!Number.isInteger(n)||n<1||n>100000||![1,2,3].includes(n%8)||!Number.isInteger(K)||K<32||K>256||K%2)throw Error("unsupported range");
 const {pi,sqrt2,weights}=ws,N=BigInt(n),kk=BigInt(K),M0=24*n;
 const c=n%2?[floor(pi[0]*S,2n*N*sqrt2[1]),ceil(pi[1]*S,2n*N*sqrt2[0])]:[floor(pi[0],2n*N),ceil(pi[1],2n*N)];
 if(c[0]*N<=S)throw Error("c lower bound");
 const a=oddCoefficients(n,M0,table);
 let lower=0n,upper=0n,T=1,panels=0;
 for(let A=1;A<64*n;A*=2){
  T=2*A;const M=Math.ceil(M0/A),aa=BigInt(A),W=weights(K,panels);
  let xl=floor(c[0]*aa,kk),xh=ceil(c[1]*aa,kk),jump=0;
  while(xh>2n*S){xl=floor(xl,2n);xh=ceil(xh,2n);jump++}
  let ql=expBound(xh)[0],qh=expBound(xl)[1];
  while(jump--){ql=mul(ql,ql);qh=mul(qh,qh,true)}
  let el=S,eu=S;
  for(let j=0;j<K;j++){el=mul(el,ql);eu=mul(eu,qh,true)}
  let il=0n,iu=0n;
  for(let j=0;j<=K;j++){
   const [l,h]=intervalProduct(oddPolynomial(a,M,el,eu),W[j]),w=BigInt(j===0||j===K?1:j%2?4:2);
   il+=w*l;iu+=w*h;el=mul(el,ql);eu=mul(eu,qh,true)
  }
  lower+=floor(aa*il,3n*kk);upper+=ceil(aa*iu,3n*kk);panels++
 }
 const quadrature=ceil(8n*7036n*N*N*S,180n*kk**4n),tail=ceil(600n*N*N*S,1n<<34n)+ceil(N*N*S,1n<<47n),err=quadrature+tail;
 return {n,K,panels,T,terms:M0,lower:floor(lower-err,S).toString(),upper:ceil(upper+err,S).toString(),positive:lower>err}
}

function adaptiveOdd(n,table,ws){
 let r;for(const K of [32,64,128,256]){r=derivativeOdd(n,table,ws,K);if(r.positive)return r}return r
}

function overlap(a,b){return BigInt(a.lower)<=BigInt(b.upper)&&BigInt(b.lower)<=BigInt(a.upper)}

function selftest(){
 const table=prepareTable(10000),cases=[1,2,5,6,34,41,995,99991];
 for(const n of cases){
  const dense=coefficients(n,10000,table.primes),odd=oddCoefficients(n,10000,table);
  for(let m=1;m<=10000;m++)if(dense[m]!==((m%2)?odd[(m-1)/2]:0))throw Error("compressed coefficient mismatch "+n+" "+m)
 }
 const a=Int32Array.from([2,-3,6]),q=S/2n;
 // 2q-3q^3+6q^5=13/16 at q=1/2.
 const [lo,hi]=oddPolynomial(a,5,q,q),exact=13n*S/16n;
 if(lo>exact||hi<exact)throw Error("Horner oracle");
 return true
}

function batch(s20,s19,s5,minN,maxN){
 if(!Number.isInteger(minN)||!Number.isInteger(maxN)||minN<1||maxN<minN||maxN>100000)throw Error("invalid batch bounds");
 const prior=new Map(s19.rows.filter(r=>r.positive).map(r=>[r.n,r]));
 const earlier=new Map(s5.rows.filter(r=>r.positive).map(r=>[r.n,r]));
 const ns=s20.rows.filter(r=>r.rank===2&&!prior.has(r.n)&&r.n>=minN&&r.n<=maxN).map(r=>r.n);
 if(!ns.length)throw Error("empty selection");
 const table=prepareTable(24*Math.max(...ns,995)),ws=createWorkspace(),checks=[];
 for(const n of [34,41,65,995]){
  const r=adaptiveOdd(n,table,ws);
  if(!r.positive||!overlap(r,prior.get(n))||!overlap(r,earlier.get(n)))throw Error("old interval mismatch "+n);
  checks.push(r)
 }
 const rows=ns.map(n=>adaptiveOdd(n,table,ws));
 return {summary:{minN,maxN,newSelected:ns.length,newCertified:rows.filter(r=>r.positive).length,unresolved:rows.filter(r=>!r.positive).map(r=>r.n),oldIntervalsRechecked:checks.length},checks,rows}
}

export {prepareTable,oddCoefficients,oddPolynomial,derivativeOdd,adaptiveOdd,overlap,selftest,batch};
