// AR55 exact BigInt checks of fixed-core ratio template and local lifting. No class groups.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 let lifts=0,scaleChecks=0,scopeChecks=0;
 const summaries=[];
 for(const [A,C,p,r,q] of [[2,3,3,5,7],[2,3,3,5,11],[3,2,3,5,17],[2,5,3,7,11],[3,7,5,7,13]]){
  const Q=BigInt(q),M=Q*Q,N=BigInt(p*r),mod=(x,m)=>(x%m+m)%m;
  const pow=(a,n,m)=>{let b=1n;a=mod(a,m);while(n){if(n%2n)b=b*a%m;a=a*a%m;n/=2n}return b};
  const F=t=>mod(pow(BigInt(C),BigInt(r),M)-pow(BigInt(A),BigInt(p),M)*pow(t,N,M),M);
  let rows=0,skips=0;
  for(let t=1n;t<M;t++)if(t%Q){
   const f=F(t);assert(F(t+M)===f,"period");scopeChecks++;
   if(f%Q===0n){skips++;continue}rows++;
   for(let v=1n;v<Q;v++){
    const target=pow(mod(pow(v,N,Q)*f,Q),Q,M);
    let count=0;for(let j=0n;j<Q;j++){let c=v+Q*j;if(mod(pow(c,N,M)*f,M)===target)count++}
    assert(count===1,"unique c lift for each ratio");lifts++;
   }
   for(let c=1n;c<Q;c++){
    const a=mod(t*c,M);
    assert(mod(pow(BigInt(C),BigInt(r),M)*pow(c,N,M)-pow(BigInt(A),BigInt(p),M)*pow(a,N,M),M)===mod(pow(c,N,M)*f,M),"scale factor");
    scaleChecks++;
   }
  }
  assert(rows+skips===q*(q-1),"row count");summaries.push({A,C,p,r,q,rows,skips});
 }
 return {status:"PASS",lifts,scaleChecks,scopeChecks,summaries};
}
console.log(JSON.stringify(verify(),null,2));
