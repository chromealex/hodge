// QM-38 geometry/algebra controls; no spectral or probabilistic proof by testing.
let geometry=0, algebra=0, scales=0;
function assert(x){if(!x)throw Error("assert")}
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),norm=a=>Math.hypot(...a);
for(const N of [4,8,16]){
 const faces=new Set();
 for(let x=0;x<N;x++)for(let k=0;k<N/2;k++)for(let t=0;t<N;t++)for(let y=0;y<N;y++){
  for(const z of [(2*k-1+N)%N,2*k]){
   const key=[t,x,y,z].join(",");assert(!faces.has(key));faces.add(key);geometry++;
  }
 }
 assert(faces.size===N**4);
 for(let x=0;x<N;x++)for(let k=0;k<N/2;k++){
  const zx=[(2*k-1+N)%N,2*k];
  const rx=(N-x-1)%N, rz=(N/2-k)%(N/2);
  assert(rx>=0&&rx<N);
  assert(zx.map(z=>(N-z-1)%N).sort((a,b)=>a-b).join()===[(2*rz-1+N)%N,2*rz].sort((a,b)=>a-b).join());geometry++;
 }
}
const Q=Array.from({length:8},(_,i)=>Array.from({length:4},(_,j)=>j===Math.floor(i/2)?i%2?-1:1:0));
let seed=1234567;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
const randomQ=()=>{let a=Array.from({length:4},()=>2*rand()-1);let n=norm(a);return a.map(v=>v/n)};
function check(q,u,v){let h=u.map((x,i)=>x+v[i]),r=norm(h),D=2-dot(q,u)-dot(q,v);assert(D>=2-r-1e-12);assert(Math.abs(r*r-2-2*dot(u,v))<1e-12);if(r>1e-12)assert(Math.abs(D-(2-r+r*(1-dot(q,h)/r)))<1e-12);algebra++}
for(let q of Q)for(let u of Q)for(let v of Q)check(q,u,v);
for(let i=0;i<2000;i++)check(randomQ(),randomQ(),randomQ());
const C=b=>6*Math.log(b)+4*Math.log(24*Math.PI**3)+3;
for(let b of [1,2,10,100,1000,1e6])for(let s of [.1,.5,1,2,4]){let N=16,K=N*N/2;assert(Math.abs((-b*K*N*N*s+N**4*C(b))/K+N*N*(b*s-2*C(b)))<1e-8*b);scales++;}
console.log(JSON.stringify({status:"PASS",geometry,algebra,scales,total:geometry+algebra+scales}));
