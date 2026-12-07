function ck(x,m){if(!x)throw Error(m)}

function vectors(q,r){
 if(!r)return [[]];
 const out=[];for(let i=0;i<q;i++)for(const v of vectors(q,r-1))out.push([i,...v]);return out;
}

function subgroup(q,r,gs){
 let a=new Map([[Array(r+1).fill(0).join(","),Array(r+1).fill(0)]]);
 for(const g of gs){
  const b=new Map();
  for(const x of a.values())for(let i=0;i<q;i++){
   const y=x.map((v,j)=>(v+i*g[j])%q);b.set(y.join(","),y);
  }
  a=b;
 }return [...a.values()];
}

function testGroup(p,m,r,gs){
 const q=p**m,H=subgroup(q,r,gs);
 const kernel=H.filter(v=>v.slice(0,r).every(x=>x===0));
 const degree=new Set(kernel.map(v=>v[r])).size;
 let order=0;
 for(let k=0;k<=m;k++){
  const t=p**k;
  if(vectors(q,r).some(a=>gs.every(v=>((t*v[r]-a.reduce((s,x,i)=>s+x*v[i],0))%q+q)%q===0))){
   order=t;break;
  }
 }
 ck(degree===order,"relative degree vs coset order "+JSON.stringify({p,m,r,gs,degree,order}));
 return degree
}

function run(){
 const controls=[];
 for(const [p,m,r] of [[2,2,1],[3,1,2],[3,2,1]]){
  const q=p**m,V=vectors(q,r+1),counts={};
  for(const u of V)for(const v of V){
   const d=testGroup(p,m,r,[u,v]);counts[d]=(counts[d]||0)+1;
  }
  controls.push({p,m,r,generatorPairs:V.length**2,degreeDistribution:counts});
 }
 for(const p of [3,5,7]){
  const m=3,q=p**m;
  for(let k=0;k<=m;k++){
   const a=p**k%q,d=testGroup(p,m,1,[[1,0],[0,a]]);
   ck(d===p**(m-k),"precision defect");
  }
 }
 return {controls,criticalSlopeChecks:12,tests:"PASS"};
}

console.log(JSON.stringify(run(),null,2));
