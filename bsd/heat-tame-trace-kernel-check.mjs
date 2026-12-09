// HEAT-030: exact models of the primitive norm lemma and prime-to-p torsion denominator checks.
function verify(){
 const out=[];let checks=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 function det(A){let n=A.length,prev=1n,sgn=1n;for(let i=0;i<n-1;i++){let k=i;while(k<n&&A[k][i]===0n)k++;if(k===n)return 0n;if(k!==i){[A[k],A[i]]=[A[i],A[k]];sgn=-sgn}let a=A[i][i];for(let j=i+1;j<n;j++){for(let k=i+1;k<n;k++){let v=a*A[j][k]-A[j][i]*A[i][k];ok(v%prev===0n,"Bareiss");A[j][k]=v/prev}A[j][i]=0n}prev=a}return sgn*A[n-1][n-1]}
 for(const p of [5,7,11,13]){
  const e=p-1,zero=()=>Array(e).fill(0n),one=zero();one[0]=1n;let t=zero();t[0]=-1n;t[1]=1n;
  function mul(a,b){let r=Array(2*e-1).fill(0n);for(let i=0;i<e;i++)for(let j=0;j<e;j++)r[i+j]+=a[i]*b[j];for(let k=r.length-1;k>=e;k--){let c=r[k];for(let j=0;j<e;j++)r[k-e+j]-=c}return r.slice(0,e)}
  let tr=one.slice(),models=[];
  for(let r=1;r<=e;r++){tr=mul(tr,t);for(const c of [0n,1n,3n]){let h=tr.map((a,i)=>a+BigInt(p)*c*t[i]);let A=Array.from({length:e},()=>Array(e).fill(0n));let z=zero();z[1]=1n;for(let j=0;j<e;j++){for(let i=0;i<e;i++)A[i][j]=h[i];h=mul(h,z)}
   let v=det(A);ok(v!==0n,"nonzero primitive norm");let a=0;while(v%BigInt(p)===0n){v/=BigInt(p);a++}ok(a===r,"exact norm valuation including r=p-1");models.push({r,c:String(c),valuation:a});
  }}
  out.push({p,normModels:models.length});
 }
 for(const p of [5,7,11,13,19]){
  const D=34,mod=x=>(x%p+p)%p,A=mod(-D*D),inv=x=>{for(let j=1;j<p;j++)if(mod(j*x)===1)return j;throw Error("inverse")};
  function add(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q;if(x===u&&mod(y+v)===0)return null;let s=x===u?mod((3*x*x+A)*inv(2*y)):mod((v-y)*inv(u-x));let a=mod(s*s-x-u);return[a,mod(s*(x-a)-y)]}
  let pts=[];for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(mod(y*y-x*x*x-A*x)===0)pts.push([x,y]);
  let samples=0;for(const P of pts){let R=P,n=1;while(R){R=add(R,P);n++;if(n>pts.length+1)throw Error("point order")}if(n<=2||n%p===0)continue;ok(mod(2*P[1])!==0,"doubling denominator");R=add(P,P);for(let k=2;k<=n-2;k++){ok(R&&R[0]!==P[0],"addition denominator");R=add(R,P)}ok(R&&R[0]===P[0]&&mod(R[1]+P[1])===0,"last point");samples++}
  out.push({p,primeToPPointRecursions:samples});
 }
 return {status:"PASS",checks,results:out};
}
console.log(JSON.stringify(verify(),null,2));
