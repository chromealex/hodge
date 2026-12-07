import {S,floor,ceil,mul,constants,expBound,logBound,leg,coefficients,fixedFloat,intervalProduct} from "./analytic.mjs";

function cmTable(M){
 if(!Number.isSafeInteger(M)||M<2||M>3200000)throw Error("table range");
 const composite=new Uint8Array(M+1),traces=new Int32Array(M+1);
 for(let p=2;p*p<=M;p++)if(!composite[p])for(let j=p*p;j<=M;j+=p)composite[j]=1;
 for(let a=1;a*a+4<=M;a+=2)for(let b=2;a*a+b*b<=M;b+=2){
  const p=a*a+b*b;if(composite[p])continue;
  const t=(a+b)%4===1?2*a:-2*a;
  if(traces[p]!==0)throw Error("nonunique prime representation");
  traces[p]=t;
 }
 const table=[];
 for(let p=3;p<=M;p+=2)if(!composite[p]){
  if((p%4===1)!==(traces[p]!==0)||traces[p]**2>4*p)throw Error("invalid CM trace "+p);
  table.push([p,traces[p]]);
 }
 return table
}

function countTrace(n,p){
 const sq=new Uint8Array(p);for(let y=1;y<p;y++)sq[y*y%p]=1;
 let ap=0;for(let x=0;x<p;x++){const f=((x*x%p*x-(n*n%p)*x)%p+p)%p;if(f)ap+=sq[f]?-1:1}
 return ap
}

function widePolynomial(a,M,ql,qh){
 if(ql<0n||qh>=S||ql>qh||qh-ql>1n<<24n)throw Error("wide exponential enclosure");
 const q=Number(ql>>24n)/2**48;
 let v=0;
 for(let j=M;j>=1;j--)v=(v+a[j])*q;
 // See handoff: Horner rounding and input perturbation combined.
 const [l,h]=fixedFloat(v),d=S-qh;
 const err=ceil((S>>44n)*S**3n,d**3n)+1n;
 return [l-err,h+err];
}

function createWorkspace(){
 const {pi,sqrt2}=constants(),l2=logBound(2n,1n),cache=new Map();
 function weights(K,panel){
  const id=K+"/"+panel;if(cache.has(id))return cache.get(id);
  const kk=BigInt(K),p=BigInt(panel),rows=[];
  for(let j=0;j<=K;j++){
   const lg=logBound(BigInt(K+j),kk);
   lg[0]+=p*l2[0];lg[1]+=p*l2[1];
   rows.push([mul(lg[0],lg[0]),mul(lg[1],lg[1],true)])
  }
  cache.set(id,rows);return rows
 }
 return {pi,sqrt2,weights}
}

function wideDerivative(n,table,ws,K=32){
 if(!Number.isInteger(n)||n<1||n>100000||![1,2,3].includes(n%8)||!Number.isInteger(K)||K<32||K>256||K%2)throw Error("unsupported range");
 const {pi,sqrt2,weights}=ws,N=BigInt(n),kk=BigInt(K),M0=32*n;
 if(!table.length||table[table.length-1][0]<M0-256)throw Error("incomplete prime table");
 const c=n%2?[floor(pi[0]*S,2n*N*sqrt2[1]),ceil(pi[1]*S,2n*N*sqrt2[0])]:[floor(pi[0],2n*N),ceil(pi[1],2n*N)];
 if(c[0]*N<=S)throw Error("c lower bound");
 const a=coefficients(n,M0,table);
 let lower=0n,upper=0n,T=1,panels=0;
 for(let A=1;A<64*n;A*=2){
  T=2*A;const M=Math.ceil(M0/A),aa=BigInt(A),W=weights(K,panels);
  const xl=floor(c[0]*aa,kk),xh=ceil(c[1]*aa,kk);
  // A<64n and c<1.6/n; for K=32 the exponent can exceed 2.
  // Halve it until the Taylor enclosure applies, then square outward.
  let xl0=xl,xh0=xh,jump=0;
  while(xh0>2n*S){xl0=floor(xl0,2n);xh0=ceil(xh0,2n);jump++}
  let ql=expBound(xh0)[0],qh=expBound(xl0)[1];
  while(jump--){ql=mul(ql,ql);qh=mul(qh,qh,true)}
  let el=S,eu=S;
  for(let j=0;j<K;j++){el=mul(el,ql);eu=mul(eu,qh,true)}
  let il=0n,iu=0n;
  for(let j=0;j<=K;j++){
   const [l,h]=intervalProduct(widePolynomial(a,M,el,eu),W[j]),w=BigInt(j===0||j===K?1:j%2?4:2);
   il+=w*l;iu+=w*h;el=mul(el,ql);eu=mul(eu,qh,true)
  }
  lower+=floor(aa*il,3n*kk);upper+=ceil(aa*iu,3n*kk);panels++
 }
 const quadrature=ceil(8n*7036n*N*N*S,180n*kk**4n),tail=ceil(384n*N*N*S,1n<<34n)+ceil(N*N*S,1n<<47n),err=quadrature+tail;
 return {n,K,panels,T,terms:M0,lower:floor(lower-err,S).toString(),upper:ceil(upper+err,S).toString(),positive:lower>err}
}

function adaptive(n,table,ws){
 let r;for(const K of [32,64,128,256]){r=wideDerivative(n,table,ws,K);if(r.positive)return r}
 return r
}

function test(){
 const table=cmTable(10000);
 for(const [p,b] of table)if(b!==countTrace(1,p))throw Error("CM table mismatch "+p);
 for(const n of [5,34,41,995])for(const [p,b] of table){if(p>251)break;if(n%p&&b*leg(n,p)!==countTrace(n,p))throw Error("twist mismatch")}
 const a=Int32Array.from([0,2,-3,6]),q=S/2n;
 const [lo,hi]=widePolynomial(a,3,q,q);
 // 2*(1/2)-3*(1/2)^2+6*(1/2)^3 = 1.
 if(lo>S||hi<S)throw Error("polynomial enclosure");
 return true
}

function batch(s18,s5,limit){
 const ns=s18.rows.filter(r=>r.rank===2&&r.n<=limit).map(r=>r.n);
 if(!ns.length)throw Error("empty selection");
 const table=cmTable(32*Math.max(...ns)),ws=createWorkspace(),prior=new Map(s5.rows.map(r=>[r.n,r])),rows=[];
 for(const n of ns){
  const r=adaptive(n,table,ws);
  if(prior.has(n)){
   const old=prior.get(n);
   if(!r.positive||BigInt(r.lower)>BigInt(old.upper)||BigInt(old.lower)>BigInt(r.upper))throw Error("Stage 05 enclosure mismatch "+n)
  }
  rows.push(r)
 }
 const certified=rows.filter(r=>r.positive),existing=certified.filter(r=>prior.has(r.n)).length;
 return {summary:{parameterLimit:limit,selectedRankTwoCurves:ns.length,certifiedEqualRanks:certified.length,previousCertificatesRechecked:existing,newEqualRankCertificates:certified.length-existing,unresolved:rows.filter(r=>!r.positive).map(r=>r.n)},rows}
}

export {cmTable,wideDerivative,adaptive,createWorkspace,test,batch};
