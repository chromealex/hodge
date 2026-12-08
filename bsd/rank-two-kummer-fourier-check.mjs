// Exact additive Fourier checks on invertible 2x2 matrices; no analytic nonvanishing claims.
function verify(){
 const ok=(x,m)=>{if(!x)throw Error(m)};
 return {status:"PASS",rows:[5,13].map(p=>{
  const mod=x=>(x%p+p)%p;
  const matrices=[];for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let d=0;d<p;d++)if(mod(a*d-b*c))matrices.push([a,b,c,d]);
  let reps=[[0,0,0,0],[1,0,0,0],[1,0,0,1]];
  let sums=reps.map(B=>{
   let counts=Array(p).fill(0);
   for(let X of matrices)counts[mod(X.reduce((s,x,j)=>s+x*B[j],0))]++;
   ok(counts.slice(1).every(x=>x===counts[1]),"equal nonzero additive counts");
   return {counts,fourierSum:counts[0]-counts[1]};
  });
  ok(sums[0].fourierSum===(p*p-1)*(p*p-p),"rank0");
  ok(sums[1].fourierSum===-p*(p-1)&&sums[2].fourierSum===p,"nonzero rank Fourier");
  let orbits=[1,p*p-1,p*p-1,p*p-1];
  // dual row-support: two nonzero rows independent or dependent
  let rank1orbits=2*(p+1)+(p+1)**2-(p+1),rank2orbits=p*(p+1);
  let numIrreps=[(p-1)**2,rank1orbits,rank2orbits];
  // rank1 with single nonzero row has stabilizer size p-1, two nonzero dependent rows have trivial stabilizer.
  const actualRank1=2*(p+1)*(p-1)+(p+1);
  const actualRank2=p*(p+1);
  const dimSquare=(p-1)**2+2*(p+1)*(p-1)*(p-1)**2+(p+1)*(p-1)**4+actualRank2*(p-1)**4;
  ok(dimSquare===p**4*(p-1)**2,"irreducible degree sum");
  return {p,invertibleMatrices:matrices.length,fourierSums:sums,irreducibleCounts:[(p-1)**2,actualRank1,actualRank2],dimensionSquareSum:dimSquare};
 })};
}
console.log(JSON.stringify(verify(),null,2));
