// Exact rational algebraic checks, not a prime-distribution or BSD proof.
function verify(){
 const gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a);
 const f=(a,b=1n)=>{if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
 const add=(a,b)=>f(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);
 const mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]);
 const neg=a=>[-a[0],a[1]], sub=(a,b)=>add(a,neg(b));
 const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 const ok=(x,m)=>{if(!x)throw Error(m)};
 const bin=(n,k)=>{let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n-i+1)/BigInt(i);return b};
 const moments=Array.from({length:11},(_,j)=>j%2?f(0n):f(bin(j,j/2)));
 const integral=cs=>cs.reduce((s,c,j)=>add(s,mul(f(BigInt(c)),moments[j])),f(0n));
 const out=[];
 for(const p of [5n,13n,17n])for(const r of [0n,1n,2n]){
  let I,S;
  if(r===0n){I=f(p,(p-1n)**2n);S=mul(f(2n),I)}
  else{I=f(p,(p-1n)*(p**(r+1n)-1n));let e=f(p**(r+3n)*(p**r-1n),(p-1n)*(p**(r+1n)-1n)**3n);S=add(mul(f(2n),I),e)}
  const mixed=cs=>mul(f(1n,2n),add(mul(S,integral(cs)),mul(I,f(BigInt(cs[0]??0)))));
  const mu=mixed([1]), first=mixed([0,1]),second=mixed([0,0,1]);
  ok(eq(first,f(0n)),"odd moment");
  ok(eq(second,S),"second moment");
  const quadratic=mul(f(1n,2n),mixed([2,0,-1]));
  ok(eq(quadratic,mul(f(1n,2n),I)),"Euler quadratic");
  const cov=sub(second,mu);ok(eq(cov,mul(f(1n,2n),sub(S,I))),"covariance");
  ok(eq(mixed([-2,0,1]),neg(I)),"centered second Fourier mode");
  out.push({p:String(p),r:String(r),split:S.map(String),inert:I.map(String),mean:mu.map(String),covariance:cov.map(String),eulerQuadratic:quadratic.map(String)});
 }
 return {status:"PASS",configurations:out.length,checks:out.length*5,results:out};
}
console.log(JSON.stringify(verify(),null,2));
