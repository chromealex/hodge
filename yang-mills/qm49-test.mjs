// QM-49: algebra and numerical sanity controls, not Wilson spectrum.
let rotations=0,geometry=0,spectral=0,scaling=0;
const ck=(b,m)=>{if(!b)throw Error(m)};
let seed=4901;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
const unit=()=>{let a=Array.from({length:4},()=>2*rng()-1),n=Math.hypot(...a);return a.map(x=>x/n)};
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),err=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
const kick=(n,q,C)=>mul(mul(mul(n,C),mul(inv(n),q)),inv(C));
for(let i=0;i<6000;i++){
 const n=unit(),q=unit(),u=unit(),v=unit(),C=mul(mul(mul(u,v),inv(u)),inv(v)),p=kick(n,q,C);
 ck(Math.abs(dot(n,q)-dot(n,p))<1e-12,"action");rotations++;
 ck(Math.abs(dot(p,p)-1)<1e-12&&err(kick(n,p,inv(C)),q)<1e-12,"inverse");rotations++;
 const L=unit(),R=unit(),move=x=>mul(mul(L,x),inv(R)),c=mul(mul(R,C),inv(R));
 ck(err(kick(move(n),move(q),c),move(p))<1e-12,"gauge");rotations++;
}
for(const N of [4,6,8,12]){
 const shift=(p,i)=>p.map((v,j)=>j===i?(v+1)%N:v),col=(p,i)=>2*i+p.reduce((s,v,j)=>s+(j===i?0:v),0)%2;
 for(let x=0;x<N;x++)for(let y=0;y<N;y++)for(let z=0;z<N;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const p=[x,y,z];ck(new Set([col(p,i),col(shift(p,j),i),col(p,j),col(shift(p,i),j)]).size===4,"color");geometry++;
 }
}
for(let l=1;l<=256;l++){const r=1/(2*l+1)**2;ck(r>0&&r<=1/9,"angular");spectral++}
for(let j=0;j<1000;j++){
 let l=Array.from({length:1+Math.floor(12*rng())},()=>Math.floor(8*rng())),r=l.reduce((s,v)=>s/(2*v+1)**2,1);
 ck(l.every(x=>x===0)?r===1:r<=1/9+1e-15,"tensor");spectral++;
}
const eig=A=>{let t=A[0][0]+A[1][1],q=Math.hypot(A[0][0]-A[1][1],2*A[0][1]);return [(t+q)/2,(t-q)/2]};
const sub=(A,B)=>A.map((r,i)=>r.map((v,j)=>v-B[i][j]));
const I=[[1,0],[0,1]];
const resol=(A,n)=>{let b=A[0][0]*n+1,c=A[0][1]*n,d=A[1][1]*n+1,det=b*d-c*c;return sub(I,[[d/det,-c/det],[-c/det,b/det]])};
const psd=(r,s,t)=>[[r*Math.cos(t)**2+s*Math.sin(t)**2,(r-s)*Math.cos(t)*Math.sin(t)],[(r-s)*Math.cos(t)*Math.sin(t),r*Math.sin(t)**2+s*Math.cos(t)**2]];
for(let j=0;j<1000;j++){
 let A=psd(.49*rng(),.49*rng(),rng()*Math.PI),D=psd(.49*rng(),.49*rng(),rng()*Math.PI),B=A.map((r,i)=>r.map((v,k)=>v+D[i][k]));
 for(const n of [1,2,10,100,10000]){ck(eig(sub(resol(B,n),resol(A,n)))[1]>=-1e-11,"operator monotone");spectral++}
}
for(const n of [1,2,3,10,100,10000])for(let j=0;j<=1000;j++){
 const x=j/1000,b=n*x/(1+n*x),p=1-(1-x)**n;
 ck(p>=b-1e-12&&1-Math.exp(-n*x)<=2*b+1e-12,"acceleration");scaling++;
}
console.log(JSON.stringify({status:"PASS",rotations,geometry,spectral,scaling,total:rotations+geometry+spectral+scaling}));