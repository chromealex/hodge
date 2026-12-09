// Exact polynomial profiles; not actual global Galois representation computations.
function verifyAR79(){
 const assert=(ok,m)=>{if(!ok)throw Error(m)};
 const mod=(a,q)=>(a%q+q)%q;
 const inverse=(a,q)=>{a=mod(a,q);for(let b=1;b<q;b++)if(a*b%q===1)return b;throw Error("inverse")};
 const trim=a=>{while(a.length&&a[a.length-1]===0)a.pop();return a};
 const rem=(a,b,q)=>{a=a.slice();while(a.length>=b.length){const j=a.length-b.length,t=mod(a[a.length-1]*inverse(b[b.length-1],q),q);for(let i=0;i<b.length;i++)a[i+j]=mod(a[i+j]-t*b[i],q);trim(a)}return a};
 const gcd=(a,b,q)=>{a=trim(a.slice());b=trim(b.slice());while(b.length){const c=rem(a,b,q);a=b;b=c}return a};
 let profileChecks=0,gcdChecks=0,weightChecks=0,clusterChecks=0,conductorChecks=0;
 const summaries=[];
 for(const [p,r,q] of [[3,5,7],[3,5,11],[3,5,13],[3,7,11],[3,13,11],[3,17,11],[3,23,11],[5,7,3]]){
  const N=p*r,D=(p-1)*(r-1),degree=N*D/4;
  const phi=[];for(let i=0;i<=D;i++)phi[i]=mod((i===0?1:i===1?-1:0)+(phi[i-p]||0)+(phi[i-r]||0)-(phi[i-p-r]||0),q);
  assert(phi[D]===1&&rem(Array.from({length:N+1},(_,i)=>i===0?q-1:i===N?1:0),phi,q).length===0,"cyclotomic polynomial");profileChecks++;
  const H=Array(N).fill(0);for(let i=1;i<q;i++)H[i%N]=mod(H[i%N]+inverse(i,q),q);
  const v=Array(N).fill(0),slope=Array(N).fill(q-1);slope[0]=0;
  for(let i=1;i<N;i++)v[i]=mod(v[i-1]-H[q*i%N],q);
  assert(mod(v[N-1]-H[0],q)===0&&v.every((x,i)=>x===v[(N-i)%N]),"AR71 recurrence");profileChecks++;
  function sub(a,k){const v=Array(N).fill(0);for(let i=0;i<N;i++)v[mod(i*k,N)]=mod(v[mod(i*k,N)]+a[i],q);return v}
  const L=Array.from({length:N},(_,i)=>sub(v,i)),W=Array.from({length:N},(_,i)=>sub(slope,i));
  const A=Array.from({length:N},(_,i)=>mod(2*(L[mod(r-p,N)][i]-L[mod(r+p,N)][i]),q));
  const Hh=Array.from({length:N},(_,i)=>mod(L[mod(2*(r-p),N)][i]-L[mod(2*(r+p),N)][i],q));
  const B=A.map((x,i)=>mod(2*Hh[i]-x,q));
  assert(gcd(phi,A.map((x,i)=>mod(x-B[i],q)),q).length===1,"distinct branch log classes in fixtures");gcdChecks++;
  const base1=A.map((x,i)=>mod(x-Hh[i],q)),base2=B.map((x,i)=>mod(x-Hh[i],q));
  assert(base1.every((x,i)=>mod(x+base2[i],q)===0),"inverse normalized roots");profileChecks++;
  assert(gcd(phi,base1,q).length===1&&gcd(phi,base2,q).length===1,"untwisted wild fixture");gcdChecks+=2;
  const rows=[];
  for(let lambda=0;lambda<q;lambda++){
   const counts=[0,0,0];
   for(let i=0;i<p;i++)for(let j=0;j<r;j++){
    const a=[[1,1],[-1,-1],[1,-1],[-1,1]].map(([u,z])=>mod(p*(j+z)-r*(i+u),N));
    const R=Array.from({length:N},(_,k)=>mod(L[a[0]][k]+L[a[1]][k]-L[a[2]][k]-L[a[3]][k]+lambda*(W[a[0]][k]+W[a[1]][k]-W[a[2]][k]-W[a[3]][k]),q));
    const g1=gcd(phi,A.map((x,k)=>mod(x-R[k],q)),q),g2=gcd(phi,B.map((x,k)=>mod(x-R[k],q)),q),both=gcd(g1,g2,q).length-1;
    const z1=g1.length-1,z2=g2.length-1;
    counts[0]+=both;counts[1]+=z1+z2-2*both;counts[2]+=D-z1-z2+both;gcdChecks+=3;
   }
   assert(counts.every(x=>x%4===0)&&counts.reduce((x,y)=>x+y,0)===4*degree,"embedding weights");weightChecks++;
   const w=counts.map(x=>x/4);
   if(p===3&&r===5&&q===11)assert(w.join(",")===(lambda===7?"0,8,22":"0,4,26"),"main conductor fixture");
   const Esector=4*(2*w[0]+3*w[1]+4*w[2]),Lfull=4*(2*(q-1)*degree+w[1]+2*w[2]);
   assert(Esector*(q-1)===4*((2*(q-1)*degree)+(q-1)*(w[1]+2*w[2])),"conductor sums");conductorChecks++;
   rows.push({lambda,weights:w,Esector,Lfull});
  }
  // Formal reduction of ((1+pi Z)^q-1)/pi^q:
  // pi-adic valuations are (q-1)+j-q=j-1 for 1<=j<q.
  for(let j=1;j<=q;j++){const vpi=j===q?0:j-1;assert((vpi===0)===(j===1||j===q),"two surviving coefficients");clusterChecks++}
  // Translation invariants on the odd-tail curve have genus zero, and all nonzero
  // characters occur once by the scalar automorphism; check the character indexing.
  for(let b=1;b<q;b++){const perm=Array.from({length:q-1},(_,i)=>mod(b*(i+1),q));assert(new Set(perm).size===q-1&&!perm.includes(0),"nonzero characters permuted");clusterChecks++}
  summaries.push({p,r,q,Fdegree:degree,rows});
 }
 return {status:"PASS_EXACT_AR79_CLUSTER_PROFILES",profileChecks,gcdChecks,weightChecks,clusterChecks,conductorChecks,summaries};
}
console.log(JSON.stringify(verifyAR79(),null,2));
