// QM-27 finite model and geometry controls, not Wilson Monte Carlo.
let seed=20261210;function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
let matrices=0,ratios=0,bridge=0,geom=0,incidence=0,worst=0;
const arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)),sum=a=>a.reduce((s,v)=>s+v,0);
function lse(a){let m=Math.max(...a);return m+Math.log(sum(a.map(v=>Math.exp(v-m))))}
for(let trial=0;trial<180;trial++){
 const width=2+trial%2,w=1+trial%5,beta=trial%3===0?.01+.19*rnd():trial%3===1?.01+.19*rnd():.3+1.5*rnd(),q=4*Math.tanh(beta),n=1<<width;
 const spin=arr(n,x=>arr(width,i=>(x>>i)&1?1:-1)),dot=(x,y)=>sum(x.map((v,i)=>v*y[i]));
 const fields=arr(w,()=>arr(width,()=>3*(rnd()-.5))),ons=fields.map(h=>spin.map(s=>dot(s,h)+beta*sum(s.slice(1).map((v,i)=>v*s[i]))));
 const F=arr(n,x=>arr(n,y=>{
  let v=spin.map((s,i)=>beta*dot(spin[x],s)+ons[0][i]);
  for(let k=1;k<w;k++)v=spin.map((s,i)=>ons[k][i]+lse(v.map((u,j)=>u+beta*dot(s,spin[j]))));
  return lse(v.map((u,j)=>u+beta*dot(spin[y],spin[j])));
 }));
 let D=0;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)for(let l=0;l<n;l++){D=Math.max(D,Math.abs(F[i][j]+F[k][l]-F[i][l]-F[k][j]));ratios++}
 if(q<1&&D>4*beta*width*q**w+1e-10)throw Error("Dobrushin bound");
 let t=Math.tanh(beta*width)**(w+1);if(Math.tanh(D/4)>t+1e-10)throw Error("layer contraction");
 matrices++;if(q<1)bridge++;worst=Math.max(worst,q<1?D-4*beta*width*q**w:0);
}
function cart(ns){return ns.length?arr(ns[0],i=>cart(ns.slice(1)).map(x=>[i,...x])).flat():[[]]}
for(let N=3;N<=7;N++){
 let p=[];
 for(let x of cart([N+1,N+1,N+1,N+1]))for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
  if(x[i]===N||x[j]===N)continue;let xi=x.slice(),xj=x.slice();xi[i]++;xj[j]++;p.push([x,xi,xj,x]);
 }
 for(let c=1;c<N;c++)for(let d=c;d<N;d++){
  let count=0;
  for(let z of p){
   const layer=z.map(x=>x[0]<c?0:x[0]<=d?1:2);
   if(layer.includes(0)&&layer.includes(2))throw Error("skip layer");
   if(layer.includes(1)&&layer.includes(2)){if(layer.filter(x=>x===1).length>3||z[0][0]!==d)throw Error("support");count++}
   incidence++;
  }
  if(count!==3*N*(N+1)**2)throw Error("right count");geom++;
 }
}
console.log(JSON.stringify({status:"PASS",matrices,ratios,bridge,geom,incidence,total:matrices+ratios+bridge+geom+incidence,worst,betaThreshold:Math.atanh(1/18),example:{beta:.04,q:18*Math.tanh(.04),w:50,K:3*50*51**2,Delta:12*.04*3*50*51**2*(18*Math.tanh(.04))**50}}));
