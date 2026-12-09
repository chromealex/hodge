// Exact finite square-Frobenius length check; no central-rank inference.
function verify(){
 const out=[];
 for(const p of [3,5])for(const n of [1,2])for(const r of [1,2]){
  if(p===5&&n===2&&r===2)continue;
  const q=p**n, mod=x=>((x%q)+q)%q, val=x=>{x=mod(x);if(!x)return n;let a=0;while(x%p===0){x/=p;a++}return a};
  const vdet=x=>{if(!x)return 2*n;let a=0;while(x%p===0&&a<2*n){x/=p;a++}return a};
  const len=cols=>{let u=n,t=2*n;for(const c of cols)u=Math.min(u,val(c[0]),val(c[1]));for(let i=0;i<cols.length;i++)for(let j=i+1;j<cols.length;j++)t=Math.min(t,vdet(cols[i][0]*cols[j][1]-cols[j][0]*cols[i][1]));return Math.min(t,n+u)};
  let count=0,s=0,s2=0,sa=0;
  for(let t=1;t<q;t++)if(t%p)for(let k=0;k<q**(2*r);k++){
   let l=k,C=[];for(let i=0;i<r;i++){let x=l%q;l=Math.floor(l/q);let y=l%q;l=Math.floor(l/q);C.push([x,y])}
   const d=len([[-1,1],[t,-1],...C]),d2=len([[t-1,0],[0,t-1],...C.map(([x,y])=>[mod(x+t*y),mod(y+x)])]),a=val(t-1);
   if(d2!==d+a)throw Error(`square identity ${p},${n},${r},${t},${k}: ${d2} != ${d}+${a}`);
   count++;s+=d;s2+=d2;sa+=a;
  }
  if(s2!==s+sa)throw Error("mean square identity");
  out.push({p,n,r,cases:count,sumD:s,sumD2:s2,sumA:sa});
 }
 return {status:"PASS",configurations:out.length,cases:out.reduce((s,x)=>s+x.cases,0),results:out};
}
console.log(JSON.stringify(verify(),null,2));
