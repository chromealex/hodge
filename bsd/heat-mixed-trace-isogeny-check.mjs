// Exact integer tensor Smith and projector checks; no analytic rank inference.
function verify(){
 const out=[];
 for(const p of [3,5,7,13]){
 const mat=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
 const mul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,x,k)=>s+x*B[k][j],0)));
 const kron=(A,B)=>mat(A.length*B.length,(i,j)=>A[Math.floor(i/B.length)][Math.floor(j/B.length)]*B[i%B.length][j%B.length]);
 let checks=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 const A=mat(p,(i,j)=>j===p-1?1:i===j?1:i===p-1?-1:0);
 const U=mat(p,(i,j)=>i===p-1||i===j?1:0),V=mat(p,(i,j)=>i===j?1:j===p-1?-1:0);
 const D=mul(mul(U,A),V);
 for(let i=0;i<p;i++)for(let j=0;j<p;j++)ok(D[i][j]===(i===j?(i===p-1?p:1):0),"one-row Smith");
 const T=kron(A,A),DD=kron(D,D),B=mul(mul(kron(U,U),T),kron(V,V));
 let freq={};
 for(let i=0;i<p*p;i++)for(let j=0;j<p*p;j++){ok(B[i][j]===DD[i][j],"tensor Smith");if(i===j)freq[B[i][j]]=(freq[B[i][j]]??0)+1;}
 ok(freq[1]===(p-1)**2&&freq[p]===2*(p-1)&&freq[p*p]===1,"Smith multiplicities");
 for(let i=0;i<p;i++)for(let j=0;j<p;j++){
  const v=Array.from({length:p*p},(_,k)=>Number(k===i*p+j));
  const P=Array.from({length:4},()=>[]);
  for(let a=0;a<p;a++)for(let b=0;b<p;b++){
    const x=Number(a===i),y=Number(b===j);P[0].push(1);P[1].push(p*x-1);P[2].push(p*y-1);P[3].push((p*x-1)*(p*y-1));
  }
  for(let k=0;k<p*p;k++)ok(P.reduce((s,w)=>s+w[k],0)===p*p*v[k],"projector resolution");
  for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)ok(P[a].reduce((s,x,k)=>s+x*P[b][k],0)===0,"orthogonal projection");
 }
 out.push({p,dimension:p*p,mixedDimension:(p-1)**2,smith:freq,kernelDegreeExponent:4*p,checks});
 }
 return {status:"PASS",checks:out.reduce((s,x)=>s+x.checks,0),results:out};
}
console.log(JSON.stringify(verify(),null,2));
