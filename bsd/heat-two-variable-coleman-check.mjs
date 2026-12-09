// Exact unit-norm models and Gaussian prime residue checks, not actual Katz evaluations.
function verify(){
 const out=[];
 function detMod(A,M,p){let n=A.length,det=1n;const mod=x=>(x%M+M)%M;function inv(x){let a=x,b=M,u=1n,v=0n;while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}if(a!==1n)throw Error("nonunit");return mod(u)}
 for(let i=0;i<n;i++){let k=i;while(k<n&&A[k][i]%p===0n)k++;if(k===n)throw Error("no pivot");if(k!==i){[A[k],A[i]]=[A[i],A[k]];det=-det}let z=A[i][i];det=mod(det*z);let u=inv(z);for(let r=i+1;r<n;r++){if(A[r][i]===0n)continue;let c=mod(A[r][i]*u);for(let j=i+1;j<n;j++)A[r][j]=mod(A[r][j]-c*A[i][j]);A[r][i]=0n}}return mod(det)}
 let checks=0;
 for(const p of [5,13])for(const n of [1,2]){
  let m=p**n, P=BigInt(p),M=P**BigInt(n+2),mod=x=>(x%M+M)%M;
  const mul=(a,b)=>{let r=Array(m).fill(0n);for(let i=0;i<m;i++)if(a[i])for(let j=0;j<m;j++)if(b[j])r[(i+j)%m]=mod(r[(i+j)%m]+a[i]*b[j]);return r};
  const power=(a,k)=>{let r=Array(m).fill(0n);r[0]=1n;while(k){if(k%2)r=mul(r,a);k=Math.floor(k/2);if(k)a=mul(a,a)}return r};
  for(const [c,a,b,d] of [[1,1,1,1],[1+p,1,2,1],[2,1,0,1],[1,0,0,1]]){
   let A=Array(m).fill(0n),B=A.slice();A[0]=mod(BigInt(c-a-b+d));A[1]=mod(BigInt(b-d));B[0]=mod(BigInt(a-d));B[1]=BigInt(d);
   const Bm=power(B,m);let C=power(A,m).map((v,i)=>mod(v+Bm[i]));
   let mat=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>C[(i-j+m)%m]));
   let val=detMod(mat,M,P);
   let v=1n;for(let i=0;i<p-1;i++)v=mod(v*val);
   let target=P**BigInt(n+(n%2===0?1:0));
   if(v%target!==1n)throw Error("norm bound");checks++;
   out.push({p,n,c,a,b,d,totalNormMod:String(val),bound:String(target)})
  }
 }
 const frob=[];
 for(const [p,a,b,r0] of [[5,2,1,2],[13,3,2,8]]){
  let r=0;for(let j=0;j<p;j++){let t=r0+p*j;if((t*t+1)%(p*p)===0){r=t;break}}
  let u=(a+b*r)%(p*p),f=1;for(let k=0;k<p-1;k++)f=f*u%(p*p);
  if(u%p===0||f%p!==1||f===1)throw Error("nonprimitive");checks++;
  frob.push({p,i:r,unit:u,fermatQuotient:(f-1)/p})
 }
 return {status:"PASS",checks,out,frob}
}
console.log(JSON.stringify(verify(),null,2));
