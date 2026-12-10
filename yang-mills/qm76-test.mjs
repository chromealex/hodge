// Deterministic linearized Wilson and quaternion controls; not Gibbs simulation.
function main(){
 let checks=0,maxResidual=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++},near=(a,b,m,t=1e-10)=>{const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<t,m)};
 for(const n of [6,10,14,18,30,62,126,254,510]){
  const m=n/2,b=Array.from({length:n},(_,j)=>(1-Math.abs(j-m)/m)/n);
  let hat=0,norm=0;for(let j=0;j<n;j++){hat+=(-1)**j*b[j]/n;norm+=b[j]**2;}
  near(hat,-2/n**3,"Nyquist tent coefficient");
  const L=b.map((v,j)=>2*v-b[(j+1)%n]-b[(j+n-1)%n]);
  near(L.reduce((s,v,j)=>s+(-1)**j*v/n,0),4*hat,"Nyquist Wilson eigenvalue");
  for(let k=1;k<n;k++){
   let c=0,s=0,lc=0,ls=0;for(let j=0;j<n;j++){const a=2*Math.PI*k*j/n;c+=b[j]*Math.cos(a)/n;s+=b[j]*Math.sin(a)/n;lc+=L[j]*Math.cos(a)/n;ls+=L[j]*Math.sin(a)/n;}
   const q=4*Math.sin(Math.PI*k/n)**2;near(lc,q*c,"curl-curl real");near(ls,q*s,"curl-curl imag");
  }
  for(const tau of [.001,.01,.1,1])for(const beta of [.1,1,6,20]){
   const t=tau*n*n,logLower=Math.log(16*beta/n**2)+8*t;
   ok(Number.isFinite(logLower),"log stable");
   const logNorm=Math.log(2/n)+4*t;near(logLower,Math.log(4*beta)+2*logNorm,"Hessian lower");
  }
 }
 for(const q of [.00001,.001,.1,1,4,8,16])for(const t of [0,.001,.1,1,10])for(const beta of [.1,1,10]){
  const x=2*t*q,a=beta*q*Math.exp(x)+6*Math.expm1(x);
  const N=4096,dt=t/N;let integral=0;for(let i=0;i<N;i++)integral+=12*q*dt*Math.exp(2*q*(i+.5)*dt);
  near(a,beta*q*Math.exp(x)+integral,"history curvature quadrature",.001);
  near(a,Math.exp(x)*(beta*q+6)-6,"equivalent curvature",1e-9);
  ok(a>=beta*q*Math.exp(x),"positive Jacobian curvature");
 }
 let seed=7601;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e],conj=([a,b,c,d])=>[a,-b,-c,-d],I=[1,0,0,0],unit=a=>a.map(v=>v/Math.hypot(...a)),prod=(...xs)=>xs.reduce(mul,I);
 const axes=[[0,1,0,0],[0,0,1,0],[0,0,0,1]];
 for(let k=0;k<2000;k++){
  const p=Array.from({length:4},()=>unit(Array.from({length:4},()=>2*rng()-1))),r=prod(p[0],p[1],conj(p[2]),conj(p[3]))[0];
  const eps=.002;let lap=0;
  for(let l=0;l<4;l++)for(const u of axes){
   const f=t=>{const a=p.slice();a[l]=mul([Math.cos(t),...u.slice(1).map(v=>Math.sin(t)*v)],a[l]);return 1-prod(a[0],a[1],conj(a[2]),conj(a[3]))[0]};
   lap+=(f(eps)+f(-eps)-2*f(0))/eps**2;
  }
  near(lap,12*r,"round plaquette Laplacian",2e-6);
 }
 return {status:"PASS",checks,maxResidual};
}
console.log(JSON.stringify(main(),null,2));
