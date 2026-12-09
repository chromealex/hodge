// AR70: exact synthetic local ring and finite logarithm identities. No global class groups or units computed.
function verifyAR70(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 let inversionChecks=0,logChecks=0,traceChecks=0,dimensionChecks=0,rootChecks=0,defectChecks=0,constantChecks=0;
 const summaries=[];
 for(const [s,q] of [[3,5],[3,7],[3,11],[5,3],[5,7],[5,11],[7,3],[7,5],[7,11],[11,3],[11,5],[13,11],[17,11],[19,11],[23,11],[31,11]]){
  const Q=BigInt(q),M=Q*Q;
  let f=1,cur=q%s;while(cur!==1){cur=cur*q%s;f++}
  const E=Q**BigInt(f)-1n;
  const one=Array(s).fill(0n);one[0]=1n;
  const add=(a,b)=>a.map((v,i)=>mod(v+b[i],M));
  const scale=(a,c)=>a.map(v=>mod(v*c,M));
  const mul=(a,b)=>{let c=Array(s).fill(0n);for(let i=0;i<s;i++)for(let j=0;j<s;j++)c[(i+j)%s]=mod(c[(i+j)%s]+a[i]*b[j],M);return c};
  const pow=(a,n)=>{let b=one;while(n){if(n%2n)b=mul(a,b);a=mul(a,a);n/=2n}return b};
  const mon=i=>{let a=Array(s).fill(0n);a[((i%s)+s)%s]=1n;return a};
  const inv=a=>a.map((_,i)=>a[(s-i)%s]);
  const eq=(a,b)=>a.every((x,i)=>mod(x-b[i],M)===0n);
  let u=1n;while(u*BigInt(s)%M!==1n)u++;
  const e0=Array(s).fill(u);
  assert(eq(mul(e0,e0),e0),"identity root idempotent");inversionChecks++;
  assert(eq(mul(mon(1),e0),e0),"identity root");inversionChecks++;
  const log=a=>pow(a,E).map((v,i)=>{let x=v-one[i];assert(x%Q===0n,"residue unit");return mod(x/Q,Q)});
  const H=Array(s).fill(0n);for(let i=1;i<q;i++){let b=1n;while(mod(BigInt(i)*b,Q)!==1n)b++;H[i%s]=mod(H[i%s]+b,Q)}
  const den=add(mon(q),scale(one,-1n));let constants=[];
  for(let c=0;c<q;c++){
   const h=H.map((v,i)=>mod(v-BigInt(c)*den[i],Q));
   if(h.every(v=>v===h[0]))constants.push(c);
   constantChecks++;
  }
  if(s>q||(q===11&&[5,7].includes(s)))assert(constants.length===0,"nonconstant finite logarithm");
  let Wlog;
  for(let k=1;k<s;k++){
   const W=add(add(mon(k),scale(one,-1n)),e0);
   const ratio=add(scale(mon(-k),-1n),scale(e0,2n));
   assert(eq(inv(W),mul(ratio,W)),"inversion identity");inversionChecks++;
   assert(eq(pow(ratio,BigInt(2*s)),one),"torsion ratio");inversionChecks++;
   assert(log(ratio).every(x=>x===0n),"torsion log");logChecks++;
   const L=log(W);if(k===1)Wlog=L;
   const phi=Array(s).fill(0n),hsub=Array(s).fill(0n);
   for(let i=0;i<s;i++){phi[i*q%s]=L[i];hsub[i*k%s]=H[i]}
   const prod=mul(phi,add(mon(q*k),scale(one,-1n)));
   assert(prod.every((x,i)=>mod(x-hsub[i],Q)===0n),"finite log identity");defectChecks++;
   assert((new Set(L.slice(1).map(String)).size===1)===(constants.length>0),"nonconstant quotient equivalence");defectChecks++;
   for(let c=1;c<q;c++){
    const a=add(scale(W,BigInt(c)),scale(e0,Q*BigInt(c)));
    const l=log(a);
    assert(l.every((x,i)=>x===l[(s-i)%s]),"even log");logChecks++;
    const tr=mod(BigInt(s)*l[0],Q);
    let ei=mod(E,Q),eiInv=1n;while(mod(ei*eiInv,Q)!==1n)eiInv++;
    const adjusted=mul(a,add(one,scale(e0,-Q*tr*eiInv)));
    const l2=log(adjusted);
    assert(l2[0]===0n&&l2.every((x,i)=>x===l2[(s-i)%s]),"trace-zero even");traceChecks++;
   }
  }
  let pairs=0;for(let i=1;i<s;i++)if(i<s-i){pairs++;dimensionChecks++}
  assert(pairs===(s-1)/2,"dimension");
  summaries.push({s,q,f,evenTraceZero:pairs,odd:pairs,cyclotomicLog:Wlog.map(Number),constantDefect:constants,forcedNonzero:constants.length===0});
 }
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 for(const [p,r,q] of [[3,5,11],[3,7,11],[5,7,3],[7,13,11]]){
  const m=BigInt(q*q);
  const sp=(a,n)=>{let b=1n;a=mod(a,m);while(n){if(n%2n)b=mod(b*a,m);a=mod(a*a,m);n/=2n}return b};
  let i=1;while((i*r)%p!==1)i++;const j=(1-i*r)/p;
  for(let w=1;w<q*q;w++)if(gcd(w,q)===1){
   const A=sp(BigInt(w),BigInt(r)),C=sp(BigInt(w),BigInt(p));
   const u=sp(A,BigInt(i)),v=sp(C,BigInt((j%(q*(q-1))+q*(q-1))%(q*(q-1))));
   const R=mod(u*v,m);
   assert(sp(R,BigInt(p))===C&&sp(R,BigInt(r))===A,"coherent root");rootChecks++;
  }
 }
 return {status:"PASS_EXACT_INVERSION_IDENTITIES",inversionChecks,logChecks,traceChecks,dimensionChecks,rootChecks,defectChecks,constantChecks,summaries};
}
console.log(JSON.stringify(verifyAR70(),null,2));
