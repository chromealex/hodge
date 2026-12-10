// QM-30 deterministic geometry and scalar controls, not Wilson Monte Carlo.
const dirs=[0,1,2].flatMap(i=>[-1,1].map(s=>Array.from({length:3},(_,j)=>i===j?s:0))),sum=a=>a.reduce((s,v)=>s+v,0);let geom=0,coeff=0,scalar=0,errors=0;
for(const N of [6,8,10,12,16]){
 const k=a=>a.map(v=>(v+N)%N).join(","),add=(a,b)=>a.map((v,i)=>v+b[i]),zero=[0,0,0],selected=new Set(dirs.map(k)),centres=new Map();
 for(const a of dirs)for(const d of dirs){const x=add(a,d);centres.set(k(x),x)}
 for(const [id,x] of centres){const n=dirs.filter(d=>selected.has(k(add(x,d)))).length;if(id===k(zero)?n!==6:n>2)throw Error("isolation");geom++;}
 for(let mask=0;mask<64;mask++){const sign=dirs.map((_,i)=>mask>>i&1?1:-1);for(const [id,x] of centres){const indices=dirs.map((d,i)=>i).filter(i=>dirs.some(d=>k(add(x,d))===k(dirs[i])));if(id!==k(zero)&&indices.length>2)throw Error("other star");coeff++;}}
}
function logZ(t){if(!t)return 0;let n=8192,h=Math.PI/n,s=0;for(let i=0;i<=n;i++){let x=i*h;s+=(i===0||i===n?1:i%2?4:2)*Math.exp(t*(Math.cos(x)-1))*Math.sin(x)**2}return t+Math.log(2/Math.PI*h*s/3)}
const c=Math.sqrt(2/Math.PI);
for(let t of [0,.01,.1,.25,.5,1,1.5,2,3,4,5,8,10,20,50,100,200,500,1000,2000]){let l=logZ(t),r=l-t+1.5*Math.log1p(t)-Math.log(c);if(t>=2&&Math.abs(r)>1.5/t+1e-10)throw Error("reference");if(t>=2){let R=Math.exp(l-t+1.5*Math.log(t)-Math.log(c));if(R<1-.75/t-1e-10||R>1+1e-10)throw Error("gamma");}scalar++;}
const out=[];for(let beta of [.01,.1,1,2,5,10,20,50,100,500,1000]){let L=Array.from({length:7},(_,i)=>logZ(i*beta)),d4=0,d6=0;for(let m=0;m<16;m++){let s=Array.from({length:4},(_,i)=>m>>i&1?1:-1);d4+=s.reduce((x,y)=>x*y,1)*L[Math.abs(sum(s))];}for(let m=0;m<64;m++){let s=Array.from({length:6},(_,i)=>m>>i&1?1:-1);d6+=s.reduce((x,y)=>x*y,1)*L[Math.abs(sum(s))];}if(Math.abs(d4-(2*L[4]-8*L[2]))>1e-8||Math.abs(d6-(2*L[6]-12*L[4]+30*L[2]))>1e-8)throw Error("difference");errors+=2;if(beta>=10)out.push({beta,d4OverBeta:d4/beta,d6OverBeta:d6/beta})}
console.log(JSON.stringify({status:"PASS",geom,coeff,scalar,errors,total:geom+coeff+scalar+errors,asymptotics:out}));
