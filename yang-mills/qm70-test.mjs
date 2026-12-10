// QM-70: exact Gaussian spectral integrals and compact Wilson staple Jacobian controls.
function main(){
 let checks=0,maxResidual=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 const near=(a,b,m,t=1e-8)=>{let r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<t,m)};
 const g=q=>2/(2+q+Math.sqrt(q*(q+4)));
 const N=32768,dt=Math.PI/N;
 for(const beta of [.1,1,10,100])for(const q of [0,.0001,.01,.1,1,4,12])for(const delta of [.0001,.01,.1,1,10]){
  let cov=0,B=0,R=0,M=0,innov=0;
  for(let i=0;i<N;i++){const t=(i+.5)*dt,s=q+4*Math.sin(t/2)**2,w=2*Math.sin(t)**2/N;
   cov+=w/s;B+=w*delta/(s*(s+delta));R+=w/(s+delta);
   M+=w*(1-s/6)**2*delta/(s*(s+delta));innov+=w*(s/6)**2*delta/(s*(s+delta));
  }
  near(cov,g(q),"boundary variance",2e-8);near(R,g(q+delta),"boundary regularized",2e-8);
  near(B,g(q)-g(q+delta),"boundary remainder",2e-8);
  near(B+R,cov,"positive split");
  ok(B<=Math.sqrt(delta)+1e-9,"uniform boundary square-root");
  ok(Math.abs(B-M)<=delta/3+1e-9,"mean remainder difference");
  ok(innov<=delta/36+1e-9,"innovation spectral energy");
  if(q>0){const omega=2*Math.asinh(Math.sqrt(q)/2),r=Math.exp(-omega),gap=Math.sqrt(q*(q+4));near(r,g(q),"transfer eigenvalue");near(2+q-2*r,gap,"Bochner cancellation");near((1-r*r)/gap,r,"stationary innovation");}
 }
 for(const m of [1,2,4,8,32,128])for(const q of [0,.01,1,12]){
  let inv=0;for(let i=0;i<m;i++)inv=1/(2+q-inv);
  let sp=0;for(let j=1;j<=m;j++){const t=Math.PI*j/(m+1);sp+=2*Math.sin(t)**2/((m+1)*(q+4*Math.sin(t/2)**2))}
  near(inv,sp,"finite Dirichlet continued fraction");
  ok(inv<=g(q)+1e-10,"finite boundary bound");
 }
 const add=(a,b)=>a.map((v,i)=>v+b[i]),sc=(s,a)=>a.map(v=>s*v),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),norm=a=>Math.hypot(...a),conj=([a,b,c,d])=>[a,-b,-c,-d],I=[1,0,0,0];
 const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
 let seed=7001;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 for(const n of [4,5,8]){
  const M=3*n**3,coord=(x,d)=>Math.floor(x/n**d)%n,shift=(x,d)=>x+((coord(x,d)+1)%n-coord(x,d))*n**d;
  const P=Array.from({length:n**3},(_,x)=>[[0,1],[0,2],[1,2]].map(([i,j])=>[[3*x+i,1],[3*shift(x,i)+j,1],[3*shift(x,j)+i,-1],[3*x+j,-1]])).flat();
  const inc=Array(M).fill(0);for(const p of P)for(const [l] of p)inc[l]++;for(const a of inc)ok(a===4,"four spatial staples");
  const staple=U=>{const h=Array.from({length:M},()=>[0,0,0,0]);for(const p of P)for(let k=0;k<4;k++){const [l,s]=p[k];let a=I;for(let t=1;t<4;t++){const [j,e]=p[(k+t)%4];a=mul(a,e===1?U[j]:conj(U[j]))}h[l]=add(h[l],s===1?conj(a):a)}return h};
  for(let i=0;i<8;i++){
   const b=Array.from({length:M},()=>Array.from({length:3},()=>2*rng()-1)),curl=P.map(p=>p.reduce((s,[l,e])=>add(s,sc(e,b[l])),[0,0,0])),lap=Array.from({length:M},()=>[0,0,0]);
   P.forEach((p,k)=>p.forEach(([l,e])=>lap[l]=add(lap[l],sc(e,curl[k]))));
   const e=1e-5,config=t=>b.map(x=>{const r=norm(x);return [Math.cos(t*r),...sc(Math.sin(t*r)/r,x)]}),up=config(e),um=config(-e),hp=staple(up),hm=staple(um);
   for(let l=0;l<M;l++){
    const dh=sc(1/(2*e),add(hp[l],sc(-1,hm[l]))).slice(1),pred=add(sc(4,b[l]),sc(-1,lap[l]));
    ok(norm(add(dh,sc(-1,pred)))<1e-8,"exact staple linearization");
    const np=add(hp[l],sc(2,up[l])),nm=add(hm[l],sc(2,um[l])),dn=sc(1/(2*e),add(sc(1/norm(np),np),sc(-1/norm(nm),nm))).slice(1);
    ok(norm(add(dn,sc(-1,add(b[l],sc(-1/6,lap[l])))))<1e-8,"normalized conditional mean Jacobian");
   }
  }
  const q=4*Math.sin(Math.PI/n)**2;
  const b=Array.from({length:M},(_,l)=>l%3===1?Math.cos(2*Math.PI*coord(Math.floor(l/3),0)/n):0);
  const c=P.map(p=>p.reduce((s,[l,e])=>s+e*b[l],0)),lap=Array(M).fill(0);P.forEach((p,k)=>p.forEach(([l,e])=>lap[l]+=e*c[k]));near(dot(b,lap),q*dot(b,b),"transverse Fourier mode");
  for(let l=0;l<M;l++)near(lap[l],q*b[l],"transverse eigenvector");
 }
 for(const n of [16,64,256,1024,4096]){const q=4*Math.sin(Math.PI/n)**2,omega=2*Math.asinh(Math.sqrt(q)/2);ok(2*omega<=4*Math.PI/n,"singlet gap soft");}
 return {status:"PASS",checks,gaussianCases:140,quaternionLattices:[4,5,8],maxResidual};
}
console.log(JSON.stringify(main(),null,2));
