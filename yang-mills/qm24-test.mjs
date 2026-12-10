// QM-24 finite geometry, vector and projection controls; not Wilson Monte Carlo.
let seed=20261210;
function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),sub=(a,b)=>a.map((v,i)=>v-b[i]);
const rings=Array.from({length:3},(_,k)=>{
  let r=k+1,out=[];
  for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){
    let c=-a-b;
    if(Math.max(Math.abs(a),Math.abs(b),Math.abs(c))===r)out.push([a,b,c]);
  }
  return out;
});
let geometry=0,vector=0,projection=0,worst=0;
for(let N of [7,8,9,12]){
  const mod=x=>(x+N)%N,key=a=>a.map(mod).join(","),idx=a=>a.reduce((s,v)=>s*N+mod(v),0);
  for(let nu=0;nu<4;nu++){
    const dirs=[0,1,2,3].filter(i=>i!==nu);
    const enc=a=>Array.from({length:4},(_,i)=>i===nu?0:a[dirs.indexOf(i)]);
    const exceptional=new Set();
    for(let mu of dirs)for(let s of [-1,1]){
      let b=[0,0,0,0];b[mu]=s;exceptional.add(nu+":"+key(b));
      for(let n of [0,1]){
        let c=[0,0,0,0];c[mu]=s===-1?-1:0;c[nu]=n;
        exceptional.add(mu+":"+key(c));
      }
    }
    if(exceptional.size!==18)throw Error("degree");
    const seen=new Set();
    for(let r=1;r<=3;r++){
      if(rings[r-1].length!==6*r)throw Error("ring");
      for(let a of rings[r-1]){
        let k=nu+":"+key(enc(a));
        if(seen.has(k)||exceptional.has(k))throw Error("geometry");
        seen.add(k);geometry++;
      }
    }
  }
  const sites=[];
  for(let x=0;x<N;x++)for(let y=0;y<N;y++)for(let z=0;z<N;z++)sites.push([x,y,z]);
  const maps=rings.map(r=>r.map(a=>sites.map(x=>idx(x.map((v,i)=>v+a[i])))));
  const dif=(g,ms)=>ms.reduce((s,m)=>s+m.reduce((ss,j,i)=>{
    const a=sub(g[i],g[j]);return ss+dot(a,a);
  },0),0);
  for(let trial=0;trial<30;trial++){
    const g=sites.map(x=>trial%3===0?[Math.sin(2*Math.PI*x[0]/N),Math.cos(2*Math.PI*x[1]/N)]:[rnd()-.5,rnd()-.5]);
    let d=dif(g,maps[0]);
    for(let r=2;r<=3;r++){
      let q=dif(g,maps[r-1])-r**3*d;worst=Math.max(worst,q);
      if(q>1e-8)throw Error("vector");vector++;
    }
  }
  for(let trial=0;trial<50;trial++){
    let a=trial*.029+.01,u=[1,0],v=[Math.cos(a),Math.sin(a)];
    let f=trial%2===0?[Math.sin(a/2),-Math.cos(a/2)]:[rnd()-.5,rnd()-.5];
    let g=sites.map((x,i)=>i===0?u.map(t=>t*dot(u,f)):i===N*N?v.map(t=>t*dot(v,f)):trial%2&&rnd()<.03?f.slice():[0,0]);
    let h=g.reduce((s,a)=>s+dot(a,a),0),d=dif(g,maps[0])/2,total=g.reduce((s,a)=>s.map((v,i)=>v+a[i]),[0,0]);
    let h2=dot(total,total);
    if(h2+1e-8<19*h-36*d)throw Error("operator");projection++;
  }
}
const p=1/400,C=[0,6,15,20,15,6,1].reduce((s,c,k)=>k?s+c*p**(6-k)/k:s,0);
const delta=(p**3+Math.sqrt(5.5*C))**2;
if(delta>=.94)throw Error("delta");
console.log(JSON.stringify({status:"PASS",geometry,vector,projection,constantChecks:1,total:geometry+vector+projection+1,delta,worst}));
