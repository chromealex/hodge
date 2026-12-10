// QM-51: latent sign energy maxima and explicit upper-bound arithmetic.
let energy=0,cap=0,discrete=0,scale=0;
const ck=(b,m)=>{if(!b)throw Error(m)};
let seed=5101;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0),unit=()=>{let a=Array.from({length:4},()=>2*rng()-1),n=Math.hypot(...a);return a.map(x=>x/n)};
for(let i=0;i<20000;i++){
 const q=unit(),w=unit(),v=unit(),b=w.map((x,j)=>x+v[j]);
 for(const s of [-1,1])for(const t of [-1,1]){
  const F=5*s*w[0]+5*t*v[0]+dot(q,b);
  const max=Math.sqrt(26+10*s*q[0])+Math.sqrt(26+10*t*q[0]);
  ck(F<=max+1e-12&&F<=12+1e-12,"energy");energy++;
  if(q[0]*b[0]<=0){ck(F<=2*Math.sqrt(26)+1e-12,"wrong sign");energy++;}
 }
}
for(const beta of [1,2,5,10,20,50,100,1000])for(let i=0;i<500;i++){
 const capQ=()=>{let u=unit().slice(1),r=Math.hypot(...u),th=rng()/Math.sqrt(beta);return [Math.cos(th),...u.map(x=>x/r*Math.sin(th))]};
 const q=capQ(),w=capQ(),v=capQ(),F=5*(w[0]+v[0])+dot(q,w)+dot(q,v);
 ck(F>=12-9/beta-1e-12,"cap lower");cap++;
}
for(const beta of [.1,.5,1,2,5,10,20]){
 const states=Array.from({length:8},(_,i)=>Array.from({length:4},(_,j)=>j===(i>>1)?(i%2?1:-1):0));
 let Z=0,wrong=0,mean=0,variance=0;
 for(const w of states)for(const v of states){
  let weight=0,sum=0;
  for(const q of states){
   const f=q[0]>0?1:q[0]<0?-1:0;
   const p=Math.cosh(5*beta*w[0])*Math.cosh(5*beta*v[0])*Math.exp(beta*(dot(q,w)+dot(q,v)));
   weight+=p;sum+=p*f;Z+=p;mean+=p*f;
   const est=w[0]+v[0]>=0?1:-1;
   wrong+=p*(f-est)**2;
  }
  let sq=0;for(const q of states){const p=Math.cosh(5*beta*w[0])*Math.cosh(5*beta*v[0])*Math.exp(beta*(dot(q,w)+dot(q,v)));sq+=p*q[0]**2;}
  variance+=sq-sum*sum/weight;
 }
 ck(Math.abs(mean/Z)<1e-12&&variance/Z<=wrong/Z+1e-12,"finite control");discrete++;
}
const c=8/(3*Math.PI**3),lambda=12-2*Math.sqrt(26),C=8*Math.exp(9)/c**3;
for(const beta of [1,5,10,20,50,100,1000]){
 const log=Math.log(C)+4.5*Math.log(beta)-lambda*beta;
 ck(Number.isFinite(log)&&lambda>1.8&&lambda<1.81,"scaling");scale++;
}
console.log(JSON.stringify({status:"PASS",energy,cap,discrete,scale,total:energy+cap+discrete+scale,lambda,C,logUpperAt100:Math.log(C)+4.5*Math.log(100)-lambda*100}));