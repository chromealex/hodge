// Replay explicit rank certificates and split character identity. No analytic ranks asserted.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 function factors(n){let out=[];for(let p=2;p*p<=n;p++){let k=0;while(n%p===0){n/=p;k++}if(k)out.push([p,k])}if(n>1)out.push([n,1]);return out}
 const sf=n=>Math.sign(n)*factors(Math.abs(n)).reduce((r,[p,k])=>r*(k%2?p:1),1);
 function leg(a,p){a=(a%p+p)%p;assert(a!==0,"zero symbol");for(let t=1;t<p;t++)if(t*t%p===a)return 0;return 1}
 function mons(D){const ps=factors(D).map(x=>x[0]).filter(p=>p!==2),n=ps.length;let M=Array.from({length:2*n},()=>Array(2*n).fill(0));
  for(let i=0;i<n;i++){let u=leg(2,ps[i]);M[i][i]=u;M[n+i][n+i]=leg(-1,ps[i]);let sum=0;for(let j=0;j<n;j++)if(j!==i){let z=leg(ps[j],ps[i]);sum^=z;M[i][n+j]=M[n+j][i]=z}M[i][n+i]=M[n+i][i]=sum^u}
  let R=M.map(x=>x.slice()),r=0;for(let j=0;j<2*n;j++){let i=r;while(i<2*n&&!R[i][j])i++;if(i===2*n)continue;[R[i],R[r]]=[R[r],R[i]];for(let k=0;k<2*n;k++)if(k!==r&&R[k][j])for(let t=0;t<2*n;t++)R[k][t]^=R[r][t];r++}return {primes:ps,matrix:M.map(x=>x.join("")),rank:r,nullity:2*n-r};
 }
 const fixture=[[210,[[5,2],[6,1]]],[138,[[24,1],[25,2]]],[154,[[9,2],[18,7]]],[2530,[[23,22],[32,23]]]];
 const rows=fixture.map(([D,params])=>{
  assert(sf(D)===D&&D%8===2,"even squarefree");
  let pts=params.map(([m,n])=>{let N=m*n*(m*m-n*n),s=Math.round(Math.sqrt(N/D));assert(N===D*s*s,"triangle identity");
   const X=BigInt(D*m),U=BigInt(n),Y=BigInt(D)*BigInt(D)*BigInt(s),V=BigInt(n*n),DD=BigInt(D);
   assert(Y*Y*U**3n===V*V*(X**3n-DD*DD*X*U*U),"curve equation");
   return {m,n,s,x:[String(X),String(U)],y:[String(Y),String(V)],kummer:[sf(D*m*n),sf(D*(m-n)*n)]}
  });
  const vectors=[[-1,-D],[D,2],...pts.map(p=>p.kummer)];
  const primes=[...new Set(vectors.flatMap(v=>v.flatMap(x=>factors(Math.abs(x)).map(z=>z[0]))))];
  const encode=x=>factors(Math.abs(x)).reduce((r,[p,k])=>r^(k%2?1n<<BigInt(1+primes.indexOf(p)):0n),x<0?1n:0n);
  const enc=vectors.map(([x,y])=>encode(x)|(encode(y)<<BigInt(primes.length+1)));
  const seen=new Set();for(let i=0;i<16;i++){let x=0n;for(let j=0;j<4;j++)if(i>>j&1)x^=enc[j];seen.add(x)}
  assert(seen.size===16,"four independent Kummer images");
  const M=mons(D);assert(M.nullity===2,"Selmer upper bound");
  return {D,points:pts,kummerVectors:vectors,distinctKummerSums:seen.size,...M,exactRank:2,sha2PrimaryTrivial:true}
 });
 const d=[805,165];assert(sf(d[0])===d[0]&&sf(d[1])===d[1]&&sf(d[0]*d[1])!==1,"squareclass independence");
 assert([0,1,2,3].every((x,i)=>sf(210*(x&1?d[0]:1)*(x&2?d[1]:1))===rows[i].D),"cube identity");
 let checks=0,fibers=[];const parity=x=>{let v=0;while(x){v^=1;x&=x-1}return v};
 for(let b=1;b<=8;b++){const n=2**(b-1);for(let u=0;u<n;u++)for(let h=0;h<n;h++)for(let j=0;j<2;j++){assert(parity((u+n)&(h+j*n))===(parity(u&h)^j),"split character");checks++}fibers.push({b,oldCharacters:n-1,newCharacters:n,fiberAbelianDimension:2*n,totalDimension:2*(2*n-1)})}
 return {status:"PASS",squareclasses:d,rows,fibers,characterChecks:checks,arbitraryDimensionRationalConstruction:false};
}
console.log(JSON.stringify(verify(),null,2));
