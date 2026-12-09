// AR54 exact finite-field projector and synthetic image tests, not actual arithmetic unit computations.
const fixtures=[[3,5,7],[3,7,11],[5,7,11],[5,11,13],[7,11,17],[3,5,31]];
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};let projectorChecks=0,dimensionChecks=0,normChecks=0,certificateChecks=0;const summaries=[];
 for(const [p,r,q] of fixtures){
  const N=p*r,d=(p-1)*(r-1),mod=x=>(x%q+q)%q,inv=x=>{let i=1;while(mod(x*i)!==1)i++;return i},zero=()=>Array(N).fill(0);
  const add=(a,b)=>a.map((v,i)=>mod(v+b[i])),sub=(a,b)=>a.map((v,i)=>mod(v-b[i])),scale=(a,c)=>a.map(v=>mod(v*c)),eq=(a,b)=>a.every((v,i)=>v===b[i]);
  const row=a=>a.map((_,k)=>mod(inv(r)*a.slice(Math.floor(k/r)*r,Math.floor(k/r)*r+r).reduce((s,v)=>s+v,0)));
  const col=a=>a.map((_,k)=>{let s=0;for(let i=0;i<p;i++)s+=a[i*r+k%r];return mod(s*inv(p))});
  const P=a=>sub(sub(a,row(a)),sub(col(a),row(col(a))));
  const e=Array.from({length:N},(_,i)=>{const a=zero();a[i]=1;return a});
  function rank(rows){if(!rows.length)return 0;let a=rows.map(v=>v.slice()),k=0;for(let j=0;j<a[0].length&&k<a.length;j++){let i=k;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[k]]=[a[k],a[i]];a[k]=scale(a[k],inv(a[k][j]));for(let l=k+1;l<a.length;l++)a[l]=sub(a[l],scale(a[k],a[l][j]));k++}return k}
  for(const a of e){
   assert(eq(row(col(a)),col(row(a)))&&eq(P(P(a)),P(a)),"commuting idempotents");projectorChecks++;
   assert(eq(row(P(a)),zero())&&eq(col(P(a)),zero()),"relative norm kernels");normChecks++;
   const gamma=add(sub(sub(scale(a,N),scale(row(a),N)),scale(col(a),N)),scale(row(col(a)),N));
   assert(eq(gamma,scale(P(a),N)),"gamma projector");projectorChecks++;
  }
  assert(rank(e.map(P))===d,"mixed target dimension");dimensionChecks++;
  assert((N-1)/2-(p-1)/2-(r-1)/2===d/2,"unit dimension");dimensionChecks++;
  const basis=[];for(let i=1;i<p;i++)for(let j=1;j<r;j++){const v=zero();v[0]=1;v[i*r+j]=1;v[j]=q-1;v[i*r]=q-1;basis.push(v)}
  assert(rank(basis)===d,"rectangle basis");dimensionChecks++;
  // Synthetic image tests; these vectors are NOT computed number-field units or class groups.
  for(let rho=0;rho<=d/2;rho++)for(const c of [0,1,2,d/2]){
   const W=basis.slice(0,rho),V=basis.slice(0,Math.min(d,rho+c)),beyond=basis[Math.min(d-1,rho+c)];
   assert(rank(W)===rho&&rank(V)===Math.min(d,rho+c),"image dimensions");certificateChecks++;
   for(const z of [basis[0],basis[d-1],beyond]){
    const inW=rank([...W,z])===rho,inV=rank([...V,z])===V.length;
    assert(!inW||inV,"nested images");assert(c!==0||inW===inV,"zero-class test");certificateChecks++;
   }
  }
  summaries.push({p,r,q,smallDegree:N,largeDegree:N*d,target:d,relativeUnits:d/2});
 }
 return {status:"PASS",projectorChecks,dimensionChecks,normChecks,certificateChecks,summaries};
}
console.log(JSON.stringify(verify(),null,2));
