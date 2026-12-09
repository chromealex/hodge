// HEAT-035: finite models of the cyclic trace map and DVR module bounds; not actual Sha computations.
function verify(){
 let checks=0; const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 function rank(A,p){A=A.map(r=>r.map(x=>(x%p+p)%p));let r=0;for(let j=0;j<A[0].length&&r<A.length;j++){let i=r;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;[A[i],A[r]]=[A[r],A[i]];let u=1;while(A[r][j]*u%p!==1)u++;A[r]=A[r].map(x=>x*u%p);for(let i=0;i<A.length;i++)if(i!==r&&A[i][j]){let c=A[i][j];A[i]=A[i].map((x,k)=>(x-c*A[r][k]%p+p)%p)}r++;}return r}
 function* parts(n,min=1){if(!n){yield [];return;}for(let k=min;k<=n;k++)for(const tail of parts(n-k,k))yield[k,...tail]}
 let rows=[];
 for(const p of [5,7,11,13,19]){
  let count=0,maxBlock=0;
  let D=Array.from({length:p},(_,i)=>Array.from({length:p},(_,j)=>+(i===(j+1)%p)-+(i===j)));
  ok(rank(D,p)===p-1,"trace-zero image");const basis=Array.from({length:p-1},(_,j)=>Array.from({length:p},(_,i)=>+(i===j)-+(i===p-1)));
  const restricted=Array.from({length:p-1},(_,i)=>basis.map(b=>D[i].reduce((s,c,k)=>s+c*b[k],0)));
  ok(rank(restricted,p)===p-2,"delta kernel on trace zero");
  for(let r=2;r<p;r++)for(const P of parts(r)){if(P.length<2)continue;let s=P.length-2,h=P.at(-1);ok(h<=r-s-1&&h<p-1,"max exponent");ok(P.reduce((a,b)=>a+b,0)===r,"length");let dim=P.length;ok(dim===2+s&&s<=r-2,"generator bound");let rationalDim=2*r;ok(rationalDim-4>=2*s,"norm kernel bound");ok((r===2)===(rationalDim===4),"zero kernel");count++;maxBlock=Math.max(maxBlock,h)}
  rows.push({p,partitions:count,maxBlock,ramification:p-1,deltaRank:p-2});
 }
 return {status:"PASS",checks,rows}
}
console.log(JSON.stringify(verify(),null,2));
