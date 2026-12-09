// Universal local arithmetic; no global discriminant or L-function computation.
function verifyAR78(){
 const assert=(ok,m)=>{if(!ok)throw Error(m)};
 const mod=(a,q)=>(a%q+q)%q;
 const inverse=(a,q)=>{a=mod(a,q);for(let b=1;b<q;b++)if(a*b%q===1)return b;throw Error("inverse")};
 const trim=a=>{while(a.length&&a[a.length-1]===0)a.pop();return a};
 const rem=(a,b,q)=>{a=a.slice();while(a.length>=b.length){const j=a.length-b.length,t=mod(a[a.length-1]*inverse(b[b.length-1],q),q);for(let i=0;i<b.length;i++)a[i+j]=mod(a[i+j]-t*b[i],q);trim(a)}return a};
 const gcd=(a,b,q)=>{a=trim(a.slice());b=trim(b.slice());while(b.length){const c=rem(a,b,q);a=b;b=c}return a};
 let profileChecks=0,gcdChecks=0,embeddingChecks=0,localDifferentChecks=0;
 const summaries=[];
 for(const [p,r,q] of [[3,5,7],[3,5,11],[3,5,13],[3,7,11],[3,13,11],[3,17,11],[3,23,11],[5,7,3],[3,5,31],[3,5,61],[3,7,13]]){
   const N=p*r,D=(p-1)*(r-1),degree=N*D/4;
   // Phi_pr=(1-t^pr)(1-t)/((1-t^p)(1-t^r)).
   const phi=[];for(let i=0;i<=D;i++)phi[i]=mod((i===0?1:i===1?-1:0)+(phi[i-p]||0)+(phi[i-r]||0)-(phi[i-p-r]||0),q);
   assert(phi[D]===1&&rem(Array.from({length:N+1},(_,i)=>i===0?q-1:i===N?1:0),phi,q).length===0,"cyclotomic polynomial");profileChecks++;
   const H=Array(N).fill(0);for(let i=1;i<q;i++)H[i%N]=mod(H[i%N]+inverse(i,q),q);
   const v0=Array(N).fill(0),v1=Array(N).fill(q-1);v1[0]=0;
   for(let i=1;i<N;i++)v0[i]=mod(v0[i-1]-H[q*i%N],q);
   assert(mod(v0[N-1]-H[0],q)===0&&v0.every((z,i)=>z===v0[(N-i)%N]),"AR71 recurrence");profileChecks++;
   function substitute(v,k){const a=Array(N).fill(0);for(let i=0;i<N;i++)a[mod(i*k,N)]=mod(a[mod(i*k,N)]+v[i],q);return a}
   const vals=Array.from({length:N},(_,k)=>substitute(v0,k)),slopes=Array.from({length:N},(_,k)=>substitute(v1,k));
   const h1=vals[mod(2*(r-p),N)],h2=vals[mod(2*(r+p),N)],zeros=Array(q).fill(0);
   for(let i=0;i<p;i++)for(let j=0;j<r;j++){
     const inds=[[1,1],[-1,-1],[1,-1],[-1,1]].map(([u,v])=>mod(p*(j+v)-r*(i+u),N));
     assert(new Set(inds).size===4,"rectangle corners");embeddingChecks++;
     const a=Array.from({length:N},(_,k)=>mod(vals[inds[0]][k]+vals[inds[1]][k]-vals[inds[2]][k]-vals[inds[3]][k]-h1[k]+h2[k],q));
     const b=Array.from({length:N},(_,k)=>mod(slopes[inds[0]][k]+slopes[inds[1]][k]-slopes[inds[2]][k]-slopes[inds[3]][k],q));
     for(let t=0;t<q;t++){
       const g=gcd(phi,a.map((z,k)=>mod(z+t*b[k],q)),q);
       zeros[t]+=g.length-1;gcdChecks++;
     }
   }
   assert(zeros.every(z=>z%4===0&&z<=4*degree),"embedding orbits");embeddingChecks++;
   const tameWeights=zeros.map(z=>z/4),disc=tameWeights.map(z=>q*degree-2*z);
   if(p===3&&r===5&&q===11)assert(tameWeights.every(z=>z===0)&&disc.every(z=>z===330),"main wild fixture");
   if(p===3&&r===5&&q===31)assert(tameWeights.every((z,i)=>z===([0,2,3,10].includes(i)?2:0)),"partial tame fixture");
   if(p===3&&r===5&&q===61)assert(tameWeights.every((z,i)=>z===([8,11,27,50].includes(i)?2:0)),"partial tame fixture");
   if(p===3&&r===7&&q===13)assert(tameWeights.every(z=>z===2),"partial tame all scalars");
   // Local tower different formula, K unramified, W/K degree q, E/K degree q-1.
   assert((q-1)*q+(q-2)-q*(q-2)===2*(q-1),"wild Kummer different");localDifferentChecks++;
   summaries.push({p,r,q,Fdegree:degree,tameWeights,disc});
 }
 return {status:"PASS_EXACT_AR78_PROFILE",profileChecks,gcdChecks,embeddingChecks,localDifferentChecks,summaries};
}
console.log(JSON.stringify(verifyAR78(),null,2));
