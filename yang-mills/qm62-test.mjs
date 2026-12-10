// QM-62 auxiliary positive transfer commutator checks and quaternion defect geometry.
function main(){
 let checks=0,maxResidual=0; const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 const near=(a,b,m)=>{const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<1e-8,m)};
 const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
 const N=160,t=Array.from({length:N},(_,i)=>2*Math.PI*i/N);
 // Auxiliary circle transfer with constant and variable divergence-free product generators.
 // For the 1D check use a constant generator; for the local adaptive defect use quaternion algebra below.
 for(const beta of [.1,1,3,7,12])for(const H of [.4,1.3]){
  const M=t.map(x=>Math.exp(beta*H*(Math.cos(x)-1)/2));
  const T=t.map((x,i)=>t.map((y,j)=>M[i]*M[j]*Math.exp(beta*(Math.cos(x-y)-1))));
  let om=Array(N).fill(1/Math.sqrt(N)),lam=1,err=Infinity;
  for(let iter=0;iter<20000;iter++){const y=T.map(r=>dot(r,om));lam=Math.hypot(...y);const n=y.map(v=>v/lam);err=Math.max(...n.map((v,i)=>Math.abs(v-om[i])));om=n;if(err<3e-15)break}
  ok(err<3e-15,"vacuum");
  const P=T.map(row=>row.map(x=>x/lam)),W=t.map(x=>-beta*H*Math.sin(x)/2),Wp=t.map(x=>-beta*H*Math.cos(x)/2);
  const F=t.map((x,i)=>dot(P[i],om.map((v,j)=>v*(W[i]+W[j]))));
  // Vacuum derivative from eigenfunction equation: derivative U of kernel.
  const d=t.map((x,i)=>dot(P[i],om.map((v,j)=>v*(W[i]+beta*Math.sin(t[j]-x)))));
  const Pd=P.map(row=>dot(row,d)),PW=P.map(row=>dot(row,om.map((v,j)=>v*W[j])));
  let fisher=0,curv=0;
  for(let i=0;i<N;i++){near(d[i]-Pd[i],F[i],"commutator vacuum");near(F[i],om[i]*W[i]+PW[i],"force plus transfer");
   for(let j=0;j<N;j++){const p=om[i]*P[i][j]*om[j];fisher+=p*(W[i]+W[j])**2;curv+=p*(Wp[i]+Wp[j]);}}
  const diss=dot(d,d)-dot(d,Pd);
  near(fisher+2*diss,-curv,"double commutator sum rule");
  near(dot(om,F),0,"centered response");
  ok(fisher<=beta*H+1e-10,"uniform score budget");
  ok(dot(d,d)<=beta*(H+2)/4+1e-10,"vacuum derivative budget");
  // For a fixed generator W=(I+P)^-1(1-P)d: use convergent linear solve via Richardson.
  let f=Array(N).fill(0);
  for(let j=0;j<90;j++){const pf=P.map(row=>dot(row,f));f=f.map((v,i)=>v+.5*(F[i]-v-pf[i]));}
  for(let i=0;i<N;i++)near(f[i],om[i]*W[i],"effective force");
 }
 let seed=6201;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
 const sub=(a,b)=>a.map((v,i)=>v-b[i]),norm=a=>Math.hypot(...a),unit=()=>{let a=Array.from({length:4},()=>2*rng()-1);return a.map(v=>v/norm(a))},im=([a,b,c,d])=>[0,b,c,d];
 for(let j=0;j<12000;j++){
  const u=unit(),v=unit(),p=im(unit()),q=im(unit()),du=mul(p,u),dv=mul(q,v);
  const a=dot(du,v)+dot(u,dv),b=dot(mul(sub(p,q),u),v);
  near(a,b,"temporal defect");
  ok(Math.abs(a)<=norm(sub(p,q))*norm(sub(u,v))+1e-12,"quadratic temporal defect bound");
 }
 for(const r of [0,.001,.1,.5,.9,.99,.999999]){const x=(1-r)/(1+r);near(x*x*(1+r),x*(1-r),"spectral effective force");ok(x<=1-r+1e-12,"frequency weight")}
 return {status:"PASS",checks,auxiliaryTransfers:10,maxResidual};
}
console.log(JSON.stringify(main(),null,2));
