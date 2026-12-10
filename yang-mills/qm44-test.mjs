// QM-44 finite two-layer algebra checks, not a simulation of Wilson vacuum.
let local=0,sharp=0,scaling=0,obstruction=0;
const ck=(x,msg)=>{if(!x)throw Error(msg)};
let seed=12345678;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
for(const m of [1,2,3,4])for(const beta of [.01,.2,1,2,4])for(let q=0;q<32;q++){
 const n=2**m,A=Array.from({length:n},()=>Math.exp(6*rnd()-3)),f=A.map(()=>2*rnd()-1);
 const w=A.map((a,x)=>A.map((b,y)=>{let diff=0;for(let i=0;i<m;i++)diff+=((x^y)>>i)&1;return a*b*Math.exp(-2*beta*diff)}));
 const nu=w.map(r=>r.reduce((s,v)=>s+v,0)),Z=nu.reduce((s,v)=>s+v,0);
 const left=w.reduce((s,r,y)=>{const mean=r.reduce((v,p,x)=>v+p*f[x],0)/nu[y];return s+r.reduce((v,p,x)=>v+p*(f[x]-mean)**2,0)},0)/Z;
 for(let mask=1;mask<n;mask++){
  let block=0,variance=0;for(let i=0;i<m;i++)block+=(mask>>i)&1;
  for(let base=0;base<n;base++)if(!(base&mask)){
   const xs=Array.from({length:n},(_,x)=>x).filter(x=>(x&~mask)===base);
   const p=xs.reduce((s,x)=>s+nu[x],0),mean=xs.reduce((s,x)=>s+nu[x]*f[x],0)/p;
   variance+=xs.reduce((s,x)=>s+nu[x]*(f[x]-mean)**2,0)/Z;
  }
  ck(left+1e-12>=variance/Math.cosh(block*beta)**2,"conditional form");local++;
 }
}
for(const beta of [.001,.02,.1,.5,1,2,4,8]){
 const z=Math.exp(-2*beta),r=(1-z)/(1+z);
 ck(Math.abs((1-r*r)-1/Math.cosh(beta)**2)<1e-14,"sharp");sharp++;
}
const kappa=11/(3*Math.PI**2),gamma=1-2*kappa;
ck(gamma>0,"physical exponent");scaling++;
for(const L of [2,10,20,50,100]){const a=Math.exp(-L),beta=kappa*L;
 ck(Math.abs(Math.log(2*a*Math.cosh(beta)**2)-(-gamma*L+2*Math.log1p(Math.exp(-2*beta))-Math.log(2)))<1e-12,"scale");scaling++;
}
for(const m of [2,4,8,16,64,256])for(const r of [.1,.5,.9,.99]){
 ck((1-r**(2*m))/m<=1/m,"parity obstruction");obstruction++;
}
console.log(JSON.stringify({status:"PASS",local,sharp,scaling,obstruction,total:local+sharp+scaling+obstruction,kappa,gamma}));