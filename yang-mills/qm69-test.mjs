// QM-69: tilted sphere radial flux, rotation and auxiliary conditional innovation controls.
function main(){
 let checks=0,maxResidual=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 const near=(a,b,m,t=1e-9)=>{let r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<t,m)};
 const C=Math.PI**2/2,N=8192,dt=Math.PI/N;
 for(const H of [0,.001,.1,1,2,4,8,16,32,64,100,300]){
  let Z=0,mean=0,second=0,def2=0,perp=0;
  const ps=[],ts=[];
  for(let i=0;i<N;i++){const t=(i+.5)*dt,x=Math.cos(t),w=Math.sin(t)**2*Math.exp(H*(x-1));ps.push(w);ts.push(t);Z+=w;mean+=w*x;second+=w*x*x;def2+=w*(1-x)**2;perp+=w*Math.sin(t)**2/3;}
  mean/=Z;second/=Z;def2/=Z;perp/=Z;
  if(H>0)near(H*perp,mean,"angular Ward");
  if(H>=1)ok(def2<=20/H**2+1e-12,"radial moment cap");
  ok(second-mean**2<=1+1e-12,"variance");
  // For radial centered coordinate solve the exact one-dimensional flux formula.
  // Stable prefix/suffix switch avoids subtracting nearly equal cumulative totals.
  const a=ps.map((w,i)=>w*(Math.cos(ts[i])-mean)),pre=[0],suf=Array(N+1).fill(0);
  for(let i=0;i<N;i++)pre.push(pre[i]+a[i]);
  for(let i=N-1;i>=0;i--)suf[i]=suf[i+1]+a[i];
  let en=0;
  for(let i=0;i<N;i++){
   const flux=(ts[i]<=Math.acos(Math.max(-1,Math.min(1,mean)))?pre[i]+a[i]/2:-(suf[i+1]+a[i]/2))*dt;
   en+=flux*flux/ps[i];
  }
  en/=Z;
  ok(en<=C*(second-mean**2)+1e-8,"radial inverse energy");
  if(H>=1)ok(en<=20*C/H**2+1e-8,"radial inverse field bound");
  ok(1+20*C<100,"combined field constant");
 }
 let seed=6901;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),sc=(s,a)=>a.map(v=>s*v),sub=(a,b)=>a.map((v,i)=>v-b[i]),norm=a=>Math.hypot(...a);
 const unit=()=>{const a=Array.from({length:4},()=>2*rng()-1);return sc(1/norm(a),a)};
 for(let i=0;i<8000;i++){
  const n=unit(),q=unit(),b=unit(),p=sub(b,sc(dot(b,n),n)),Kq=sub(sc(dot(n,q),p),sc(dot(p,q),n));
  near(dot(n,Kq),-dot(p,q),"rotation divergence");
  near(dot(q,Kq),0,"tangent rotation");
  ok(norm(Kq)<=norm(p)+1e-12,"rotation norm");
 }
 // Exact finite sign Gibbs ring: non-neighbor innovations orthogonal, verify
 // conditional local centering and bounded graph variance. Auxiliary only.
 for(let n=4;n<=8;n++)for(const beta of [.1,.5,1,2]){
  const M=1<<n,b=Array.from({length:n},()=>2*rng()-1),h=Array.from({length:n},()=>rng()-.5),sg=(v,i)=>v&(1<<i)?1:-1;
  let Z=0,means=Array(n).fill(0),gram=Array.from({length:n},()=>Array(n).fill(0));
  for(let v=0;v<M;v++){
   const s=Array.from({length:n},(_,i)=>sg(v,i)),w=Math.exp(beta*s.reduce((sum,x,i)=>sum+x*(s[(i+1)%n]+h[i]),0));
   const z=s.map((x,i)=>b[i]*(x-Math.tanh(beta*(s[(i+1)%n]+s[(i+n-1)%n]+h[i]))));
   Z+=w;for(let i=0;i<n;i++){means[i]+=w*z[i];for(let j=0;j<n;j++)gram[i][j]+=w*z[i]*z[j]}
  }
  let full=0,diag=0;
  for(let i=0;i<n;i++){near(means[i]/Z,0,"conditional centering");diag+=gram[i][i]/Z;for(let j=0;j<n;j++){full+=gram[i][j]/Z;if(i!==j&&(i+1)%n!==j&&(j+1)%n!==i)near(gram[i][j]/Z,0,"nonadjacent orthogonality");}}
  ok(full<=3*diag+1e-10,"degree variance");
 }
 for(let i=0;i<1000;i++){
  const eta=.001+10*rng(),lambda=100*rng(),H=100*rng();
  ok(eta*lambda/(eta+lambda)<=eta,"spectral duality");
  ok(Math.min(C,100/(H*H))<=C,"cost minimum");
 }
 return {status:"PASS",checks,tilts:12,rotationCases:8000,finiteRingModels:20,maxResidual};
}
console.log(JSON.stringify(main(),null,2));
