// Exact local profiles and residue identities; not global class computations.
function verifyAR71(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const lcm=(a,b)=>a/gcd(a,b)*b;
 const ord=(q,s)=>{let f=1,x=q%s;while(x!==1){x=x*q%s;f++}return f};
 const result=[];let ringChecks=0,projectionChecks=0,profileChecks=0,nonpowerChecks=0,idealResidueChecks=0;
 for(const [p,r,q] of [[3,5,7],[3,5,11],[3,5,13],[3,7,5],[3,7,11],[3,13,11],[3,17,11],[5,7,3],[5,7,11],[5,13,11],[7,13,11],[3,5,31]]){
  const n=p*r,Q=BigInt(q),M=Q*Q,f=lcm(ord(q,p),ord(q,r)),E=Q**BigInt(f)-1n;
  const one=Array(n).fill(0n);one[0]=1n;
  const scale=(a,c,m=M)=>a.map(v=>mod(v*c,m));
  const add=(a,b,m=M)=>a.map((v,i)=>mod(v+b[i],m));
  const sub=(a,b,m=M)=>a.map((v,i)=>mod(v-b[i],m));
  const mul=(a,b,m=M)=>{let c=Array(n).fill(0n);for(let i=0;i<n;i++)if(a[i])for(let j=0;j<n;j++)if(b[j])c[(i+j)%n]=mod(c[(i+j)%n]+a[i]*b[j],m);return c};
  const pow=(a,k)=>{let b=one;while(k){if(k%2n)b=mul(a,b);a=mul(a,a);k/=2n}return b};
  const mon=i=>{const a=Array(n).fill(0n);a[mod(i,n)]=1n;return a};
  const eq=(a,b,m=Q)=>a.every((x,i)=>mod(x-b[i],m)===0n);
  let ni=1n;while(mod(ni*BigInt(n),M)!==1n)ni++;
  const e=Array(n).fill(ni);
  const W=add(sub(one,mon(1)),e);
  assert(eq(mul(e,e),e,M)&&eq(mul(e,W),e,M),"idempotent");ringChecks+=2;
  const inv=a=>a.map((_,i)=>a[(n-i)%n]);
  const ratio=add(scale(mon(-1),-1n),scale(e,2n));
  assert(eq(inv(W),mul(ratio,W),M)&&eq(pow(ratio,BigInt(2*n)),one,M),"inversion");ringChecks+=2;
  const log=a=>pow(a,E).map((x,i)=>{const v=x-one[i];assert(v%Q===0n,"unit log");return mod(v/Q,Q)});
  const w=log(W),tr=a=>mod(BigInt(n)*a[0],Q);
  assert(eq(w,inv(w)),"even");ringChecks++;
  const v0=sub(w,scale(e,tr(w),Q),Q);
  const v1=sub(one,scale(e,BigInt(n),Q),Q);
  const Pp=a=>a.map((x,i)=>i%r===0?mod(x,Q):0n);
  const Pr=a=>a.map((x,i)=>i%p===0?mod(x,Q):0n);
  const Pm=a=>a.map((x,i)=>i%p!==0&&i%r!==0?mod(x,Q):0n);
  const phi=a=>{let b=Array(n).fill(0n);for(let i=0;i<n;i++)b[(i*q)%n]=mod(a[i],Q);return b};
  let H=Array(n).fill(0n);for(let i=1;i<q;i++){let b=1n;while(mod(BigInt(i)*b,Q)!==1n)b++;H[i%n]=mod(H[i%n]+b,Q)}
  const den=sub(one,mon(q),Q);
  assert(eq(mul(den,phi(w),Q),scale(H,-1n,Q)),"finite log");ringChecks++;
  let mixedZero=0;
  for(let a=0;a<q;a++){
   const L=add(v0,scale(v1,BigInt(a),Q),Q);
   assert(tr(L)===0n&&eq(L,inv(L)),"trace even");profileChecks+=2;
   assert(eq(mul(den,phi(L),Q),sub(scale(den,BigInt(a),Q),H,Q)),"affine defect");profileChecks++;
   assert(eq(add(add(Pp(L),Pr(L),Q),Pm(L),Q),L),"projection decomposition");projectionChecks++;
   assert(eq(Pp(Pm(L)),Array(n).fill(0n))&&eq(Pr(Pm(L)),Array(n).fill(0n)),"relative norms vanish");projectionChecks+=2;
   const R=1n-Q*BigInt(a),U=scale(W,R);
   const initial=log(U);
   const adj=mul(U,add(one,scale(e,Q*tr(initial))));
   assert(eq(log(adj),L),"normalized unit profile");profileChecks++;
   if(Pm(L).every(x=>x===0n))mixedZero++;
   nonpowerChecks++;
  }
  if(q<n)assert(mixedZero===0,"mixed affine line misses zero");
  let dim=0;for(let i=1;i<n;i++)if(i<n-i&&i%p&&i%r){dim++;assert(v1[i]===Q-1n,"mixed slope");projectionChecks++}
  assert(dim===(p-1)*(r-1)/2,"mixed dimension");projectionChecks++;
  let witness=null;
  for(let i=1;i<q&&i<n;i++)if(i%p&&i%r&&mod(i-q,p)&&mod(i-q,r)){witness=i;break}
  result.push({p,r,q,N:n,localFrobeniusDegree:f,mixedEvenDimension:dim,mixedZero,witness,mixedIntercept:Pm(v0).map(Number),mixedSlope:Pm(v1).map(Number)});
  for(const l of [2,3,5,7,11,13,17,19])if(l!==p&&l!==r){
   const sp=(a,k)=>{let b=1;while(k){if(k%2)b=b*a%l;a=a*a%l;k=Math.floor(k/2)}return b};
   for(let z=1;z<l;z++){
    const C=sp(z,p),A=sp(z,r);
    const roots=Array.from({length:l-1},(_,i)=>i+1).filter(t=>sp(t,p)===C&&sp(t,r)===A);
    assert(roots.length===1&&roots[0]===z,"common root unique");idealResidueChecks++;
   }
  }
 }
 return {status:"PASS_EXACT_MIXED_PROFILE",ringChecks,projectionChecks,profileChecks,nonpowerChecks,idealResidueChecks,result};
}
console.log(JSON.stringify(verifyAR71(),null,2));
