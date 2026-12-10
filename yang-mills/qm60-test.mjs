// QM-60 auxiliary conditional product score and localization controls; not Wilson simulation.
function main(){
 let checks=0,maxResidual=0; const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 const near=(a,b,m)=>{const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<1e-10,m)};
 let seed=6001;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const sign=(v,i)=>v&(1<<i)?1:-1;
 for(let m=4;m<=6;m++)for(let trial=0;trial<20;trial++){
  const n=1<<m, beta=.1+5*rng(), a=Array.from({length:m},()=>.5*rng()), b=Array.from({length:m},()=>.5*rng()), k=Array.from({length:2},()=>Array.from({length:n},()=>2*rng()-1));
  let energy=0, inv=0, tail=0, inner=0, outer=0, residualEnergy=0, fullEnergy=0, residual=0;
  const t=1/Math.sqrt(m), A=2, B=2*A, tailBound=Math.min(1,A*A*t*t);
  for(let u=0;u<n;u++)for(let w=0;w<m;w++){
   // Conditional exterior E may depend on u but not on the independent witness label w.
   const pE=.15+.7*(u+1)/(n+1), probs=[1-pE,pE], weight=1/(n*m);
   const means=[],vars=[],cs=[],first=[],scores=[];
   for(let e=0;e<2;e++){
    const mu=a.map((x,l)=>Math.tanh(x*sign(u,l)+b[l]*(2*e-1)));
    const pv=Array.from({length:n},(_,v)=>mu.reduce((p,x,l)=>p*(1+x*sign(v,l))/2,1));
    const avg=pv.reduce((s,p,v)=>s+p*k[e][v],0);
    const variance=pv.reduce((s,p,v)=>s+p*(k[e][v]-avg)**2,0);
    const cov=mu.map((x,l)=>pv.reduce((s,p,v)=>s+p*(k[e][v]-avg)*(sign(v,l)-x),0));
    const f=cov.map((x,l)=>x*x/(1-mu[l]**2));
    ok(f.reduce((s,x)=>s+x,0)<=variance+1e-10,"first-order ANOVA");
    near(pv.reduce((s,x)=>s+x,0),1,"product normalization");
    for(let l=0;l<m;l++)ok(cov[l]**2<=f[l]+1e-10,"score CS");
    means.push(avg);vars.push(variance);cs.push(cov);first.push(f);scores.push(mu);
   }
   const g=probs.reduce((s,p,e)=>s+p*means[e],0);
   const vInner=probs.reduce((s,p,e)=>s+p*vars[e],0),vOuter=probs.reduce((s,p,e)=>s+p*(means[e]-g)**2,0);
   inner+=weight*vInner;outer+=weight*vOuter;energy+=weight*(vInner+vOuter);
   for(let l=0;l<m;l++){
    const mu=probs.reduce((s,p,e)=>s+p*scores[e][l],0);
    const I=beta*probs.reduce((s,p,e)=>s+p*cs[e][l],0);
    const R=beta*probs.reduce((s,p,e)=>s+p*(means[e]-g)*(scores[e][l]-mu),0);
    const full=beta*probs.reduce((s,p,e)=>s+p*(cs[e][l]+means[e]*scores[e][l]-g*mu),0);
    near(I+R,full,"total covariance");
    ok(I**2<=beta**2*probs.reduce((s,p,e)=>s+p*first[e][l],0)+1e-10,"Jensen");
    const rho=l===w?t:.5;
    inv+=weight*I**2/rho;tail+=weight*(rho<=t&&l===w?I**2:0);residualEnergy+=weight*R**2;fullEnergy+=weight*full**2;
   }
  }
  near(energy,inner+outer,"total variance");ok(inv<=B*beta**2*inner+1e-10,"weighted innovation");
  // For m=4 all rho=.5, use the actual full threshold event in the comparison.
  ok(tail<=tailBound*beta**2*inner+1e-10,"innovation bad witness");
  ok(residualEnergy<=m*beta**2*outer+1e-10,"residual bound");
  ok(fullEnergy<=2*(beta**2*inner+residualEnergy)+1e-10,"full split");
 }
 for(const m of [1,8,64,1024]){
  const r=.8,p=.35,variance=4*p*(1-p),cov=r*variance;
  ok(cov>0,"latent-only residual");near(m*cov**2,m*r*r*variance**2,"extensive coherent residual");
 }
 return {status:"PASS",checks,models:60,maxResidual};
}
console.log(JSON.stringify(main(),null,2));
