// Exact Monsky-matrix bookkeeping; not a rank lower-bound test.
function verify(){
 const ok=(x,m)=>{if(!x)throw Error(m)};
 const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
 function bit(a,p){a=(a%p+p)%p;let r=1,n=(p-1)/2;while(n){if(n%2)r=r*a%p;a=a*a%p;n=Math.floor(n/2)}ok(r===1||r===p-1,"Legendre");return +(r===p-1)}
 function rank(M){M=M.map(r=>r.slice());let r=0;for(let j=0;j<M[0].length;j++){let i=r;while(i<M.length&&!M[i][j])i++;if(i===M.length)continue;[M[i],M[r]]=[M[r],M[i]];for(let k=0;k<M.length;k++)if(k!==r&&M[k][j])for(let t=j;t<M[0].length;t++)M[k][t]^=M[r][t];r++}return r}
 function matrix(ps){let n=ps.length,J=ps.map((p,i)=>ps.map((q,j)=>i===j?0:bit(q,p)));for(let i=0;i<n;i++)J[i][i]=J[i].reduce((x,y)=>x^y,0);let U=ps.map(p=>bit(2,p)),W=ps.map(p=>bit(-1,p));let M=Array.from({length:2*n},()=>Array(2*n).fill(0));for(let i=0;i<n;i++){M[i][i]=U[i];M[n+i][n+i]=W[i];for(let j=0;j<n;j++)M[i][n+j]=M[n+j][i]=J[i][j]^(i===j?U[i]:0)}return M}
 const old=[3,5,7,11,23],ds=[210,138,154,2530],pairs=[[257,353],[853,8293]],ps=pairs.flat();
 ok([...old,...ps].every(prime)&&new Set([...old,...ps]).size===old.length+ps.length,"primes");
 let profiles=pairs.map(([p,q])=>{ok(p%4===1&&q%8===p%8,"same mod8");let v=old.map(l=>bit(p,l));ok(old.every((l,j)=>bit(q,l)===v[j]),"same profile");let sums=ds.map(D=>old.reduce((x,l,j)=>x^((D%l===0)?v[j]:0),0));ok(sums.every(s=>s^bit(2,p)),"lambda");return {primes:[p,q],profile:v,sums,u:bit(2,p),internal:bit(p,q)}});
 let cross=pairs[0].flatMap(p=>pairs[1].map(q=>bit(p,q)));ok(cross.every(t=>t===1),"nontrivial cross symbols");
 let rows=[],checks=0;
 for(const D of ds){const base=old.filter(p=>D%p===0),n=base.length,M0=matrix(base);ok(2*n-rank(M0)===2,"base");
  for(let mask=0;mask<4;mask++){const active=pairs.flatMap((p,i)=>mask>>i&1?p:[]),M=matrix([...base,...active]),N=n+active.length,idx=[...Array.from({length:n},(_,i)=>i),...Array.from({length:n},(_,i)=>N+i)],jdx=[...Array.from({length:active.length},(_,i)=>n+i),...Array.from({length:active.length},(_,i)=>N+n+i)];
   for(let i=0;i<2*n;i++)for(let j=0;j<2*n;j++){ok(M[idx[i]][idx[j]]===M0[i][j],"old block");checks++}
   if(active.length){const C=jdx.map(i=>jdx.map(j=>M[i][j]));ok(rank(C)===C.length,"invertible packet block");
    for(let i of idx)for(let k=0;k<jdx.length;k+=2){ok(M[i][jdx[k]]===M[i][jdx[k+1]],"coupling fixed pairs");checks++}}
   ok(2*N-rank(M)===2,"pure Selmer");
   rows.push({D,mask,twist:active.reduce((r,p)=>r*BigInt(p),BigInt(D)).toString(),matrixSize:2*N,nullity:2})
  }
 }
 // Independently verify the fixed/quotient subspace criterion for arbitrary bits,
 // including examples where cross-pair Legendre symbols are nonzero.
 let synthetic=0;
 for(let r=1;r<=4;r++){const n=2*r;for(let uMask=0;uMask<2**r;uMask++)for(let tMask=0;tMask<2**r;tMask++)for(let crossMask=0;crossMask<2**(r*(r-1)/2);crossMask++){let B=Array.from({length:n},()=>Array(n).fill(0)),c=0;for(let i=0;i<r;i++){let t=tMask>>i&1;B[2*i][2*i]=B[2*i+1][2*i+1]=1^t;B[2*i][2*i+1]=B[2*i+1][2*i]=t;for(let j=0;j<i;j++){let z=crossMask>>c++&1;for(let a=0;a<2;a++)for(let b=0;b<2;b++)B[2*i+a][2*j+b]=B[2*j+b][2*i+a]=z}}
  ok(rank(B)===n,"B invertible");let C=Array.from({length:2*n},()=>Array(2*n).fill(0));for(let i=0;i<n;i++){C[i][i]=uMask>>(i>>1)&1;for(let j=0;j<n;j++)C[i][n+j]=C[n+j][i]=B[i][j]}ok(rank(C)===2*n,"C invertible");synthetic++}}
 return {status:"PASS",profiles,interPairSymbols:cross,rows,checks,synthetic,rankLowerBoundsOnNewVertices:false};
}
console.log(JSON.stringify(verify(),null,2));
