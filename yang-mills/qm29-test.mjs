// QM-29 deterministic geometry/action and barrier controls.
let seed=20261210;function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),add=(a,b)=>a.map((v,i)=>v+b[i]),dirs=[0,1,2].flatMap(i=>[-1,1].map(s=>Array.from({length:3},(_,j)=>i===j?s:0))),pent=Array.from({length:5},(_,i)=>[0,Math.cos(2*Math.PI*i/5),Math.sin(2*Math.PI*i/5),0]);
let geom=0,action=0,barrier=0;
function quat(){let a;do{a=Array.from({length:4},()=>2*rnd()-1)}while(Math.hypot(...a)>1||Math.hypot(...a)===0);return a.map(v=>v/Math.hypot(...a))}
for(const N of [6,8,10,12]){
const key=a=>a.map(v=>(v+N)%N).join(","),z=[0,0,0],fixed=new Map();
for(const a of dirs)for(const b of dirs){let i=a.findIndex(v=>v!==0),j=b.findIndex(v=>v!==0);if(i===j)continue;let k=key(add(a,b)),v=a[i]*b[j];if(fixed.has(k)&&fixed.get(k)!==v)throw Error("corner");fixed.set(k,v)}
if(fixed.size!==12)throw Error("corner count");
for(let j=0;j<6;j++){let ax=dirs.map(a=>key(add(a,a)));if(new Set(ax).size!==6||ax.some(k=>fixed.has(k)||k===key(z)))throw Error("axial");const A=dirs.map((_,i)=>i===j?[1,0,0,0]:pent[(i<j?i:i-1)]);
for(let i=0;i<6;i++){let a=dirs[i],neigh=dirs.map(b=>key(add(a,b)));if(!neigh.includes(key(z))||!neigh.includes(ax[i])||neigh.filter(k=>fixed.has(k)).reduce((s,k)=>s+fixed.get(k),0)!==0||neigh.filter(k=>fixed.has(k)).length!==4)throw Error("staple");geom++}
for(let trial=0;trial<100;trial++){const q=quat(),rs=dirs.map(()=>quat());let f=0;for(let i=0;i<6;i++)for(const b of dirs){const k=key(add(dirs[i],b)),v=k===key(z)?q:k===ax[i]?A[i]:[fixed.get(k),0,0,0];f+=dot(rs[i],v)}const g=rs.reduce((s,r,i)=>s+dot(r,add(q,A[i])),0);if(Math.abs(f-g)>1e-12)throw Error("action");action++}}}
const M=2+5*Math.sqrt(2),gap=2-Math.sqrt(2);for(let trial=0;trial<10000;trial++){let q=quat();for(const s of [-1,1]){const phi=Math.hypot(...add(q,[s,0,0,0]))+pent.reduce((a,v)=>a+Math.hypot(...add(q,v)),0);if(phi>M+1e-12||s*q[0]<=0&&phi>M-gap+1e-12)throw Error("barrier");barrier++;}}
console.log(JSON.stringify({status:"PASS",geom,action,barrier,total:geom+action+barrier,gap}));
