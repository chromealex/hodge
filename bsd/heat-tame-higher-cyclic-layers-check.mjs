// HEAT-042: exact primitive norm models and two degree-p^2 admissibility checks.
function verify(){
 let checks=0; const ok=(b,msg)=>{if(!b)throw Error(msg);checks++};
 function det(A){let n=A.length,prev=1n,sgn=1n;for(let i=0;i<n-1;i++){let k=i;while(k<n&&A[k][i]===0n)k++;if(k===n)return 0n;if(k!==i){[A[i],A[k]]=[A[k],A[i]];sgn=-sgn}const a=A[i][i];for(let j=i+1;j<n;j++){for(let k=i+1;k<n;k++){let v=a*A[j][k]-A[j][i]*A[i][k];ok(v%prev===0n,"Bareiss");A[j][k]=v/prev}A[j][i]=0n}prev=a}return sgn*A[n-1][n-1]}
 function binom(n,k){let r=1n;for(let j=1;j<=k;j++)r=r*BigInt(n-j+1)/BigInt(j);return r}
 function val(x,p){ok(x!==0n,"nonzero norm");let a=0;while(x%p===0n){x/=p;a++}return a}
 const rows=[];
 for(const p of [5,7,11,13]){
  for(const j of [1,2]){
   if(j===2&&p>7)continue;
   const m=p**j,h=m/p,e=m-h;
   const reduce=A=>{A=A.slice();for(let i=A.length-1;i>=e;i--){const a=A[i]||0n;for(let k=0;k<p-1;k++)A[i-e+k*h]=(A[i-e+k*h]||0n)-a}return Array.from({length:e},(_,i)=>A[i]||0n)};
   const norm=poly=>{const a=reduce(poly);let A=Array.from({length:e},()=>Array(e).fill(0n));for(let k=0;k<e;k++){let v=reduce(Array(k).fill(0n).concat(a));for(let i=0;i<e;i++)A[i][k]=v[i]}return det(A)};
   let fixtures=0;
   for(const r of [2,p-1]){
    for(const c of [0n,1n]){
     let A=Array(Math.max(r+1,j>1?p+2:0)).fill(0n);
     for(let k=0;k<=r;k++)A[k]+=binom(r,k)*((r-k)%2?-1n:1n);
     A[0]-=BigInt(p)*c;A[1]+=BigInt(p)*c;
     if(j>1)for(let k=0;k<=p+1;k++)A[k]+=binom(p+1,k)*((p+1-k)%2?-1n:1n);
     ok(A.reduce((a,b)=>a+b,0n)===0n,"augmentation");
     ok(val(norm(A),BigInt(p))===r,"primitive exact valuation");
     fixtures++;
    }
   }
   rows.push({p,j,e,fixtures});
  }
 }
 const witnesses=[];
 for(const [p,q,expected] of [[5,401,404],[7,197,200]]){
  const sq=new Set(Array.from({length:q},(_,x)=>x*x%q));let N=1;
  for(let x=0;x<q;x++){let v=((x*x*x-1156*x)%q+q)%q;N+=v===0?1:sq.has(v)?2:0}
  ok(N===expected&&N%p!==0&&(q-1)%(4*p*p)===0,"admissible degree p^2");witnesses.push({p,q,N});
 }
 return {status:"PASS",checks,rows,witnesses};
}
console.log(JSON.stringify(verify(),null,2));
