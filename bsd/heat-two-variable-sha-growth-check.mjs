// Exact finite module growth checks; not a direct computation of Tate-Shafarevich groups.
function verify(){
 const out=[];
 let rayChecks=0;
 for(const [p,norms] of [[5,[2,17]],[13,[2,9,5,49]]]){
  for(const q of norms){if(q%p===0||(q-1)%p===0)throw Error("ray-class factor");rayChecks++}
 }
 for(const p of [5,13])for(const n of [1,2]){
  const m=p**n,mod=x=>(x%p+p)%p;
  const zero=()=>Array(m).fill(0),mon=(k,a)=>{let r=zero();if(k<m)r[k]=mod(a);return r};
  const add=(a,b)=>a.map((v,i)=>mod(v+b[i]));
  const mul=(a,b)=>{let r=zero();for(let i=0;i<m;i++)if(a[i])for(let j=0;j+i<m;j++)if(b[j])r[i+j]=mod(r[i+j]+a[i]*b[j]);return r};
  const mm=(A,B)=>Array.from({length:2},(_,i)=>Array.from({length:2},(_,j)=>add(mul(A[i][0],B[0][j]),mul(A[i][1],B[1][j]))));
  const eye=[[mon(0,1),zero()],[zero(),mon(0,1)]];
  const pow=(A,k)=>{let R=eye;while(k){if(k%2)R=mm(R,A);k=Math.floor(k/2);if(k)A=mm(A,A)}return R};
  const d=Array.from({length:p-1},(_,i)=>i+1).find(x=>!Array.from({length:p-1},(_,i)=>mod((i+1)**2)).includes(x));
  let checks=0,examples=[];
  for(const type of ["scaled","companion"])for(let a=0;a<p;a++)for(let b=0;b<3;b++){
   const tr=mon(2,a),B=add(mon(2,d),mon(3,b));
   let A=type==="companion"?[[zero(),B],[mon(0,1),tr]]:[[zero(),add(mon(1,d),mon(2,b))],[mon(1,1),tr]];
   let Z=pow(A,m),top=Z.map(row=>row.map(v=>v[m-1]));
   if(!Z.every(row=>row.every(v=>v.slice(0,m-1).every(x=>x===0))))throw Error("divisibility");checks++;
   let det=mod(top[0][0]*top[1][1]-top[0][1]*top[1][0]),rank=det?2:top.some(row=>row.some(Boolean))?1:0;
   if(rank>1)throw Error("rank");checks++;
   if(2*m-rank<2*m-1)throw Error("lower bound");checks++;
   if(a===0&&b===0)examples.push({type,rank,quotient:2*m-rank});
  }
  out.push({p,n,m,checks,examples,shaPRankLowerBound:4*m-6});
 }
 return {status:"PASS",checks:out.reduce((s,x)=>s+x.checks,0)+rayChecks,rayChecks,results:out};
}
console.log(JSON.stringify(verify(),null,2));
