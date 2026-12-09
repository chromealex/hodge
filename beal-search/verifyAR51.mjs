// AR51: finite quotient-ring ranks and integer conductor-discriminant accounting.
const fixtures=[[3,5,7,[2,1,4,2,1]],[3,7,11,[1,6,10,0,10,4,1]],[5,7,11,[8,5,1,1]],[3,5,31,[3,1]],[3,5,11,[9,3,1]],[5,11,13,[1,9,6,7,9,10,12,9,4,4,9,11,9,1,1,12,8,12,6,3,1]],[3,7,43,[3,1]]];
function verify(){
 const gcd=(a,b)=>b?gcd(b,a%b):a, assert=(b,m)=>{if(!b)throw Error(m)};
 let rankChecks=0,breakChecks=0,discriminantChecks=0,deltaChecks=0;const summaries=[];
 for(const [p,r,q,g] of fixtures){
  const f=g.length-1,mod=x=>(x%q+q)%q,N=p*r,d=(p-1)*(r-1),one=Array.from({length:f},(_,i)=>+(i===0));
  const x=f===1?[mod(-g[0])]:one.map((_,i)=>+(i===1));
  const sub=(a,b)=>a.map((v,i)=>mod(v-b[i]));
  function mul(a,b){const c=Array(2*f-1).fill(0);for(let i=0;i<f;i++)for(let j=0;j<f;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);for(let i=c.length-1;i>=f;i--)for(let j=0;j<f;j++)c[i-f+j]=mod(c[i-f+j]-c[i]*g[j]);return c.slice(0,f)}
  function pow(a,n){let b=one;while(n){if(n%2)b=mul(a,b);a=mul(a,a);n=Math.floor(n/2)}return b}
  assert(pow(x,N).every((v,i)=>v===one[i]),"root");for(const z of [p,r])assert(pow(x,N/z).some((v,i)=>v!==one[i]),"primitive");
  function rank(rows){const a=rows.map(v=>v.slice());let k=0;for(let j=0;j<d&&k<a.length;j++){let i=k;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[k]]=[a[k],a[i]];let u=1;while(mod(u*a[k][j])!==1)u++;a[k]=a[k].map(v=>mod(v*u));for(let l=k+1;l<a.length;l++){const c=a[l][j];a[l]=a[l].map((v,h)=>mod(v-c*a[k][h]))}k++}return k}
  const a=pow(x,r),b=pow(x,p);const orbit=m=>{let z=m,min=m;do{z=z*q%N;min=Math.min(z,min)}while(z!==m);return min};
  for(const s of [p,r])for(let n=1;n<=s;n++){
   const h=s/gcd(s,n),e=h*(q-1)/gcd(h,q-1),k=e*n/s,top=q*e/(q-1);
   assert((q-1)/gcd(h,q-1)>=2,"nontrivial cyclotomic inertia");deltaChecks++;
   const seen=new Set(),first=[],rows=[];let lastRank=0;
   for(let m=1;m<=Math.floor(s/n);m++){
    const vals=[];for(let i=1;i<p;i++)for(let j=1;j<r;j++)vals.push(mul(sub(pow(a,i*m),one),sub(pow(b,j*m),one)));
    for(let j=0;j<f;j++)rows.push(vals.map(v=>v[j]));
    if(gcd(m,N)===1&&!seen.has(orbit(m))){seen.add(orbit(m));first.push(m)}
    const rr=rank(rows);assert(rr===f*seen.size,"moment rank");
    assert(rr===lastRank||rr===lastRank+f,"rank increment");lastRank=rr;rankChecks++;
   }
   const Q=BigInt(q),J=first.length,D=f*J;
   let count=0n,disc=0n;
   for(let j=0;j<J;j++){const m=first[j],t=top-m*k;assert(t>0&&(m*k)%q!==0,"break");breakChecks++;const c=(Q**BigInt(f)-1n)*Q**BigInt(f*(J-j-1));count+=c;disc+=c*BigInt(t+1)}
   assert(count===Q**BigInt(D)-1n&&disc>=count&&disc<=count*BigInt(top-k+1),"discriminant");discriminantChecks++;
   if(n===1)summaries.push({p,r,q,s,f,first,localRank:D,discriminantExponent:disc.toString()});
  }
 }
 return {status:"PASS",rankChecks,breakChecks,discriminantChecks,deltaChecks,summaries};
}
console.log(JSON.stringify(verify(),null,2));
