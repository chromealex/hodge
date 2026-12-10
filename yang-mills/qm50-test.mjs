// QM-50: finite harmonic/Gram and constants checks, not physical gap verification.
let harmonic=0,gram=0,geometry=0,scaling=0;
const ck=(b,m)=>{if(!b)throw Error(m)};
let seed=5001;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0),unit=()=>{const v=Array.from({length:4},()=>2*rng()-1),n=Math.hypot(...v);return v.map(x=>x/n)};
const char=(k,t)=>Math.abs(t-1)<1e-14?1:Math.abs(t+1)<1e-14?(-1)**k:Math.sin((k+1)*Math.acos(t))/((k+1)*Math.sqrt(1-t*t));
for(let k=1;k<=256;k++)for(let j=0;j<=512;j++){let t=Math.cos(Math.PI*j/512);ck(Math.abs(char(k,t))<=1-(1-t*t)/3+1e-10,"zonal");harmonic++}
for(let n of [2,3,5,8,16])for(let q=0;q<100;q++){
 const a=Array.from({length:n},unit),p=a.map(()=>rng()+.001),s=p.reduce((s,x)=>s+x,0);for(let i=0;i<n;i++)p[i]/=s;
 const d=Math.min(...a.map(v=>a.reduce((s,w,j)=>s+p[j]*(1-dot(v,w)**2),0)));
 for(let k of [1,2,3,4,8,16,32,64]){
  const M=a.map((v,i)=>a.map((w,j)=>Math.sqrt(p[i]*p[j])*char(k,Math.max(-1,Math.min(1,dot(v,w))))));
  for(let i=0;i<n;i++){let r=M[i].reduce((s,x,j)=>s+Math.abs(x)*Math.sqrt(p[j]/p[i]),0);ck(r<=1-d/3+1e-10,"Schur");gram++}
 }
}
for(let j=0;j<6000;j++){const h=unit().map(x=>4*rng()*x),v=unit(),w=unit(),n=unit();let b=h.map((x,i)=>x+v[i]+w[i]),norm=Math.hypot(...b),p=b.map((x,i)=>x-dot(b,n)*n[i]);ck(norm<=6+1e-12&&dot(p,p)<=norm*norm+1e-12,"axis");geometry++}
const C0=3*Math.PI**3*Math.exp(.5)/8,kappa=11/(3*Math.PI**2);
for(const beta of [0,.001,.1,1,2,5,20,100]){
 const D5=C0*(1+5*beta)**1.5;
 const e=1/(2*D5),disp=e/72,c=(8/9)/(432*D5);
 ck(Math.abs(disp*144*D5-1)<1e-14,"dispersion");scaling++;
 ck(c>0&&c<1,"constant");scaling++;
 for(let M of [1,10,100,1000]){const logGap=Math.log(c)-12*beta-12*beta*M-Math.log(M);ck(logGap<=0,"gap");scaling++}
}
ck(1-12*kappa<0,"scale fails");scaling++;
console.log(JSON.stringify({status:"PASS",harmonic,gram,geometry,scaling,total:harmonic+gram+geometry+scaling,C0,kappa}));