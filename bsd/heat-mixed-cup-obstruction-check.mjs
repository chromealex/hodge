// Exact finite logarithmic affine action checks; no global cohomology computation.
function verify(){
 const out=[];
 for(const p of [3,5,7,13]){
 const mod=x=>(x%p+p)%p;
 const inv=x=>{for(let a=1;a<p;a++)if(mod(a*x)===1)return a;throw Error("inverse")};
 const mul=(a,b)=>{let c=Array(p).fill(0);for(let i=0;i<p;i++)for(let j=0;i+j<p;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);return c};
 const one=[1,...Array(p-1).fill(0)], t=[1,1,...Array(p-2).fill(0)];
 const pow=(a,n)=>{let c=one;for(let i=0;i<n;i++)c=mul(c,a);return c};
 const log=a=>{let b=a.slice();b[0]=mod(b[0]-1);let c=Array(p).fill(0);for(let i=1;i<p;i++){let d=pow(b,i);for(let j=0;j<p;j++)c[j]=mod(c[j]+(i%2?1:-1)*inv(i)*d[j])}return c};
 const exp=(a,b)=>{let c=one.slice(),f=1;for(let i=1;i<p;i++){f=mod(f*i);let d=pow(a,i);for(let j=0;j<p;j++)c[j]=mod(c[j]+mod(powScalar(b,i)*inv(f))*d[j])}return c};
 function powScalar(a,n){let c=1;for(let i=0;i<n;i++)c=mod(c*a);return c}
 const eq=(a,b)=>a.every((x,i)=>x===b[i]);
 const y=log(t),basis=Array.from({length:p},(_,i)=>pow(y,i));let checks=0;
 const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 for(let b=0;b<p;b++)ok(eq(exp(y,b),pow(t,b)),"exponential translation");
 for(let u=1;u<p;u++){
  ok(eq(log(pow(t,u)),y.map(v=>mod(u*v))),"scalar log");
  const subst=pow(t,u);subst[0]=mod(subst[0]-1);
  for(let b=0;b<p;b++)for(let i=1;i<p;i++){
   let f=Array(p).fill(0);for(let j=0;j<p;j++){let q=pow(subst,j);for(let k=0;k<p;k++)f[k]=mod(f[k]+basis[i][j]*q[k])}
   f=mul(pow(t,b),f);
   const c=mul(exp(y,b),basis[i]).map(v=>mod(v*powScalar(u,i)));
   ok(eq(f,c),"affine log action");
   const diff=f.map((v,k)=>mod(v-powScalar(u,i)*basis[i][k]-(i+1<p?powScalar(u,i)*b*basis[i+1][k]:0)));
   ok(diff.slice(0,Math.min(p,i+2)).every(v=>v===0),"adjacent coefficient");
  }
 }
 for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let i=1;i<p;i++)for(let j=1;j<p;j++){
   let k=i+j;const coef=(d,n)=>{let r=1;for(let a=1;a<=n;a++)r=mod(r*d*inv(a));return r};
   for(const [a,d] of [[i,j],[i+1,j],[i,j+1]])if(a<p&&d<p){
    let actual=mod(coef(b,a-i)*coef(c,d-j));let expected=a+d===k?1:a===i+1?b:c;
    ok(actual===expected,"two-variable edge");
   }
 }
 out.push({p,checks});
 }
 return {status:"PASS",checks:out.reduce((s,x)=>s+x.checks,0),results:out};
}
console.log(JSON.stringify(verify(),null,2));
