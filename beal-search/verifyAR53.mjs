// AR53 synthetic finite-field root and exact modular identity checks.
const fixtures=[[3,5],[3,7],[5,7],[5,11],[7,11]];
function verify(){
 const prime=x=>{if(x<2)return false;for(let i=2;i*i<=x;i++)if(x%i===0)return false;return true};
 const assert=(x,m)=>{if(!x)throw Error(m)};
 let signatureChecks=0,crtChecks=0,rootChecks=0,supportChecks=0,localLiftChecks=0,constantChecks=0;
 const summaries=[];
 for(const [p,r] of fixtures){
  const N=p*r,g=(p-2)*(r-2),bound=N*(g+1)/2;let qs=0,ds=0;
  // Limit exhaustive finite field checks to q<=250; include edge cases near the theorem bound.
  const Qs=[];for(let q=N+1;q<bound;q++)if(prime(q)&&(q<=250||q>=bound-30))Qs.push(q);
  for(const q of Qs){
   const mod=x=>(x%q+q)%q,l=Math.floor(q/N),k=q%N;
   const I=Array.from({length:N},(_,m)=>m).filter(m=>m%p&&m%r&&(m-k)%p&&(m-k)%r);
   assert(I.length===g&&I.every(m=>m!==0&&m!==k),"CRT");crtChecks++;qs++;signatureChecks++;
   const inv=Array(q).fill(0);inv[1]=1;for(let i=2;i<q;i++)inv[i]=mod(-Math.floor(q/i)*inv[q%i]);
   const Ds=q<=250?Array.from({length:q-1},(_,i)=>i+1):[1,2,3,q-1];
   for(const D of Ds){
    let zlo=0,zhi=0;
    for(const m of I){let F=0,pow=1;for(let j=0;m+j*N<q;j++){F=mod(F+pow*inv[m+j*N]);pow=mod(pow*D)}if(!F){if(m<k)zlo++;else zhi++}}
    assert(zlo<=l&&zhi<=l-1,"root bound");rootChecks++;
    assert(g-zlo-zhi>=g-2*l+1&&g-zlo-zhi>0,"support obstruction");supportChecks++;ds++;
   }
  }
  summaries.push({p,r,bound,signatures:qs,residueChecks:ds});
 }
 function pow(a,n,m){let b=1n;a=(a%m+m)%m;while(n){if(n%2n)b=b*a%m;a=a*a%m;n/=2n}return b}
 for(const [p,r,q] of [[3,5,7],[3,5,17],[3,5,31],[3,7,43],[5,7,71]]){
  const N=p*r,Q=BigInt(q),M=Q*Q,mod=x=>(x%Q+Q)%Q,F=u=>((pow(u,Q-1n,M)-1n)/Q+Q)%Q;
  const inv=x=>pow(BigInt(x),Q-2n,Q);
  for(let A=1n;A<Q;A++)for(let C=1n;C<Q;C++){
   const D=mod(pow(A,BigInt(p),Q)*pow(pow(C,BigInt(r),Q),Q-2n,Q));
   const u=pow(C,BigInt(r),M)-pow(A,BigInt(p),M);
   if(D!==1n){
    const a=mod(F(C)*inv(p)),b=mod(F(A)*inv(r));let K=0n;
    for(let m=1;m<q;m++){let j=0;while((m+q*j)%N)j++;K=mod(K+pow(D,BigInt((m+q*j)/N),Q)*inv(m))}
    assert(mod(BigInt(N)*(a-b*D-K))===mod((1n-D)*F(u)),"constant coefficient");constantChecks++;
   }
   // Lift C by one q-adic digit for fixed A and B; unique solution modulo q².
   const B=mod(u);const target=(pow(A,BigInt(p),M)+pow(B,Q,M))%M;
   const err=((target-pow(C,BigInt(r),M))/Q+Q)%Q;
   const digit=mod(err*inv(mod(BigInt(r)*pow(C,BigInt(r-1),Q))));
   assert(pow(C+Q*digit,BigInt(r),M)===target,"Hensel lift");localLiftChecks++;
  }
 }
 return {status:"PASS",signatureChecks,crtChecks,rootChecks,supportChecks,constantChecks,localLiftChecks,summaries};
}
console.log(JSON.stringify(verify(),null,2));
