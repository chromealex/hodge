// QM-23 product/geometry controls, not Wilson Monte Carlo.
let seed=20261210;
function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
let tests=0,worst=0;const k=6,n=1<<k;
for(let trial=0;trial<500;trial++){
  const pmax=.0001+.4998*rand(),ps=Array.from({length:k},()=>pmax*rand()),
    w=Array.from({length:n},(_,a)=>ps.reduce((s,p,i)=>s*((a>>i)&1?p:1-p),1)),
    g=Array.from({length:n},()=>2*rand()-1);
  const norm=w.reduce((s,v,a)=>s+v*g[a]**2,0),
    energy=ps.reduce((s,p,i)=>s+w.reduce((z,v,a)=>{if((a>>i)&1)return z;return z+v*p*(g[a]-g[a|(1<<i)])**2},0),0),
    j=w[n-1]*g[n-1]**2;
  const C=[0,6,15,20,15,6,1].reduce((s,c,i)=>i?s+c*pmax**(6-i)/i:s,0);
  const bound=(pmax**3*Math.sqrt(norm)+Math.sqrt(C*energy))**2;
  worst=Math.max(worst,j-bound);
  if(j>bound+1e-12)throw Error("weighted bound");tests++;
  const en=ps.reduce((s,p)=>s+1-p,0);
  if(en<(1-pmax**3)**2/C-1e-12)throw Error("localization");tests++;
}
let geom=0;
for(let N=5;N<=12;N++){
  const key=a=>a.map(v=>(v+N)%N).join(","),z=[0,0,0],
    dirs=[0,1,2].flatMap(i=>[-1,1].map(s=>z.map((_,j)=>i===j?s:0))),
    add=(a,b)=>a.map((v,i)=>v+b[i]),near=(a,b)=>dirs.some(d=>key(add(a,d))===key(b));
  const c=[];
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let s of [-1,1]){
    let a=z.slice();a[i]=s;a[j]=-s;c.push(a);
  }
  for(let i=0;i<6;i++){
    if(near(z,c[i]))throw Error("central");
    const neighbors=dirs.map(d=>add(c[i],d));
    if(neighbors.filter(a=>dirs.some(d=>key(a)===key(d))).length!==2)throw Error("hidden");
    if(neighbors.some(a=>c.some(b=>key(a)===key(b))))throw Error("witness");geom++;
  }
}
console.log(JSON.stringify({status:"PASS",finiteProductChecks:tests,geometryChecks:geom,worstViolation:worst}));
