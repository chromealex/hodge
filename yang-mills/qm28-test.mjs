// QM-28 finite-channel controls, not Wilson Monte Carlo.
let seed=20261210;
function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
const sum=a=>a.reduce((s,v)=>s+v,0),arr=(n,f)=>Array.from({length:n},(_,i)=>f(i));
let infl=0,aff=0,varChecks=0,sharp=0,bottle=0,worst=0;
for(let t=0;t<240;t++){
 const eps=.005+.9*rnd(),m=2+t%6,k=2+t%5,prior=arr(k,()=>.1+rnd());
 const total=sum(prior);for(let z=0;z<k;z++)prior[z]/=total;
 let means=arr(k,()=>arr(m,()=>eps*(2*rnd()-1)));
 const states=arr(1<<m,x=>arr(m,i=>((x>>i)&1)?1:-1));
 let p=means.map(row=>states.map(x=>x.reduce((s,v,i)=>s*(1+v*row[i])/2,1)));
 let marginal=states.map((_,x)=>sum(prior.map((w,z)=>w*p[z][x])));
 for(let i=0;i<m;i++)for(let j=0;j<m;j++)if(i!==j){
  for(let x=0;x<states.length;x++)if(!(x&(1<<i))&&!(x&(1<<j))){
   let a=marginal[x],b=marginal[x|(1<<i)],c=marginal[x|(1<<j)],d=marginal[x|(1<<i)|(1<<j)];
   let tv=Math.abs(b/(a+b)-d/(c+d));if(tv>eps**2+1e-12)throw Error("influence");infl++;
  }
 }
 let A=(1-eps**2)**(m/2);
 for(let z=0;z<k;z++)for(let z1=z+1;z1<k;z1++){
  let h=sum(p[z].map((v,x)=>Math.sqrt(v*p[z1][x])));if(h<A-1e-12)throw Error("affinity");aff++;
 }
 const cap=Math.min(1,4*(1-A));
 for(let r=0;r<8;r++){
  let f=states.map(()=>2*rnd()-1),mean=sum(f.map((v,x)=>v*marginal[x]));f=f.map(v=>v-mean);
  let V=sum(f.map((v,x)=>v*v*marginal[x])),between=sum(prior.map((w,z)=>w*sum(f.map((v,x)=>v*p[z][x]))**2));
  worst=Math.max(worst,between-cap*V);if(between>cap*V+1e-12)throw Error("variance");varChecks++;
 }
}
for(let j=1;j<=100;j++){
 let e=j/101,q=(1+e*e)/2,r=(1-e*e)/2;
 if(Math.abs(q-r-e*e)>1e-14)throw Error("sharp");sharp++;
 for(let m of [3,5,9,21,101,501,1001]){
  let k=(m-1)/2,logRatio=0;for(let l=1;l<=k;l++)logRatio+=Math.log((k+l)/(4*l));
  const energy=m*Math.exp(logRatio+k*Math.log1p(-e*e)),bound=m*Math.exp(k*Math.log1p(-e*e));
  if(energy>bound+1e-12)throw Error("bottleneck");bottle++;
 }
}
console.log(JSON.stringify({status:"PASS",infl,aff,varChecks,sharp,bottle,total:infl+aff+varChecks+sharp+bottle,worst}));
