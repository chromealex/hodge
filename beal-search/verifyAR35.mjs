// AR35 exact synthetic Kummer and module regressions.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 function ring(p){
  const n=p-1,N=p*n,one=Array(N).fill(0n);one[0]=1n;
  const mod=(a,m)=>(a%m+m)%m;
  function mono(i,j,k=1n){let a=Array(N).fill(0n);k*=2n**BigInt(Math.floor(i/p));i%=p;j=((j%p)+p)%p;if(j===n){for(let h=0;h<n;h++)a[i*n+h]=-k}else a[i*n+j]=k;return a}
  const eq=(a,b)=>a.every((x,i)=>x===b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),scale=(a,k)=>a.map(x=>x*k);
  function mul(a,b){let v=Array(N).fill(0n);for(let i=0;i<N;i++){if(!a[i])continue;for(let j=0;j<N;j++){if(!b[j])continue;v=add(v,mono(Math.floor(i/n)+Math.floor(j/n),i%n+j%n,a[i]*b[j]))}}return v}
  function auto(a,s,h){let v=Array(N).fill(0n);for(let i=0;i<N;i++)if(a[i])v=add(v,mono(Math.floor(i/n),s*Math.floor(i/n)+h*(i%n),a[i]));return v}
  function norm(a){let v=one;for(let s=0;s<p;s++)for(let h=1;h<p;h++)v=mul(v,auto(a,s,h));assert(v.slice(1).every(x=>x===0n),"rational norm");return v[0]}
  return {N,one,mono,eq,add,sub,scale,mul,auto,norm};
 }
 let normCases=0,localIdentities=0,affineCases=0,productCases=0,integerCases=0,mod9=0,modules=0,orbitChecks=0,rankChecks=0;
 for(const p of [3,5,7]){
 const R=ring(p),{N,one,mono,eq,add,sub,scale,mul,auto,norm}=R;
 for(let r=3;r<=8;r++){if(r%p===0)continue;const u=mono(r,0);for(const A of [3n,5n]){
 const H=2n**BigInt(r)-A**BigInt(p); // Synthetic data need not be positive or a perfect power.
 if(H===0n)continue;
 const xs=Array.from({length:p},(_,j)=>sub(u,mono(0,j,A)));
 let prod=one;for(const x of xs)prod=mul(prod,x);
 assert(eq(prod,scale(one,H)),"Kummer factorization");productCases++;
 const alpha=xs[1],beta=xs[p-1],z2=mono(0,2);
 assert(norm(alpha)===H**BigInt(p-1)&&norm(beta)===H**BigInt(p-1),"norm");normCases+=2;
 assert(eq(sub(alpha,mul(z2,beta)),mul(u,sub(one,z2))),"exact local numerator");localIdentities++;
 for(let s=0;s<p;s++)for(let h=1;h<p;h++)for(let j=0;j<p;j++){
 const i=((h*j-s*r)%p+p)%p;
 assert(eq(auto(xs[j],s,h),mul(mono(0,s*r),xs[i])),"affine Galois action");affineCases++;
 }
 }}
 for(const q of [3,5,7,11,13])if(p!==q){if(q>=5){assert(2n**BigInt(q+1)<3n**BigInt(q-1),"u<3");integerCases++}}
 }
 for(let r=1;r<=24;r++){const a=2n**BigInt(r)%9n;assert((a===1n||a===8n)===(r%3===0),"mod9");mod9++}
 // Exhaustive orbit-span check for selected small modules, including q dividing p-1.
 function rank(rows,q,p){const a=rows.map(v=>v.slice());const mod=x=>(x%q+q)%q;let k=0;
 for(let j=0;j<p&&k<a.length;j++){let i=k;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[k]]=[a[k],a[i]];let t=1;while(mod(t*a[k][j])!==1)t++;a[k]=a[k].map(x=>mod(x*t));for(let l=k+1;l<a.length;l++){const x=a[l][j];a[l]=a[l].map((y,h)=>mod(y-x*a[k][h]));}k++}return k}
 for(const [p,q] of [[3,5],[5,3],[7,3],[7,5]]){
 const total=q**(p-1);for(let code=1;code<total;code++){let x=code,v=[],sum=0;for(let j=0;j<p-1;j++){let a=x%q;x=Math.floor(x/q);v.push(a);sum+=a}v.push((q-sum%q)%q);
 // Span the translates of all multiplicative conjugates.
 const rows=[];for(let h=1;h<p;h++)for(let s=0;s<p;s++){const row=Array(p).fill(0);for(let j=0;j<p;j++)row[(h*j+s)%p]=v[j];rows.push(row)}
 assert(rank(rows,q,p)===p-1,"irreducible augmentation orbit");orbitChecks++;
 }modules++;
 }
 for(const p of [3,5,7,11,13]){const n=p*(p-1);assert(n/2-1>=p-1,"unit rank allows obstruction");rankChecks++}
 return {status:"PASS",normCases,localIdentities,affineCases,productCases,integerCases,mod9,modules,orbitChecks,rankChecks};
}
console.log(JSON.stringify(verify(),null,2));
