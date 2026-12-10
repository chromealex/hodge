// QM-52: deterministic geometry, curvature and tilted-mixture barrier arithmetic.
let geometry=0,barrier=0,scale=0;
const ck=(b,m)=>{if(!b)throw Error(m)};
let seed=5201;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0),unit=()=>{let a=Array.from({length:4},()=>2*rng()-1),n=Math.hypot(...a);return a.map(x=>x/n)};
for(const h of [2.01,2.5,3,3.9,4])for(let i=0;i<2000;i++){
 const w=unit(),v=unit(),b=w.map((x,j)=>x+v[j]),B=b.map((x,j)=>x+(j===0?h:0)),r=Math.hypot(...B);
 ck(r>=h-2-1e-12&&B[0]>0,"field");geometry++;
 ck(Math.hypot(...B.slice(1))/r<=2/h+1e-12,"cone");geometry++;
 const q=unit(),t=Math.acos(q[0]),alpha=Math.asin(2/h);
 if(t>=alpha){ck(r-dot(B,q)>=(h-2)*(1-Math.cos(t-alpha))-1e-12,"tail");geometry++;}
 const qflip=[-q[0],...q.slice(1)];
 if(q[0]>=0){ck(dot(B,q)-dot(B,qflip)>=2*(h-2)*q[0]-1e-12,"reflection");geometry++;}
 const sgn=[-1,1];
 for(const s of sgn)for(const z of sgn){
  const F=h*q[0]+5*s*w[1]+5*z*v[1]+dot(q,b);
  if(q[1]*b[1]<=0){ck(F<=h+2*Math.sqrt(26)+1e-12,"transverse barrier");barrier++;}
 }
}
const q=[Math.sqrt(3)/2,.5,0,0],u=q.map((x,i)=>(x+(i===1?5:0))/Math.sqrt(31)),c0=8/(3*Math.PI**3);
for(const h of [2.01,2.5,3,3.9,4]){
 const F=h*q[0]+10*u[1]+2*dot(q,u),lambda=F-h-2*Math.sqrt(26);
 ck(Math.abs(F-(h*Math.sqrt(3)/2+2*Math.sqrt(31)))<1e-12&&lambda>.4,"barrier lower");barrier++;
 for(const beta of [1,2,10,50,100,1000]){const logC=Math.log(8)+18-3*Math.log(c0),logUpper=logC+9*Math.log(beta)-lambda*beta;ck(Number.isFinite(logUpper),"scale");scale++;}
}
const h0=3.9,kappa=11/(3*Math.PI**2),alpha=Math.asin(2/h0),d=(h0-2)*(1-2/h0);
ck(d>0&&kappa*d>1-2*kappa,"hemisphere exponent");scale++;
console.log(JSON.stringify({status:"PASS",geometry,barrier,scale,total:geometry+barrier+scale,alphaDegrees:alpha*180/Math.PI,hemisphereExponent:d,physicalExponent:kappa*d,transverseBarrierAt4:2*(Math.sqrt(31)-Math.sqrt(26))-4*(1-Math.sqrt(3)/2)}));