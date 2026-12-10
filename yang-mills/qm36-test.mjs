// QM-36 deterministic limiting algebra controls, not finite-beta spectral enclosures.
let checks=0; const norm=a=>a.reduce((s,v)=>s+v*v,0);
const rows=[];
for(let m of [2,3,4,5,8,16,32,64,128,256,512]){
 let l=4*Math.sin(Math.PI/(2*m))**2;const E=2*Math.acosh(1+l/2),r=Math.exp(-E/2),gap=-Math.expm1(-E);
 rows.push({m,gap,E,mE:m*E});
 for(let j=1;j<m;j++){
  let v=Array.from({length:m},(_,i)=>Math.cos(Math.PI*j*(i+.5)/m)),lambda=4*Math.sin(Math.PI*j/(2*m))**2;
  let Lv=v.map((x,i)=>(i>0?x-v[i-1]:0)+(i<m-1?x-v[i+1]:0));
  if(Math.sqrt(norm(Lv.map((x,i)=>x-lambda*v[i])))>1e-8*Math.sqrt(m))throw Error("path");checks++;
  if(Math.abs(v.reduce((s,x)=>s+x,0))>1e-8*m)throw Error("center");checks++;
  let rj=Math.exp(-Math.acosh(1+lambda/2));
  if(Math.abs(rj+1/rj-(2+lambda))>1e-12||rj>r+1e-12)throw Error("mehler");checks++;
 }
 if(m===2&&Math.abs(gap-(4*Math.sqrt(3)-6))>1e-12)throw Error("QM35");
 if(E>2*Math.PI/m+1e-12)throw Error("energy upper");checks++;
}
let seed=20261210;function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
let schur=0;
for(let m of [2,3,5,10,20,50])for(let t=0;t<100;t++){
 let d=[0,...Array.from({length:m-1},()=>2*rnd()-1)],mean=d.reduce((s,x)=>s+x,0)/m,w=2*rnd()-1;
 let lhs=norm(d.map(x=>x+w)),rhs=norm(d.map(x=>x-mean))+m*(w+mean)**2;
 if(Math.abs(lhs-rhs)>1e-10)throw Error("schur");schur++;
}
console.log(JSON.stringify({status:"PASS",checks,schur,total:checks+schur,rows}));
