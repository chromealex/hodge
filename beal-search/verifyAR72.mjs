// Synthetic identities; no number-field ray group computations.
function verifyAR72(){
 const assert=(ok,m)=>{if(!ok)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const inv=(a,m)=>{let b=1n;while(mod(a*b,m)!==1n)b++;return b};
 const ord=(q,N)=>{let f=1,x=q%N;while(x!==1){x=x*q%N;f++}return f};
 let recurrenceChecks=0,ringChecks=0,crtChecks=0,rayChecks=0,certificateChecks=0;
 const summaries=[];
 for(const [p,r,q] of [[3,5,7],[3,5,11],[3,5,13],[3,5,31],[3,7,5],[3,7,11],[3,13,11],[5,7,3],[5,7,11],[5,13,11],[7,13,11],[3,5,101]]){
  const n=p*r,Q=BigInt(q),M=Q*Q,H=Array(n).fill(0n);
  for(let i=1;i<q;i++)H[i%n]=mod(H[i%n]+inv(BigInt(i),Q),Q);
  const v=Array(n).fill(0n),d=Array(n).fill(Q-1n);d[0]=0n;
  for(let i=1;i<n;i++)v[i]=mod(v[i-1]-H[(i*q)%n],Q);
  assert(mod(v[n-1]-H[0],Q)===0n,"cycle closure");recurrenceChecks++;
  assert(v.every((x,i)=>x===v[(n-i)%n]),"even profile");recurrenceChecks++;
  const one=Array(n).fill(0n);one[0]=1n;
  const mul=(a,b,m=M)=>{let c=Array(n).fill(0n);for(let i=0;i<n;i++)if(a[i])for(let j=0;j<n;j++)if(b[j])c[(i+j)%n]=mod(c[(i+j)%n]+a[i]*b[j],m);return c};
  const pow=(a,k)=>{let b=one;while(k){if(k%2n)b=mul(a,b);a=mul(a,a);k/=2n}return b};
  const e=Array(n).fill(inv(BigInt(n),M)),W=e.slice();W[0]=mod(W[0]+1n,M);W[1]=mod(W[1]-1n,M);
  const f=ord(q,n),E=Q**BigInt(f)-1n;
  const log=a=>pow(a,E).map((x,i)=>{let b=x-one[i];assert(b%Q===0n,"not residue unit");return mod(b/Q,Q)});
  const w=log(W),tr=mod(BigInt(n)*w[0],Q);
  const expected=w.map((x,i)=>mod(x-tr*e[i],Q));
  assert(v.every((x,i)=>x===expected[i]),"fast formula disagreement");ringChecks++;
  for(let a=0;a<q;a++){
   const L=v.map((x,i)=>mod(x+BigInt(a)*d[i],Q));
   const u=L.map((x,i)=>mod(one[i]-Q*x,M));
   assert(log(u).every((x,i)=>x===L[i]),"principal unit inversion");ringChecks++;
   const m0=BigInt(q===7?30:70);if(gcd(Number(m0),q)===1){
    const c=m0*inv(mod(m0,Q),Q);
    const U=L.map((x,i)=>one[i]-Q*c*x);
    assert(U.every((x,i)=>mod(x-one[i],m0)===0n&&mod(x-u[i],M)===0n),"CRT lift");crtChecks++;
   }
  }
  summaries.push({p,r,q,intercept:v.map(Number),slope:d.map(Number)});
 }
 for(const q of [3,5,7,11])for(let a=1;a<=2;a++)for(let b=0;b<=2;b++){
  const G=q**(a+b),C=q**b,image=[];
  for(let t=0;t<q;t++){
   const ray=t*C%q;const ker=ray===0;
   let witness=false;for(let x=0;x<G;x++)if((q*x-t*C)%G===0){witness=true;break;}
   assert(ker===witness,"ray kernel / q-divisibility");rayChecks++;
   if(ker)image.push(t);
  }
  assert(image.length===(b?q:1),"class-lift boundary");rayChecks++;
 }
 for(const q of [3,5,7,11])for(let x=0;x<q;x++)for(let y=0;y<q;y++)for(let u=0;u<q;u++)for(let v=0;v<q;v++){
  const S=[];for(let a=0;a<q;a++)if((x+a*u)%q===0&&(y+a*v)%q===0)S.push(a);
  const zeroSlope=u===0&&v===0,zeroIntercept=x===0&&y===0;
  const determinant=mod(BigInt(x*v-y*u),BigInt(q));
  assert(S.length===(zeroSlope?(zeroIntercept?q:0):(determinant===0n?1:0)),"affine rank criterion");certificateChecks++;
 }
 return {status:"PASS_EXACT_RAY_PROFILE_IDENTITIES",recurrenceChecks,ringChecks,crtChecks,rayChecks,certificateChecks,summaries};
}
console.log(JSON.stringify(verifyAR72(),null,2));
