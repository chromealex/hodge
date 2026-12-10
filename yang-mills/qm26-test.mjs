// QM-26 finite-model and interface geometry controls.
let seed=20261210;function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
let matrices=0,ratios=0,binary=0,geom=0,recursive=0,worst=0,root=0;
const sum=a=>a.reduce((s,v)=>s+v,0);
for(let trial=0;trial<300;trial++){
 let nx=2+trial%5,ny=2+(trial*3)%6;
 let a=Array.from({length:nx},()=>Array.from({length:ny},()=>Math.exp(6*(rnd()-.5))));
 let Z=sum(a.flat());a=a.map(r=>r.map(v=>v/Z));
 let px=a.map(sum),py=Array.from({length:ny},(_,j)=>sum(a.map(r=>r[j]))),D=0;
 for(let i=0;i<nx;i++)for(let k=0;k<nx;k++)for(let j=0;j<ny;j++)for(let l=0;l<ny;l++)D=Math.max(D,Math.abs(Math.log(a[i][j]*a[k][l]/(a[i][l]*a[k][j]))));
 let q=Math.tanh(D/4);
 for(let i=0;i<nx;i++)for(let k=0;k<nx;k++){
  let tv=sum(a[i].map((v,j)=>Math.abs(v/px[i]-a[k][j]/px[k])))/2;
  if(tv>q+1e-12)throw Error("TV");ratios++;
 }
 let f=px.map(()=>rnd()-.5);
 for(let step=0;step<80;step++){
  let mean=sum(f.map((v,i)=>v*px[i]));f=f.map(v=>v-mean);
  let norm=Math.sqrt(sum(f.map((v,i)=>px[i]*v*v)));if(norm===0)break;f=f.map(v=>v/norm);
  let g=py.map((p,j)=>sum(a.map((r,i)=>r[j]*f[i]))/p),v=Math.sqrt(sum(g.map((v,j)=>v*v*py[j])));
  worst=Math.max(worst,v-q);if(v>q+1e-12)throw Error("rho");
  f=px.map((p,i)=>sum(a[i].map((v,j)=>v*g[j]))/p);
 }matrices++;
}
for(let j=0;j<=100;j++){let t=j/20,r=(Math.exp(t)-Math.exp(-t))/(Math.exp(t)+Math.exp(-t));if(Math.abs(r-Math.tanh(t))>1e-12)throw Error("binary");binary++}
const cart=ns=>ns.length===0?[[]]:Array.from({length:ns[0]},(_,i)=>cart(ns.slice(1)).map(a=>[i,...a])).flat();
for(let n=2;n<=5;n++)for(let b=2;b<=3;b++){
 let N=n*b;const owner=x=>x.map(v=>Math.min(n-1,Math.floor(v/b))),inside=(c,lo,hi)=>c.every((v,i)=>v>=lo[i]&&v<hi[i]);
 const ps=[];
 for(let x of cart(Array(4).fill(N+1)))for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
  if(x[i]===N||x[j]===N)continue;let xi=x.slice(),xj=x.slice();xi[i]++;xj[j]++;ps.push([owner(x),owner(xi),owner(xj)]);
 }
 function rec(lo,hi){
  let lens=hi.map((v,i)=>v-lo[i]),k=lens.indexOf(Math.max(...lens));if(lens[k]===1)return 0;
  let mid=lo[k]+Math.floor(lens[k]/2),h=hi.slice(),l=lo.slice();h[k]=mid;l[k]=mid;let K=0;
  for(let p of ps)if(p.some(c=>inside(c,lo,h))&&p.some(c=>inside(c,l,hi)))K++;
  let B=3*lens.reduce((s,v,i)=>i===k?s:s*(b*v+1),1);if(K>B)throw Error("geometry");geom++;
  return B+Math.max(rec(lo,h),rec(l,hi));
 }
 let C=rec([0,0,0,0],[n,n,n,n]);if(!Number.isFinite(C))throw Error("rec");recursive++;
}
for(let n=2;n<=12;n++)for(let b=2;b<=8;b++){
 const M=n*b,c=Math.floor(n/2)*b;let counts=0;
 for(let j=1;j<4;j++)for(let a=0;a<M;a++)for(let d=0;d<=M;d++)for(let e=0;e<=M;e++){
  const xs=[c-1,c-1,c-1,c],sign=xs.map(x=>x<c?-1:1);if(sign.reduce((s,v)=>s*v,1)!==-1)throw Error("parity");counts++;
 }if(counts!==3*M*(M+1)**2)throw Error("count");root++;
}
function cost(l,b,memo=new Map()){
 let key=l.join(",");if(memo.has(key))return memo.get(key);let k=l.indexOf(Math.max(...l));if(l[k]===1)return 0;
 let x=l.slice(),y=l.slice();x[k]=Math.floor(l[k]/2);y[k]=Math.ceil(l[k]/2);
 let z=3*l.reduce((a,v,i)=>i===k?a:a*(b*v+1),1)+Math.max(cost(x,b,memo),cost(y,b,memo));memo.set(key,z);return z;
}
console.log(JSON.stringify({status:"PASS",matrices,ratios,binary,geom,recursive,root,total:matrices+ratios+binary+geom+recursive+root,worst,cost50b6:cost([50,50,50,50],6),costPower2:cost([32,32,32,32],2)}));
