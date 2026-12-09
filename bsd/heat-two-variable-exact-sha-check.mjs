// Exact integer determinant and character counts for model modules; not actual field-level Sha computations.
function verify(){
 const out=[];
 const val=(x,p)=>{if(!x)throw Error("zero determinant");let k=0;while(x%p===0n){x/=p;k++}return k};
 const bin=(m)=>{let r=[1n];for(let j=1;j<=m;j++)r.push(r[j-1]*BigInt(m-j+1)/BigInt(j));return r};
 const det=(A)=>{A=A.map(r=>r.slice());let d=1n,sgn=1n;for(let k=0;k<A.length-1;k++){let r=k;while(r<A.length&&!A[r][k])r++;if(r===A.length)return 0n;if(r!==k){[A[k],A[r]]=[A[r],A[k]];sgn=-sgn}let t=A[k][k];for(let i=k+1;i<A.length;i++){for(let j=k+1;j<A.length;j++){let v=A[i][j]*t-A[i][k]*A[k][j];if(v%d)throw Error("Bareiss");A[i][j]=v/d}A[i][k]=0n}d=t}return sgn*A[A.length-1][A.length-1]};
 for(const p of [5,13])for(const [a,b] of [[1,1],[2,1],[2,2]]){
  if(p===13&&b===2)continue;
  const m=p**a,l=p**b,N=l-1, P=BigInt(p),nu=bin(l).slice(1),bm=bin(m);
  const non=Array.from({length:p-1},(_,i)=>i+1).find(x=>!Array.from({length:p-1},(_,i)=>(i+1)**2%p).includes(x));
  const d=BigInt(non);
  const zeros=()=>Array(N).fill(0n);
  const add=(a,b)=>a.map((x,i)=>x+b[i]);
  const sc=(a,c)=>a.map(x=>x*c);
  const ytimes=a=>{let z=a[N-1];return [0n,...a.slice(0,-1)].map((x,i)=>x-z*nu[i])};
  let powers=[zeros()];powers[0][0]=1n;for(let k=1;k<m;k++)powers.push(ytimes(powers[k-1]));
  let diag=zeros(),off=zeros(),dp=1n;
  for(let j=1;j<=m;j++){
    if(j%2)off=add(off,sc(powers[j-1],bm[j]*dp));else{dp*=d;diag=add(diag,sc(powers[j-1],bm[j]*dp))}
  }
  let mat=Array.from({length:2*N},()=>Array(2*N).fill(0n));
  for(let j=0;j<N;j++){for(let i=0;i<N;i++){mat[i][j]=diag[i];mat[i+N][j+N]=diag[i];mat[i+N][j]=off[i];mat[i][j+N]=d*off[i]}diag=ytimes(diag);off=ytimes(off)}
  let actual=val(det(mat),P),expected=2*((p+1)*(l-1)/(p-1)+(a-b)*l-a-b);
  if(actual!==expected)throw Error(`det ${p},${a},${b}: ${actual} != ${expected}`);
  let charSum=0;
  for(let j=1;j<=a;j++){let count=p**(Math.min(j,a)+Math.min(j,b))-p**(Math.min(j-1,a)+Math.min(j-1,b));charSum+=2*count/((p-1)*p**(j-1))}
  if(charSum-2*(a+b)!==actual)throw Error("character sum");
  if(m<l||d%P===0n)throw Error("p-rank premise");
  out.push({p,a,b,dimension:2*N,detValuation:actual,shaOrderExponent:2*actual,shaPRank:4*l-4});
 }
 return {status:"PASS",fixtures:out};
}
console.log(JSON.stringify(verify(),null,2));
