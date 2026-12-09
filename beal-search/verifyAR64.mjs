function verify(){
 const mod=x=>(x%7+7)%7,assert=(x,m)=>{if(!x)throw Error(m)};
 const pow=(a,n)=>{let b=1;while(n){if(n%2)b=mod(b*a);a=mod(a*a);n=Math.floor(n/2)}return b};
 const summaries=[];let projectiveChecks=0,traceChecks=0;
 for(const d of [2,3,4,5]){
  assert(Array.from({length:7},(_,i)=>pow(i,3)).every(x=>x!==d),"inert");
  const mul=(a,b)=>{let c=[0,0,0];for(let i=0;i<3;i++)for(let j=0;j<3;j++)c[(i+j)%3]=mod(c[(i+j)%3]+a[i]*b[j]*(i+j>=3?d:1));return c};
  const rp=(a,n)=>{let b=[1,0,0];while(n){if(n%2)b=mul(a,b);a=mul(a,a);n=Math.floor(n/2)}return b};
  const vec=[];for(let b=0;b<7;b++)for(let c=0;c<7;c++)vec.push([1,b,c]);for(let c=0;c<7;c++)vec.push([0,1,c]);vec.push([0,0,1]);
  const keys={};let good=0;
  for(const a of vec){projectiveChecks++;if(rp(a,11)[0])continue;good++;
   const [u,v,w]=a,e1=mod(3*u),e2=mod(3*u*u-3*d*v*w),e3=mod(u**3+d*v**3+d*d*w**3-3*d*u*v*w);
   assert(e3!==0,"field norm");let key=e1?`${mod(e2*pow(e1,5)**2)},${mod(e3*pow(e1,5)**3)}`:`inf:${mod(e2**3*pow(mod(e3*e3),5))}`;
   keys[key]=(keys[key]||0)+1;
  }
  assert(good===8&&keys["5,3"]===3&&keys["inf:0"]===2&&keys["inf:1"]===3,"three disk coverage");
  summaries.push({d,projective:vec.length,traceZeroPowers:good,keys});
 }
 for(let a=-10n;a<=10n;a++)for(let b=-10n;b<=10n;b++){
  const t=[3n,0n,-2n*a];for(let j=3;j<=11;j++)t.push(-a*t[j-2]+b*t[j-3]);
  assert(t[11]===11n*a*b*(a**3n-b**2n),"Newton trace identity");traceChecks++;
 }
 const ell=[4,6,6,0,3],b=[6,3,5,0,0],d=[1,5,4,3,1];
 let compatible=0;for(let i=0;i<7;i++)for(let j=0;j<7;j++)if(b.every((x,k)=>mod(x+i*d[k]-j*ell[k])===0))compatible++;
 assert(!compatible,"AR63 linear replay");
 return {status:"PASS",projectiveChecks,traceChecks,linearPairs:49,compatible,summaries};
}
console.log(JSON.stringify(verify(),null,2));
