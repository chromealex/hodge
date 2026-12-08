function run(base,prior) {
 const p=7,n=14,q=7n**14n,one=[1,...Array(n-1).fill(0)],v=[0,1,...Array(n-2).fill(0)],zero=Array(n).fill(0);
 const mod=(a,m)=>(a%m+m)%m, eq=(a,b)=>a.every((x,i)=>x===b[i]), req=(b,msg)=>{if(!b)throw Error(msg)};
 function ring(f,m){
  const red=a=>a.map(x=>mod(x,m));
  const add=(a,b)=>red(a.map((x,i)=>x+b[i]));
  const scale=(a,k)=>red(a.map(x=>x*k));
  const mul=(a,b)=>{const c=Array(2*n-1).fill(0);for(let i=0;i<n;i++)for(let j=0;j<n;j++)c[i+j]+=a[i]*b[j];for(let i=2*n-2;i>=n;i--){const t=mod(c[i],m);for(let k=0;k<n;k++)c[i-n+k]=mod(c[i-n+k]-t*f[k],m)}return red(c.slice(0,n))};
  const pow=(a,e)=>{let r=one;while(e){if(e&1n)r=mul(r,a);a=mul(a,a);e>>=1n}return r};
  const ev=(cs,a)=>cs.reduceRight((s,c)=>add(mul(s,a),scale(one,c)),zero);
  return {red,add,scale,mul,pow,ev};
 }
 function rank(a){
  const A=a.map(r=>r.slice());let k=0;
  for(let j=0;j<n&&k<A.length;j++){let i=A.findIndex((r,i)=>i>=k&&r[j]!==0);if(i<0)continue;[A[k],A[i]]=[A[i],A[k]];let u=1;while(mod(u*A[k][j],7)!==1)u++;A[k]=A[k].map(x=>mod(x*u,7));for(let i=0;i<A.length;i++)if(i!==k){const c=A[i][j];A[i]=A[i].map((x,j)=>mod(x-c*A[k][j],7))}k++}return k
 }
 function irreducible(f){
  function tr(a){while(a.length&&a.at(-1)===0)a.pop();return a}
  function rem(a,b){a=tr(a.slice());b=tr(b.slice());let u=1;while(mod(u*b.at(-1),7)!==1)u++;while(a.length>=b.length){const c=mod(a.at(-1)*u,7),k=a.length-b.length;for(let i=0;i<b.length;i++)a[i+k]=mod(a[i+k]-c*b[i],7);tr(a)}return a}
  const R=ring(f,7);for(const d of [2,7]){let a=f.map(x=>mod(x,7)),b=tr(R.add(R.pow(v,7n**BigInt(d)),R.scale(v,-1)));while(b.length)[a,b]=[b,rem(a,b)];if(a.length!==1)return false}
  return eq(R.pow(v,q),v);
 }
 const models=[];
 for(const m of base.models.slice(0,2)){
  const f=m.field_polynomial_descending.slice().reverse(),F=ring(f,7),A=ring(f,49);
  req(irreducible(f),"Rabin irreducibility");
  req(prior.rows.find(r=>r.q===7).targets.find(t=>t.name===m.name).ratios.join()==="6","prior ratios");
  const der=f.slice(1).map((a,i)=>a*(i+1)),invVm=A.pow(A.add(v,A.scale(one,-1)),7n*(q-1n)-1n);
  function ell(a){const z=A.add(A.pow(a,q-1n),A.scale(one,-1));req(z.every(x=>x%7===0),"not a unit");return z.map(x=>x/7)}
  const lv=ell(A.add(v,A.scale(one,-1)));
  function lift(r,j){let fj=f.slice();fj[0]+=j-m.j;fj[1]-=j-m.j;
   const val=A.ev(fj,r);req(val.every(x=>x%7===0),"not residue root");const inv=F.pow(F.ev(der,r),q-2n);
   req(eq(F.mul(inv,F.ev(der,r)),one),"derivative inverse");
   const u=A.add(r,A.scale(F.mul(val.map(x=>x/7),inv),-7));req(eq(A.ev(fj,u),zero),"Hensel lift");return u;
  }
  let r=v,orbit=[],full=new Set(),projected=new Set(),vecs=[],checks=0,traceChecks=0;
  for(let i=0;i<n;i++){
   req(!orbit.some(o=>eq(o.root,r)),"duplicate orbit");
   const u0=lift(r,m.j),l0=ell(A.add(u0,A.scale(one,-1)));
   req(eq(l0,F.pow(lv,7n**BigInt(i))),"Frobenius equivariance");
   const b=F.add(l0,F.scale(lv,-1)),d=F.scale(F.pow(F.ev(der,r),q-2n),-1);
   orbit.push({index:i,root:r,base:b,direction:d});
   for(let t=0;t<7;t++){
    const u=lift(r,m.j+7*t),h=A.mul(A.add(u,A.scale(one,-1)),invVm);
    for(let s=0;s<7;s++){
     const x=F.add(F.add(b,F.scale(d,t)),F.scale(one,-s));
     const direct=ell(A.scale(h,1+7*s));req(eq(x,direct),"direct seventh character");
     const gamma=F.scale(x,4);
     let tr=zero,y=gamma;for(let a=0;a<n;a++){tr=F.add(tr,y);y=F.pow(y,7n)}req(eq(tr,zero),"norm trace");traceChecks++;
     full.add(gamma.join(","));projected.add(gamma.slice(1).join(","));vecs.push(gamma);checks++;
    }
   }
   r=F.pow(r,7n);
  }
  req(eq(r,v),"orbit closure");
  models.push({name:m.name,j:m.j,prime:7,residue_degree:n,orbit,full_classes:full.size,mod_scalar_classes:projected.size,linear_span_rank:rank(vecs),ambient_norm_kernel:String(7n**13n),ambient_norm_kernel_mod_scalar:String(7n**12n),direct_checks:checks,trace_checks:traceChecks});
 }
 return {schema:1,scope:"Necessary seventh-power local classes for the two inert models at 7; no class group calculation",models};
}
export {run};
