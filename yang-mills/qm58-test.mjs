// QM-58 deterministic geometry, redundant frame and layer-cake envelope controls.
function main(){
 let checks=0; const ok=(x,m)=>{if(!x)throw Error(m);checks++};
 let seed=5801;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),norm=a=>Math.hypot(...a),sc=(s,a)=>a.map(v=>s*v),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 for(const n of [8,9,12]){
  const M=3*n**3;
  const shift=(x,d,s)=>{let a=[x%n,Math.floor(x/n)%n,Math.floor(x/n**2)];a[d]=(a[d]+s+n)%n;return a[0]+n*a[1]+n*n*a[2]};
  function path(x,dirs){let out=[];for(const [d,s] of dirs){if(s===1){out.push([3*x+d,1]);x=shift(x,d,1)}else{x=shift(x,d,-1);out.push([3*x+d,-1])}}return [out,x]}
  const degree=Array.from({length:2},()=>Array(M).fill(0));
  for(let l=0;l<M;l++){
   const x=Math.floor(l/3),[j,k]=[0,1,2].filter(v=>v!==l%3);
   const loops=[],priv=[];
   for(let r=0;r<4;r++){
    const go=Array.from({length:2*r},()=>[j,1]),back=Array.from({length:2*r},()=>[j,-1]);
    const [p,y]=path(x,[...go,[j,1],[k,1],[j,-1],[k,-1],...back]);loops.push(p);ok(x===y,"closed");ok(!p.some(([i])=>i===l),"own link avoided");
    priv.push(3*shift(shift(x,j,2*r),k,1)+j);
    for(const [i] of p)degree[Math.floor(r/2)][i]++;
   }
   for(let r=0;r<4;r++)for(let s=0;s<4;s++)ok(loops[s].filter(([i])=>i===priv[r]).length===(r===s?1:0),"exclusive private edge");
  }
  for(const d of degree)ok(Math.max(...d)<=84,"bounded incidence");
 }
 for(let i=0;i<10000;i++){
  const vec=()=>{const v=Array.from({length:3},()=>2*rng()-1);return sc(rng()/norm(v),v)};
  const z=vec();let sum=0,rho=0,reg=0,delta=10**(-8+8*rng());
  for(let j=0;j<2;j++){const u=vec(),v=vec(),s=dot(u,u)+dot(v,v),w=cross(u,v),p=dot(w,w),r=p/s,rd=p/(s+delta*delta);rho=Math.max(rho,r);reg=Math.max(reg,rd);sum+=dot(u,z)**2+dot(v,z)**2+dot(w,z)**2/(s+delta*delta);}
  ok(sum+1e-12>=reg*dot(z,z),"redundant frame");
  ok(rho-reg<=delta*delta/4+1e-12,"regularization");
 }
 // Exact integrated envelope: integral_0^infty min(G,B/s^2) ds = 2 sqrt(G B).
 for(const G of [0,1e-9,.01,1,10])for(const B of [1e-7,.1,1,100]){
  if(G===0){ok(2*Math.sqrt(G*B)===0,"zero energy");continue}
  const split=Math.sqrt(B/G), lo=G*split, hi=B/split;
  ok(Math.abs(lo+hi-2*Math.sqrt(G*B))<=1e-12*Math.max(1,lo+hi),"layer cake");
 }
 // Auxiliary independent uniform variables with cdf min(1,A*t), exact maximum moments.
 for(const A of [1,3,100,10000])for(const p of [.1,.5,1,1.5,1.9]){
  const exact=2*A**p/(2-p);ok(exact>=A**p,"inverse moment");ok(p!==1||exact===2*A,"first inverse moment");
 }
 return {status:"PASS",checks,algebraCases:10000,latticeSizes:[8,9,12]};
}
console.log(JSON.stringify(main(),null,2));
