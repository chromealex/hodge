// QM-31 finite geometry, cap arithmetic and model residual controls.
let seed=20261210;function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
const sum=a=>a.reduce((s,v)=>s+v,0);let geom=0,cap=0,inv=0,hybrid=0,state=0;
for(let N of [6,8,10,12]){
 const k=a=>a.map(x=>(x+N)%N).join(","),ds=[0,1,2].flatMap(i=>[-1,1].map(s=>Array.from({length:3},(_,j)=>i===j?s:0))),add=(a,b)=>a.map((v,i)=>v+b[i]),w=new Set();
 for(let x=0;x<N;x++)for(let y=0;y<N;y++)for(let z=0;z<N;z++){
  let a=[x,y,z];if((x+y+z)%2===0)continue;let j=k(add(a,[1,0,0]));
  if(w.has(j)||new Set(ds.map(d=>k(add(a,d)))).size!==6)throw Error("geometry");w.add(j);geom++;
 }if(w.size!==N**3/2)throw Error("matching");
}
for(let i=1;i<=2000;i++){
 const u=i/2000;if(u<=.5){let t=2*Math.asin(u),m=(t-Math.sin(2*t)/2)/Math.PI;if(m>8*u**3+1e-14)throw Error("cap");}
 else if(8*u**3<1)throw Error("trivial");cap++;
}
for(let B of [1,2,10,100,1e4,1e8]){
 let T=Math.cbrt(B),v=T+B/(2*T*T);if(Math.abs(v-1.5*T)>1e-10*T)throw Error("inverse");inv++;
}
for(let trial=0;trial<100;trial++){
 const n=4,k=4,p=Array.from({length:n},()=>.02+.96*rnd()),
 weights=Array.from({length:1<<n},(_,x)=>p.reduce((s,v,i)=>s*((x>>i)&1?v:1-v),1)),
 rs=Array.from({length:k},(_,i)=>weights.map((_,x)=>((x>>i)&1)?2*(2*rnd()-1):.05*(2*rnd()-1))),
 eta=Math.max(...rs.map((r,i)=>Math.max(...weights.map((_,x)=>!(x&(1<<i))?(1-p[i])*Math.abs(r[x])+p[i]*Math.abs(r[x|(1<<i)]):0)))),
 R=weights.map((_,x)=>sum(rs.map(r=>r[x]))),z=sum(weights.map((w,x)=>w*Math.exp(-R[x]))),
 ref=weights.map((w,x)=>w*Math.exp(-R[x])/z),K1=sum(weights.map((w,x)=>w*(R[x]+Math.log(z)))),K2=sum(ref.map((w,x)=>w*(-R[x]-Math.log(z))));
 if(Math.abs(Math.log(z))>k*Math.min(2,Math.exp(4*k)*eta)+1e-12||Math.max(K1,K2)>2*k*Math.min(2,Math.exp(4*k)*eta)+1e-12)throw Error("hybrid");hybrid++;
 let f=weights.map(()=>2*rnd()-1),norm=sum(weights.map((w,x)=>w*f[x]**2)),energy=0;
 for(let i=0;i<n;i++)for(let x=0;x<weights.length;x++)if(!(x&(1<<i)))energy+=weights[x]*p[i]*(f[x]-f[x|(1<<i)])**2;
 let lhs=sum(weights.map((w,x)=>w*f[x]**2*sum(rs.map(r=>Math.abs(r[x])))));
 if(lhs>(Math.sqrt(k*eta*norm)+Math.sqrt(2*energy))**2+1e-12)throw Error("state");state++;
}
console.log(JSON.stringify({status:"PASS",geom,cap,inv,hybrid,state,total:geom+cap+inv+hybrid+state}));
