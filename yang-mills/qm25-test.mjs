// QM-25 deterministic geometry and arithmetic controls, not Wilson Monte Carlo.
let geo=0,pairs=0,coeff=0,probs=0;
const range=n=>Array.from({length:n},(_,i)=>i), cart=(n,d)=>d===0?[[]]:range(n).flatMap(i=>cart(n,d-1).map(a=>[i,...a]));
for(let b=2;b<=16;b++){
 const k=Math.floor(b/2),seen=new Set();
 for(const a of cart(k,3)){
  const x=a.map(v=>2*v);let local=new Set();
  for(const [i,j] of [[0,1],[0,2]])for(const [u,v] of [[i,null],[j,i],[i,j],[j,null]]){
   let z=x.slice();if(v!==null)z[v]++;if(z.some(t=>t<0||t>=b)||z[u]+1>b)throw Error("box");local.add(u+":"+z.join(","));
  }
  if(local.size!==7)throw Error("private pair");
  for(const e of local){if(seen.has(e))throw Error("overlap");seen.add(e);geo++;}
 }
 if(seen.size!==7*k**3)throw Error("count");
}
for(const n of [2,3,4,5,6])for(const weighted of [false,true]){
 const M=2*n+1,mod=x=>(x+M)%M,key=a=>a.map(mod).join(","),nodes=cart(n,4),ys=cart(n,3),slices=Array(n).fill(0),mp=new Map();
 let total=0;
 for(const k of nodes){
  const c=weighted?k.reduce((a,v)=>a*(1+v*(n-1-v)),1):1;slices[k[0]]+=c;total+=c;
  let near=0;
  for(const y of ys){
   const v=[-1-k[0],...y.map((j,i)=>j-k[i+1])];if(v.every(i=>Math.abs(i)<=1))near++;
   const id=key(v);mp.set(id,(mp.get(id)||0)+c);pairs++;
  }
  if(near>27)throw Error("near");
 }
 for(const [id,w] of mp){
  const v=id.split(",").map(Number),slice=M-v[0]-1;
  if(slice<0||slice>=n||w>slices[slice]||mp.has(key(v.map(x=>-x))))throw Error("weight");coeff++;
 }
}
for(let K=1;K<=512;K++){
 let term=1;const j=Math.ceil(K/2);for(let i=1;i<=j;i++)term*= (K-i+1)/i/16;
 if(term>2**(-K)*(1+1e-12))throw Error("binomial");probs++;
}
const n=50,m=n**3,b=6,p=2**(-(Math.floor(b/2)**3)),omega=1/n,delta=(Math.sqrt(p*m)+Math.sqrt(omega*80/2))**2/(m/2-27);
console.log(JSON.stringify({status:"PASS",geo,pairs,coeff,probs,total:geo+pairs+coeff+probs,delta,p,limit:.8/(m/2-27),old:(Math.sqrt(.0001*m)+Math.sqrt(80))**2/(m/2-80)}));
