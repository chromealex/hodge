// Exact finite duality-rank identities, not a number-field computation.
function verify(){
 const out=[];
 for(const p of [3,5,7,13]){
 const mod=x=>(x%p+p)%p,inv=x=>{for(let a=1;a<p;a++)if(mod(a*x)===1)return a;throw Error("inverse")};
 const dot=(a,b)=>mod(a.reduce((s,x,i)=>s+x*b[i],0));
 function rref(A,n){A=A.map(r=>r.map(mod));let k=0,P=[];for(let j=0;j<n&&k<A.length;j++){let i=k;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;[A[k],A[i]]=[A[i],A[k]];let u=inv(A[k][j]);A[k]=A[k].map(x=>mod(x*u));for(let r=0;r<A.length;r++)if(r!==k&&A[r][j]){let t=A[r][j];A[r]=A[r].map((x,i)=>mod(x-t*A[k][i]))}P.push(j);k++}return{A:A.slice(0,k),P}}
 function kernel(A,n){const {A:R,P}=rref(A,n);return Array.from({length:n},(_,j)=>j).filter(j=>!P.includes(j)).map(j=>{let v=Array(n).fill(0);v[j]=1;P.forEach((i,k)=>v[i]=mod(-R[k][j]));return v})}
 let checks=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 for(let n=1;n<=6;n++)for(let seed=0;seed<64;seed++){
  let state=(seed+1)*101+n*13;const rand=()=>{state=(state*48271)%2147483647;return state%p};
  const U=rref(Array.from({length:seed%(n+1)},()=>Array.from({length:n},rand)),n).A,V=kernel(U,n);
  const b=Array(n).fill(0);for(const row of U){let t=rand();row.forEach((x,i)=>b[i]=mod(b[i]+t*x))}
  const support=Array.from({length:n},(_,i)=>i).filter(i=>b[i]!==0);
  const image=V.map(v=>v.map((x,i)=>mod(x*b[i])));
  const r=rref(image,n).P.length;
  const spanSupport=support.map(i=>Array.from({length:n},(_,j)=>i===j?1:0));
  const intersection=U.length+support.length-rref([...U,...spanSupport],n).P.length;
  ok(r===support.length-intersection,"rank identity");
  ok(image.every(v=>mod(v.reduce((s,x)=>s+x,0))===0),"reciprocity");
  ok(r<=Math.max(0,support.length-1),"support bound");
  ok(U.every(u=>V.every(v=>dot(u,v)===0)),"dual annihilator");
 }
 out.push({p,checks});
 }
 return{status:"PASS",checks:out.reduce((s,x)=>s+x.checks,0),results:out};
}
console.log(JSON.stringify(verify(),null,2));
