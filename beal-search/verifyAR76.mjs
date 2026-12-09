// Exact PF coefficient and finite-field twist tests; not actual number-field arithmetic or rational point computations.
function verifyAR76(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,l)=>(a%l+l)%l;
 const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
 const pow=(a,n,l)=>{let b=1;a=mod(a,l);while(n){if(n%2)b=b*a%l;a=a*a%l;n=Math.floor(n/2)}return b};
 const inv=(a,l)=>{assert(mod(a,l)!==0,"inverse");return pow(a,l-2,l)};
 let pfCoefficientChecks=0,characterChecks=0,pointCountChecks=0,traceChecks=0,twistChecks=0,cyclotomicChecks=0;
 function add(a,b){return Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n))}
 function sc(a,c){return a.map(v=>v*c)}
 function mul(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
 function eq(a,b){return add(a,sc(b,-1n)).every(x=>x===0n)}
 for(const q0 of [3,5,7,11,13,17,31])for(let j0=1;j0<q0;j0++)for(let b0=-7;b0<=7;b0++){
  const q=BigInt(q0),j=BigInt(j0),b=BigInt(b0),D=[1n,b,1n],P=[2n*(q-j),(q-2n*j)*b,-2n*j];
  const lhs=add(add([0n,0n,3n*q*q*(b*b-4n)],sc(mul([0n,1n],D),-4n*q*q*b)),sc(mul(D,D),4n*j*(q-j)));
  const tPprime=P.map((v,i)=>BigInt(i)*v);
  const rhs=add(mul(add(sc(P,2n*j),sc(tPprime,2n*q)),D),sc(mul(mul([0n,1n],P),[b,2n]),-3n*q));
  assert(eq(lhs,rhs),"Picard-Fuchs coefficient identity");pfCoefficientChecks++;
 }
 const examples=[];
 for(const [p,r,q] of [[3,5,7],[3,5,11],[3,5,13],[3,7,5],[5,7,3],[3,13,11],[3,23,11]]){
  let l=2*p*r*q+1;while(!prime(l))l+=2*p*r*q;
  const P=Array.from({length:l-2},(_,i)=>i+2).find(a=>pow(a,p,l)===1);
  const Q=Array.from({length:l-2},(_,i)=>i+2).find(a=>pow(a,r,l)===1);
  const zeta=Array.from({length:l-2},(_,i)=>i+2).find(a=>pow(a,q,l)===1);
  const U=mod(P*inv(Q,l)+Q*inv(P,l),l),V=mod(P*Q+inv(P*Q,l),l);
  const h=mod((P*inv(Q,l)-Q*inv(P,l))*inv(P*Q-inv(P*Q,l),l),l);
  const d=mod(U*U-4,l),b=mod(-2*(U*V-4)*h*inv(d,l),l);
  assert(d&&mod(b*b-4,l),"good reduction");
  const sq=Array(l).fill(-1);sq[0]=0;for(let i=1;i<l;i++)sq[i*i%l]=1;
  const logs=new Map(Array.from({length:q},(_,i)=>[pow(zeta,i,l),i]));
  const reps=Array(q).fill(0),idx=Array(l).fill(-1),s=Array(q).fill(0);
  for(let t=1;t<l;t++){const k=logs.get(pow(t,(l-1)/q,l));assert(k!==undefined,"character");idx[t]=k;if(!reps[k])reps[k]=t;s[k]+=sq[mod(d*(t*t+b*t+1),l)];characterChecks++}
  assert(s.reduce((a,b)=>a+b,0)===-2*sq[d],"quadratic sum");
  assert(s.every((v,i)=>v===s[mod(-i,q)]),"inversion");
  const counts=[];
  for(let k=0;k<q;k++){
   let n=1+sq[d];const c=reps[k];
   for(let u=0;u<l;u++){const t=mod(c*pow(u,q,l),l);n+=1+sq[mod(d*(t*t+b*t+1),l)];}
   const formula=l+1+2*sq[d]+q*s[k];
   assert(n===formula,"direct count vs character formula");pointCountChecks++;
   assert(mod(n-(2+2*sq[d]),q)===0,"ordinary count mod q");traceChecks++;
   counts.push(n);
  }
  for(let j=1;j<q;j++){
   let vec=Array(q).fill(0);for(let i=0;i<q;i++)vec[mod(i*j,q)]+=s[i];
   assert(mod(vec.reduce((a,b)=>a+b,0),q)!==0,"nonzero sector mod cyclotomic prime");cyclotomicChecks++;
   assert(new Set(vec).size>1,"nonzero cyclotomic sector");
   for(let k=1;k<q;k++){
    const shifted=vec.map((_,i)=>vec[mod(i+j*k,q)]);
    const diff=shifted.map((v,i)=>v-vec[i]);
    assert(new Set(diff).size>1,"labelled twist distinguishes");twistChecks++;
   }
  }
  const signatures=counts.map((_,k)=>counts.map((_,m)=>counts[mod(k-m,q)]).join(","));
  assert(new Set(signatures).size===q,"equivariant trace profile injective");traceChecks++;
  examples.push({p,r,q,l,b,d,quadraticCharacterD:sq[d],buckets:s,counts,distinctOrdinaryCounts:new Set(counts).size});
 }
 return {status:"PASS_EXACT_MOTIVIC_IDENTITIES",pfCoefficientChecks,characterChecks,pointCountChecks,traceChecks,twistChecks,cyclotomicChecks,examples};
}
console.log(JSON.stringify(verifyAR76(),null,2));
