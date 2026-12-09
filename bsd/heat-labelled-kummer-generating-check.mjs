// Exact truncated probability generating polynomials by independent Smith-minor enumeration. Not a prime-angle experiment.
function verify(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 const abs=a=>a<0n?-a:a;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
 function f(a,b=1n){ok(b>0n,"denominator");let g=gcd(a,b);return[a/g,b/g]}
 const add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],pow=(x,k)=>x**BigInt(k),str=x=>x.map(String);
 const results=[];
 for(let p of [3,5])for(let n of [1,2])for(let r of [1,2]){
  const q=p**n,phi=(p-1)*p**(n-1),count=q**r,rows=Array.from({length:count},(_,i)=>[i%q,r===2?Math.floor(i/q):0]);
  const v=x=>{if(x===0)return 2*n;let k=0;while(x%p===0){x/=p;k++}return k};
  const W=Array.from({length:n+1},(_,a)=>a===0?(p-2)*p**(n-1):a===n?1:(p-1)*p**(n-1-a));
  ok(W.reduce((a,b)=>a+b,0)===phi,"valuation weights");
  let hist=Array(2*n+1).fill(0),cyc=Array(n+1).fill(0);
  for(let U of rows){
   let m=Math.min(n,v(U[0]),r===2?v(U[1]):n);
   for(let a=0;a<=n;a++)cyc[Math.min(a,m)]+=W[a];
   for(let V of rows){
    let h=Math.min(n,v(V[0]),r===2?v(V[1]):n),det=r===2?v(U[0]*V[1]-U[1]*V[0]):2*n;
    for(let a=0;a<=n;a++)for(let b=0;b<=n;b++)hist[Math.min(a+b,a+h,b+m,det)]+=W[a]*W[b];
   }
  }
  const total=BigInt(phi)**2n*BigInt(count)**2n,totalC=BigInt(phi)*BigInt(count);
  ok(hist.every(Number.isSafeInteger)&&BigInt(hist.reduce((a,b)=>a+b,0))===total,"total split mass");
  ok(cyc.every(Number.isSafeInteger)&&BigInt(cyc.reduce((a,b)=>a+b,0))===totalC,"total inert mass");
  let P=BigInt(p),R=BigInt(r);
  for(let Z=0n;Z<=BigInt(2*n);Z++){
   let A=f(1n),extra=f(0n);
   for(let k=1;k<=n;k++){
    let K=BigInt(k),tail=f(1n,(P-1n)*P**(K-1n));
    let w=f(pow(Z,k-1)*(Z-1n));
    A=add(A,mul(w,mul(tail,f(1n,P**(R*K)))));
    let B=f(0n);for(let j=0;j<=n-k;j++)B=add(B,f((P**R-1n)*pow(Z,j),P**(R+BigInt(j)*(R+1n))));
    B=mul(tail,B);
    let dep=f(P-1n,(P**R-1n)*P**((R-1n)*(K-1n)));
    extra=add(extra,mul(w,mul(mul(B,B),dep)));
   }
   let S=add(mul(A,A),extra),actual=f(hist.reduce((s,v,i)=>s+BigInt(v)*pow(Z,i),0n),total),actualC=f(cyc.reduce((s,v,i)=>s+BigInt(v)*pow(Z,i),0n),totalC);
   ok(eq(S,actual)&&eq(A,actualC),"truncated generating polynomial identity");
  }
  results.push({p,n,r,matrices:count**2,exactPolynomialEvaluations:2*n+1,splitHistogram:hist.map(String),splitDenominator:String(total),inertHistogram:cyc.map(String),inertDenominator:String(totalC)});
 }
 const limits=[5n,13n].map(P=>{let s=f(P,(P-1n)*(P**3n-1n)),e=f(P**5n*(P+1n),(P**3n-1n)**3n),cov=mul(f(1n,2n),add(s,e)),zeroA=f((P-1n)*P**2n-1n,(P-1n)*P**2n),zeroS=add(mul(zeroA,zeroA),f(-(P**2n-1n),(P-1n)*P**4n)),zeroFull=mul(f(1n,2n),add(zeroA,zeroS));return{p:String(P),zeroInert:str(zeroA),zeroSplit:str(zeroS),zeroFull:str(zeroFull),covarianceNormalizedTraceSquared:str(cov)}});
 return {status:"PASS",results,limits};
}
console.log(JSON.stringify(verify(),null,2));
