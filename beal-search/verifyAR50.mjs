// AR50: exact finite-field leading coefficient ranks and integer depth/overlap checks.
const fixtures=[[3,5,7,[2,1,4,2,1]],[3,7,11,[1,6,10,0,10,4,1]],[5,7,11,[8,5,1,1]],[3,5,31,[3,1]],[3,5,11,[9,3,1]],[5,11,13,[1,9,6,7,9,10,12,9,4,4,9,11,9,1,1,12,8,12,6,3,1]],[3,7,43,[3,1]]];
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const summaries=[];let depthChecks=0,rankChecks=0,fieldChecks=0,unitChecks=0,overlapChecks=0;
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 for(const [p,r,q,g] of fixtures){
  const f=g.length-1,mod=x=>(x%q+q)%q;
  let ord=1,w=q%(p*r);while(w!==1){w=w*q%(p*r);ord++}
  assert(ord===f,"residue degree");
  const one=Array.from({length:f},(_,i)=>+(i===0)),zero=one.map(()=>0);
  const x=f===1?[mod(-g[0])]:one.map((_,i)=>+(i===1));
  const add=(a,b)=>a.map((v,i)=>mod(v+b[i])),sub=(a,b)=>a.map((v,i)=>mod(v-b[i]));
  const eq=(a,b)=>a.every((v,i)=>v===b[i]);
  function mul(a,b){const c=Array(2*f-1).fill(0);for(let i=0;i<f;i++)for(let j=0;j<f;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);for(let i=c.length-1;i>=f;i--)for(let j=0;j<f;j++)c[i-f+j]=mod(c[i-f+j]-c[i]*g[j]);return c.slice(0,f)}
  function pow(a,n){let b=one;while(n){if(n%2)b=mul(a,b);a=mul(a,a);n=Math.floor(n/2)}return b}
  const a=pow(x,r),b=pow(x,p);
  for(const [z,s] of [[a,p],[b,r]]){let total=zero;for(let i=0;i<s;i++)total=add(total,pow(z,i));assert(eq(total,zero)&&eq(pow(z,s),one),"primitive roots in every factor");fieldChecks++}
  const rows=[];for(let i=1;i<p;i++)for(let j=1;j<r;j++)rows.push(mul(sub(pow(a,i),one),sub(pow(b,j),one)));
  let rank=0;for(let j=0;j<f;j++){let i=rank;while(i<rows.length&&!rows[i][j])i++;if(i===rows.length)continue;[rows[i],rows[rank]]=[rows[rank],rows[i]];let u=1;while(mod(u*rows[rank][j])!==1)u++;rows[rank]=rows[rank].map(v=>mod(v*u));for(let l=rank+1;l<rows.length;l++){const c=rows[l][j];rows[l]=rows[l].map((v,h)=>mod(v-c*rows[rank][h]))}rank++}
  assert(rank===f,"leading rank");rankChecks++;
  for(const s of [p,r])for(let n=1;n<=2*s+1;n++){
   const h=s/gcd(s,n),e=h*(q-1)/gcd(h,q-1),k=e*n/s,top=q*e/(q-1);
   assert(Number.isInteger(k)&&Number.isInteger(top),"integer normalized valuation");
   if(h>1&&(q-1)%h===0){assert(e===q-1,"tame overlap");overlapChecks++}
   if(n<=s){const t=top-k;assert(k>0&&k<top&&k%q!==0&&t>=1,"shallow break");assert(t+1<=2*e,"rational q^2 bound")}
   else assert(k>top,"deep split");
   depthChecks++;
  }
  const Q=BigInt(q),m=Q*Q;const powm=(a,n)=>{let b=1n;while(n){if(n&1n)b=b*a%m;a=a*a%m;n>>=1n}return b};
  const image=new Set();for(let i=1n;i<m;i++)if(i%Q)image.add(powm(i,Q).toString());
  for(let i=1n;i<m;i++)if(i%Q){assert(image.has(i.toString())===(powm(i,Q-1n)===1n),"unit criterion");unitChecks++}
  summaries.push({p,r,q,residueDegree:f,leadingRank:rank});
 }
 return {status:"PASS",fieldChecks,rankChecks,depthChecks,overlapChecks,unitChecks,summaries};
}
console.log(JSON.stringify(verify(),null,2));
