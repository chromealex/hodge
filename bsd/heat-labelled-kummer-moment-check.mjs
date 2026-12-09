// Exhaustive truncated Smith-minor moment check. Finite Haar model, not an actual-prime experiment.
function verify(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 const f=(a,b=1n)=>{let g=gcd(a<0n?-a:a,b);return[a/g,b/g]};
 const add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 const str=a=>a.map(String);
 const results=[];
 for(let p of [3,5])for(let n of [1,2])for(let r of [1,2]){
  let q=p**n,phi=(p-1)*p**(n-1),rows=[];
  for(let i=0;i<q**r;i++){let x=i%q,y=r===2?Math.floor(i/q):0;rows.push([x,y])}
  const v=x=>{if(x===0)return 2*n;let k=0;while(x%p===0){x/=p;k++}return k};
  const weights=Array.from({length:n+1},(_,a)=>a===0?(p-2)*p**(n-1):a===n?1:(p-1)*p**(n-1-a));
  ok(weights.reduce((a,b)=>a+b,0)===phi,"valuation weights");
  let sum=0,single=0;
  for(let u of rows){
   let m=Math.min(n,v(u[0]),r===2?v(u[1]):n);
   for(let a=0;a<=n;a++)single+=weights[a]*Math.min(a,m);
   for(let w of rows){
    let k=Math.min(n,v(w[0]),r===2?v(w[1]):n),det=r===2?v(u[0]*w[1]-u[1]*w[0]):2*n;
    for(let a=0;a<=n;a++)for(let b=0;b<=n;b++){
     let len=Math.min(a+b,a+k,b+m,det);
     sum+=weights[a]*weights[b]*len;
    }
   }
  }
  ok(Number.isSafeInteger(sum)&&Number.isSafeInteger(single),"exact enumeration");
  const actual=f(BigInt(sum),BigInt(phi)**2n*BigInt(q)**BigInt(2*r)),actualOne=f(BigInt(single),BigInt(phi)*BigInt(q)**BigInt(r));
  let P=BigInt(p),R=BigInt(r),s=f(0n),e=f(0n);
  for(let k=1;k<=n;k++){
   let K=BigInt(k),tail=f(1n,(P-1n)*P**(K-1n));
   s=add(s,mul(tail,f(1n,P**(R*K))));
   let T=f(0n);
   for(let j=0;j<=n-k;j++)T=add(T,f(P**R-1n,P**(R+BigInt(j)*(R+1n))));
   let d=f(P-1n,(P**R-1n)*P**((R-1n)*(K-1n))),t=mul(tail,T);
   e=add(e,mul(mul(t,t),d));
  }
  let predicted=add(mul(f(2n),s),e);
  ok(eq(actual,predicted)&&eq(actualOne,s),"Smith minor moment identity");
  results.push({p,n,r,matrices:rows.length**2,splitMean:str(actual),inertMean:str(actualOne)});
 }
 const limits=[5n,13n].map(P=>{let s=f(P,(P-1n)*(P**3n-1n)),e=f(P**5n*(P+1n),(P**3n-1n)**3n),all=mul(f(1n,2n),add(mul(f(3n),s),e));return{p:String(P),split:str(add(mul(f(2n),s),e)),inert:str(s),all:str(all),decimal:Number(all[0])/Number(all[1])}});
 return {status:"PASS",results,limits};
}
console.log(JSON.stringify(verify(),null,2));
