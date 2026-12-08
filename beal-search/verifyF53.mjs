function auditF53(){
 const assert=(x,msg)=>{if(!x)throw Error(msg)};
 const mod=(a,p)=>(a%p+p)%p;
 const pow=(a,n,p)=>{let r=1;for(a=mod(a,p);n;n=Math.floor(n/2),a=a*a%p)if(n%2)r=r*a%p;return r};
 const prime=p=>{if(p<2)return false;for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true};
 const U=[[-1,-1,0,-1,0,1,1],[-1,0,0,1,1,0,-1],[-1,0,1,0,1,-1,0]];
 function tables(l){
  assert(prime(l)&&(l-1)%217===0,"prime");
  let g=2,L;
  for(;;g++){L=new Int32Array(l).fill(-1);let x=1,i=0;for(;i<l-1&&L[x]===-1;i++){L[x]=i;x=x*g%l}if(i===l-1&&x===1)break}
  assert(L.slice(1).every((a,x)=>a>=0&&pow(g,a,l)===x+1),"log verification");
  let roots=Array.from({length:l},(_,i)=>i).filter(x=>pow(x,7,l)===2);
  assert(roots.length===7,"split");
  let M=roots.map(r=>U.map(u=>{let v=u.reduceRight((s,c)=>mod(s*r+c,l),0);assert(v!==0,"unit");return L[v]%31}));
  return {g,L,roots,M};
 }
 function local(l){
  let {g,L,roots,M}=tables(l);
  let sets=Array.from({length:8},(_,omit)=>{
   let idx=Array.from({length:7},(_,i)=>i).filter(i=>i!==omit),base=idx[0],map=new Map();
   for(let a=0;a<31;a++)for(let b=0;b<31;b++)for(let c=0;c<31;c++){
    const v=i=>mod(M[i][0]*a+M[i][1]*b+M[i][2]*c,31),z=v(base);
    let key=idx.slice(1).map(i=>mod(v(i)-z,31)).join(",");
    assert(!map.has(key),"projective unit map injective");
    map.set(key,{a,b,c,z});
   }
   return {idx,base,map};
  });
  let accepted=new Set(),details=[],counts=[];
  for(let j=1;j<=6;j++){
   let T=roots.map(r=>pow(r,j,l));assert(new Set(T).size===7,"distinct");
   let c=0;
   for(let t=0;t<l;t++){
    let vals=T.map(r=>L[(r+t)%l]),omit=vals.indexOf(-1);
    assert(vals.filter(v=>v===-1).length<=1,"zero count");
    let {idx,base,map}=sets[omit<0?7:omit],key=idx.slice(1).map(i=>mod(vals[i]-vals[base],31)).join(","),match=map.get(key);
    if(!match)continue;
    let {a,b,c:cc,z}=match,shift=mod(z-vals[base],31);
    assert(idx.every(i=>mod(vals[i]+shift-M[i][0]*a-M[i][1]*b-M[i][2]*cc,31)===0),"direct replay");
    let N=mod(-pow(t,7,l)-pow(2,j,l),l),ch=N?L[N]%7:-1;
    assert((N===0)===(omit>=0),"norm zero");
    for(let e=0;e<31;e++)if(mod(e*L[2],31)===shift)accepted.add([j,e,ch].join(","));
    details.push({j,t,omitted:omit,shift,ch,unit:[a,b,cc]});c++;
   }
   counts.push(c)
  }
  return {l,g,roots,M,log2:L[2],log7:L[7],log31:L[31],accepted,details,counts,projectedUnitClasses:sets.map(x=>x.map.size)};
 }
 let rows=[];
 // Include q|A (k!=0) and q absent or q|A with k=0; t is nonzero by R_7={31}.
 for(let j=1;j<=6;j++)for(let e=0;e<31;e++)for(let a=1;a<7;a++)for(let b=0;b<7;b++)rows.push([j,e,a,b]);
 const initial=rows.length,weight8Initial=rows.filter(x=>x[3]!==0).length,steps=[];
 for(let l of [8681,20399,26041]){
  let s=local(l),before=rows.length,weight8Before=rows.filter(x=>x[3]!==0).length;
  rows=rows.filter(([j,e,a,b])=>{
   let ch=mod(a*s.log31+b*s.log7,7);
   // z divisible: A,B are opposite units, so the coefficient must be a seventh power.
   return ch===0||s.accepted.has([j,e,ch].join(","))||s.accepted.has([j,e,-1].join(","));
  });
  const {accepted,...data}=s;
  steps.push({...data,accepted:[...accepted].sort(),before,after:rows.length,weight8Before,weight8After:rows.filter(x=>x[3]!==0).length,survivors:rows});
 }
 assert(rows.length===0,"all profiles eliminated");
 return {status:"PASS",initial,weight8Initial,weight2Initial:initial-weight8Initial,remaining:rows.length,steps};
}
console.log(JSON.stringify(auditF53(),null,2));
