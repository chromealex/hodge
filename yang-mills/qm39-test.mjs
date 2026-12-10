// QM-39: rectangular geometry, trace/compression and spectral algebra controls.
let geometry=0, spectral=0, obstruction=0;
function ck(x){if(!x)throw Error("QM39 assertion")}
for(const N of [4,8,16])for(const n of [3,4,7,11]){
 const seen=new Set(),K=N*N/2,V=n*N**3;
 for(let j=0;j<N;j++)for(let k=0;k<N/2;k++)for(let t=0;t<n;t++)for(let y=0;y<N;y++){
  for(const z of [(2*k-1+N)%N,2*k]){
   const id=[t,j,y,z].join(",");ck(!seen.has(id));seen.add(id);geometry++;
  }
 }
 ck(seen.size===V&&K*2*n*N===V);geometry++;
 for(const beta of [1,10,100,1000])for(const s of [.1,1,2,4]){
  const C=6*Math.log(beta)+4*Math.log(24*Math.PI**3)+3;
  ck(Math.abs((-beta*V*s/2+V*C)/K+n*N*(beta*s-2*C))<1e-8*n*N*beta);geometry++;
 }
}
for(let j=0;j<=40;j++)for(const r of [.001,.03,.2,.6,.99,1]){
 const th=j*Math.PI/80,c=Math.cos(th),s=Math.sin(th),d=c*c+r*s*s;
 for(const n of [2,3,7,32,128]){
  const root=d/Math.exp(Math.log1p(r**n)/n);
  ck(root<=d+1e-13&&root>=d/2**(1/n)-1e-13);spectral++;
 }
 for(let k=0;k<=80;k++){
  const phi=k*Math.PI/40,u=Math.cos(phi),v=Math.sin(phi);
  const q=(c*u+s*v)**2,form=(1-r)*v*v,energy=-Math.log(r)*v*v;
  ck(Math.sqrt(q)<=Math.sqrt(d)+Math.sqrt(form)+1e-12);spectral++;
  ck(q<=2*d+2*energy+1e-12);spectral++;
 }
 for(const l of [.0001,.01,.1,.5,.999,1]){
  const actual=r>=l?1:c*c;
  ck(actual<=d/l+1e-12);spectral++;
 }
}
for(const p of [1e-2,1e-4,1e-8,1e-12])for(const r of [.9,.99,.9999]){
 const d=p+r*(1-p);
 ck(d>=r&&d<=1&&p<d);obstruction++;
}
console.log(JSON.stringify({status:"PASS",geometry,spectral,obstruction,total:geometry+spectral+obstruction}));
