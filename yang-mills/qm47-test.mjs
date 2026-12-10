// QM-47 deterministic checks of cap bound, common-component variance, incidence and scaling.
let cap=0,mixture=0,geometry=0,scale=0;
const ck=(b,m)=>{if(!b)throw Error(m)};
let seed=71047;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),unit=()=>{let a=Array.from({length:4},()=>2*rand()-1),n=Math.hypot(...a);return a.map(v=>v/n)};
for(const h of [2.01,2.5,3,3.5,3.9,4])for(const beta of [1,2,5,20,100])for(let q=0;q<200;q++){
 const v=unit(),w=unit(),B=v.map((x,i)=>x+w[i]+(i===0?h:0));
 const z=unit().slice(1),r=Math.hypot(...z),theta=rand()/beta,x=[Math.cos(theta),...z.map(v=>v/r*Math.sin(theta))];
 ck(Math.hypot(...B)-B[0]<=2/h+1e-12,"tangent");cap++;
 ck(Math.hypot(...B)-dot(B,x)<=2/h+6/beta+1e-12,"cap");cap++;
}
for(const delta of [.001,.01,.1,.4,.8,1])for(let j=0;j<300;j++){
 const norm=a=>{let s=a.reduce((s,v)=>s+v,0);return a.map(v=>v/s)};
 const sigma=norm(Array.from({length:5},()=>rand()+.001)), weights=norm(Array.from({length:4},()=>rand()+.001));
 const rows=weights.map(()=>norm(Array.from({length:5},()=>rand()+.001)).map((v,i)=>delta*sigma[i]+(1-delta)*v));
 const f=sigma.map(()=>2*rand()-1),marg=sigma.map((_,i)=>weights.reduce((s,v,j)=>s+v*rows[j][i],0)),mean=dot(marg,f);
 const variance=dot(marg,f.map(v=>(v-mean)**2)),remain=weights.reduce((s,v,j)=>s+v*dot(rows[j],f.map(x=>(x-dot(rows[j],f))**2)),0);
 ck(remain+1e-12>=delta*variance,"minorization");mixture++;
}
for(const N of [4,6,8,12]){
 const shift=(p,i)=>p.map((v,j)=>j===i?(v+1)%N:v),col=(p,i)=>2*i+p.reduce((s,v,j)=>s+(j===i?0:v),0)%2;
 for(let x=0;x<N;x++)for(let y=0;y<N;y++)for(let z=0;z<N;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const p=[x,y,z];ck(new Set([col(p,i),col(shift(p,j),i),col(p,j),col(shift(p,i),j)]).size===4,"color");geometry++;
 }
}
const kappa=11/(3*Math.PI**2),h0=3.9,gamma=1-10*kappa/h0;
ck(gamma>0&&1-12*kappa/h0<0,"scale");scale++;
for(const b of [1,2,10,100])for(let m=1;m<=5;m++){
 const logd=m*(Math.log(8/(3*Math.PI**3))-6-3*Math.log(b)-2*b/h0);
 ck(logd<0,"minorization size");scale++;
}
console.log(JSON.stringify({status:"PASS",cap,mixture,geometry,scale,total:cap+mixture+geometry+scale,gamma}));