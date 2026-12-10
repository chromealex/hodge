// QM-33 deterministic strip geometry and truncated character controls.
let seed=20261210;function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),add=(a,b)=>a.map((v,i)=>v+b[i]),sc=(a,t)=>a.map(v=>v*t),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],mul=(a,b)=>[a[0]*b[0]-dot(a.slice(1),b.slice(1)),...add(add(sc(a.slice(1),b[0]),sc(b.slice(1),a[0])),cross(a.slice(1),b.slice(1)))],inv=a=>[a[0],...sc(a.slice(1),-1)];
function q(){let a;do{a=Array.from({length:4},()=>2*rnd()-1)}while(Math.hypot(...a)>1||Math.hypot(...a)===0);return sc(a,1/Math.hypot(...a))}
let geom=0,gauge=0,coeff=0,parseval=0,kernel=0,hess=0;
for(let N of [4,5,6,8])for(let n of [4,5,8,16]){
 let key=(x,i)=>i+":"+x.map((v,j)=>(v+(j===0?n:N))%(j===0?n:N)).join(","),links=new Set(),faces=new Set();
 for(let t=0;t<n;t++)links.add(key([t,0,0,0],1));
 for(let t=0;t<n;t++){let e=[t,0,0,0],privateOpp=new Set();
  for(let j of [0,2,3])for(let s of [-1,1]){
   let p=e.slice();if(s===-1)p[j]--;let pi=p.slice(),pj=p.slice();pi[1]++;pj[j]++;
   let f=[key(p,1),key(pi,j),key(pj,1),key(p,j)];
   faces.add(f.slice().sort().join("|"));
   if(j!==0){if(f.filter(v=>links.has(v)).length!==1)throw Error("spatial independence");privateOpp.add(f[0]===key(e,1)?f[2]:f[0]);}
   else if(f.filter(v=>links.has(v)).length!==2)throw Error("time strip");geom++;
  }if(privateOpp.size!==4)throw Error("private staples");
 }if(faces.size!==5*n)throw Error("incidence count");
 for(let trial=0;trial<20;trial++){
  let A=Array.from({length:n},q),B=Array.from({length:n},q),Q=Array.from({length:n},q),G=Array.from({length:n},q),J=Array.from({length:n},q);
  const val=(A,B,Q)=>A.reduce((s,a,t)=>s+mul(mul(mul(Q[t],B[t]),inv(Q[(t+1)%n])),inv(a))[0],0);
  const a=A.map((v,t)=>mul(mul(G[t],v),inv(G[(t+1)%n]))),b=B.map((v,t)=>mul(mul(J[t],v),inv(J[(t+1)%n]))),z=Q.map((v,t)=>mul(mul(G[t],v),inv(J[t])));
  if(Math.abs(val(A,B,Q)-val(a,b,z))>1e-12)throw Error("gauge");gauge++;
 }
}
const C0=3*Math.PI**3*Math.exp(.5)/8;
const chi=(d,x)=>Math.abs(Math.sin(x))<1e-10?(x<1?d:((-1)**(d-1))*d):Math.sin(d*x)/Math.sin(x);
for(let beta of [.1,1,2,4,8,16,32,64,128]){
 const M=4096,ds=128,theta=Array.from({length:M},(_,i)=>(i+.5)*Math.PI/M),w=theta.map(x=>Math.exp(beta*(Math.cos(x)-1))),sin=theta.map(Math.sin),Z=w.reduce((s,v,i)=>s+v*sin[i]**2,0),D=C0*(1+beta)**1.5,r=4*beta/(4*beta+1),a=Array.from({length:ds},(_,j)=>w.reduce((s,v,i)=>s+v*sin[i]*Math.sin((j+1)*theta[i]),0)/((j+1)*Z));
 for(let d=2;d<=ds;d++){if(a[d-1]>r+1e-10||a[d-1]<-1e-10)throw Error("coeff");coeff++;}
 let S=a.reduce((s,v,i)=>s+(i+1)**2*v*v,0),G=a.reduce((s,v,i)=>s+(i+1)**2*((i+1)**2-1)*v*v,0);
 if(S>D+1e-9||G>beta*beta*D+1e-9)throw Error("parseval");parseval+=2;
 for(let n of [4,8,16,64,256]){
  let T=a.reduce((s,v,i)=>i?s+(i+1)**2*Math.max(0,v)**n:s,0),delta=D*r**(n-2),H=a.reduce((s,v,i)=>i?s+(i+1)**2*((i+1)**2-1)*Math.max(0,v)**n/3:s,0)/(1+T);
  if(T>delta+1e-10||H>beta*beta*D*r**(n-2)/3+1e-10)throw Error("tail");hess++;
  for(let trial=0;trial<30;trial++){let u=rnd()*Math.PI,v=rnd()*Math.PI,K=a.reduce((s,x,i)=>s+Math.max(0,x)**n*chi(i+1,u)*chi(i+1,v),0);if(Math.abs(K-1)>delta+1e-9)throw Error("kernel");kernel++;}
 }
}
console.log(JSON.stringify({status:"PASS",geom,gauge,coeff,parseval,kernel,hess,total:geom+gauge+coeff+parseval+kernel+hess}));
