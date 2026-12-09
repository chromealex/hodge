// Exact finite local Frobenius matrix check; not a computation of global Selmer groups.
function verify(){
 const out=[];
 for(const p of [3,5,7]){
  const n=p-1, mod=x=>(x%p+p)%p;
  const inv=x=>{for(let a=1;a<p;a++)if(mod(a*x)===1)return a;throw Error("inverse")};
  const rank=A=>{A=A.map(r=>r.map(mod));let k=0;for(let j=0;j<A[0].length&&k<A.length;j++){let i=k;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;[A[k],A[i]]=[A[i],A[k]];let u=inv(A[k][j]);for(let c=j;c<A[k].length;c++)A[k][c]=mod(A[k][c]*u);for(let r=k+1;r<A.length;r++)if(A[r][j]){let t=A[r][j];for(let c=j;c<A[k].length;c++)A[r][c]=mod(A[r][c]-t*A[k][c])}k++}return k};
  const A=(u,b)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Number(i===mod(u*j+b))-Number(i===mod(u*n+b))));
  const types=(u,b)=>u===1?(b===0?Array.from({length:n},()=>[1,1]):[[1,n]]):Array.from({length:n},(_,i)=>[Array.from({length:i+1}).reduce(s=>mod(s*u),1),1]);
  let cases=0;
  for(let u=1;u<p;u++)for(let v=1;v<p;v++)for(let b=0;b<p;b++)for(let c=0;c<p;c++){
    const X=A(u,b),Y=A(v,c),xx=types(u,b),yy=types(v,c);
    for(const z of [u,v]){
      const M=Array.from({length:n*n},(_,i)=>Array.from({length:n*n},(_,j)=>mod(z*X[Math.floor(i/n)][Math.floor(j/n)]*Y[i%n][j%n]-Number(i===j))));
      let pred=0;for(const [a,s] of xx)for(const [d,t] of yy)if(mod(z*a*d)===1)pred+=Math.min(s,t);
      if(n*n-rank(M)!==pred)throw Error(`local block mismatch ${p},${u},${v},${b},${c},${z}`);
      cases++;
    }
  }
  out.push({p,cases});
 }
 return {status:"PASS",checks:out.reduce((s,x)=>s+x.cases,0),results:out};
}
console.log(JSON.stringify(verify(),null,2));
