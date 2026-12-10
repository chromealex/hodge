// QM-22 deterministic finite controls, not Wilson Monte Carlo.
let seed=20261210;
function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
function q(){let a;do{a=Array.from({length:4},()=>2*rand()-1)}while(a.reduce((s,v)=>s+v*v,0)>1||a.every(v=>v===0));const l=Math.hypot(...a);return a.map(v=>v/l)}
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), add=(a,b)=>a.map((v,i)=>v+b[i]);
const e=[1,2,3].flatMap(i=>[-1,1].map(s=>Array.from({length:4},(_,j)=>i===j?s:0)));
let count=0,min=Infinity;const M=6*Math.sqrt(2);
for(let n=0;n<10000;n++){
  const t=q(),p=e.map(v=>Math.hypot(...add(t,v))).reduce((a,b)=>a+b,0);
  if(p>M+1e-12)throw Error("upper");count++;
  let bound=p;
  if(Math.abs(t[0])>=.5){let v=add(t,e[0]);bound-=Math.hypot(...v)-Math.hypot(...v.slice(1));}
  if(M-bound<1/16-1e-12)throw Error("barrier");
  min=Math.min(min,M-bound);count++;
}
let geom=0;
for(let N of [5,6,7,8]){
  const k=a=>a.map(v=>(v+N)%N).join(",");let z=[0,0,0];
  let dirs=[0,1,2].flatMap(i=>[-1,1].map(s=>z.map((_,j)=>i===j?s:0)));
  const fixed=new Map(), inner=new Set([k(z),...dirs.map(k)]);
  for(let a of dirs){
    let i=a.findIndex(v=>v!==0);
    for(let b of dirs){
      let j=b.findIndex(v=>v!==0);if(i===j)continue;
      let corner=add(a,b),v=[a[i]*b[j],0,0,0];
      if(fixed.has(k(corner))&&dot(fixed.get(k(corner)),v)!==1)throw Error("corner conflict");
      fixed.set(k(corner),v);
    }
    fixed.set(k(add(a,a)),[0,...a]);
  }
  if(fixed.size!==18||[...fixed.keys()].some(x=>inner.has(x)))throw Error("collision");geom++;
  for(let trial=0;trial<100;trial++){
    const vals=new Map([[k(z),q()],...dirs.map(a=>[k(a),q()])]);
    for(const [x,v] of fixed)vals.set(x,v);
    let sum=0;let seen=new Set();
    for(const a of [z,...dirs])for(const b of dirs){
      const ka=k(a),kb=k(add(a,b)),edge=[ka,kb].sort().join("|");
      if(seen.has(edge))continue;seen.add(edge);sum+=dot(vals.get(ka),vals.get(kb));
    }
    let expected=dirs.reduce((s,a)=>s+dot(vals.get(k(a)),add(vals.get(k(z)),[0,...a])),0);
    if(Math.abs(sum-expected)>1e-12)throw Error("action");geom++;
  }
}
console.log(JSON.stringify({status:"PASS",barrierChecks:count,geometryAndActionChecks:geom,minSampledBarrier:min}));
