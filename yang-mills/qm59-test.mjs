// QM-59: radial quadrature and abstract tensor spectral controls.
function main(){
 let checks=0,maxRatio=0; const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 let seed=5901;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const C=Math.PI**2/2,N=8192,step=Math.PI/N;
 for(const H of [0,.001,.1,1,3,6,12,30,60,120,300]){
  const mode=Math.acos(H===0?0:H/(Math.hypot(H,1)+1));
  for(let j=0;j<24;j++){
   const a=Array.from({length:6},()=>2*rng()-1);
   const f=t=>a.reduce((s,x,k)=>s+x*Math.cos((k+1)*t),0);
   const d=t=>a.reduce((s,x,k)=>s-x*(k+1)*Math.sin((k+1)*t),0);
   let wsum=0,avg=0,m2=0,e=0,anch=0;
   for(let i=1;i<N;i++){const t=i*step,w=Math.sin(t)**2*Math.exp(H*(Math.cos(t)-1)),v=f(t);wsum+=w;avg+=w*v;m2+=w*v*v;e+=w*d(t)**2;anch+=w*(v-f(mode))**2;}
   const var0=m2-avg*avg/wsum;
   ok(var0<=anch+1e-10,"variance anchor");ok(anch<=C*e+1e-10,"unimodal radial Poincare");
   maxRatio=Math.max(maxRatio,var0/e);
  }
  for(let j=1;j<N-1;j++){
   const t=j*step,der=2*Math.cos(t)/Math.sin(t)-H*Math.sin(t);
   ok((t-mode)*der<=1e-10,"unimodality");
  }
 }
 for(let m=1;m<=12;m++)for(let j=0;j<24;j++){
  const rho=Array.from({length:m},()=>.5*Math.exp(-10*rng()));
  const lam=rho.map(r=>1/(C*r)+rng()*8);
  let variance=0,D=0,err=0,E=0,wgrad=0,raw=0;
  for(let mask=1;mask<(1<<m);mask++){
   let x=0,wr=0;for(let i=0;i<m;i++)if(mask&(1<<i)){x+=lam[i];wr+=lam[i]*rho[i]}
   const w=rng()**2;variance+=w;D+=w*x/(1+x);err+=w*(x/(1+x))**2;E+=w*x/(1+x)**2;wgrad+=w*x/(1+x)**2;raw+=w*wr/(1+x)**2;
  }
  ok(D<=variance+1e-9,"upper bounded form");
  ok(D+1e-9>=2/(C+2)*variance,"lower bounded form");
  ok(Math.abs(D-err-E)<=1e-9*Math.max(1,D),"resolvent identity");
  ok(raw<=wgrad+1e-9&&wgrad<=D+1e-9,"collective weighted gradient");
 }
 for(const m of [4,16,64,256,1024,4096,65536]){
  const bad=1/Math.sqrt(m),good=1/2,A=2;
  for(const t of [bad/2,bad,bad*1.1,good,1]){
   const p=(t>=bad?1/m:0)+(t>=good?1-1/m:0);
   ok(p<=Math.min(1,A*A*t*t)+1e-12,"quadratic tail obstruction");
  }
  ok(bad<=.5&&1/bad>=2,"localized state energy");
 }
 return {status:"PASS",checks,radialModels:11,radialFunctions:264,productModels:288,maxRatio};
}
console.log(JSON.stringify(main(),null,2));
