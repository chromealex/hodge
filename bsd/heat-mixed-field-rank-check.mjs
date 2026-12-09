// Exact finite permutation-character identities; not an analytic rank check.
function verify(){
 const out=[];
 for(const p of [3,5,7,13]){
 const forms=[...Array.from({length:p},(_,j)=>[1,j]),[0,1]];
 let checks=0,rows=0;
 const gram=Array.from({length:p+1},()=>Array(p+1).fill(0));
 const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 for(let u=1;u<p;u++)for(let x=0;x<p;x++)for(let y=0;y<p;y++){
  let tau=forms.map(([a,b])=>u!==1?0:(a*x+b*y)%p===0?p-1:-1);
  let fixed=0;for(let i=0;i<p;i++)for(let j=0;j<p;j++)if((u*i+x-i)%p===0&&(u*j+y-j)%p===0)fixed++;
  ok(tau.reduce((a,b)=>a+b,0)===fixed-1,"row aggregate");
  for(let i=0;i<forms.length;i++){
    const [a,b]=forms[i];let f=0;for(let t=0;t<p;t++)if((u*t+a*x+b*y-t)%p===0)f++;
    ok(f===1+tau[i],"degree p action");
    for(let j=0;j<forms.length;j++)gram[i][j]+=tau[i]*tau[j];
  }
  rows++;
 }
 for(let i=0;i<forms.length;i++)for(let j=0;j<forms.length;j++)ok(gram[i][j]===(i===j?rows:0),"orthogonality");
 const pairs=[];for(let i=0;i<forms.length;i++)for(let j=i;j<forms.length;j++)pairs.push([i,j]);
 for(const [i,j] of pairs)for(const [k,l] of pairs){
  const inner=(a,b,c,d)=>gram[a][c]*gram[b][d];
  let v=inner(i,j,k,l)+inner(i,j,l,k)+inner(j,i,k,l)+inner(j,i,l,k);
  ok(v===((i===k&&j===l)?(i===j?4:2)*rows*rows:0),"symmetrized tensor Gram");
 }
 for(let seed=0;seed<8;seed++){let d=0,t=0,w=0;for(let i=0;i<forms.length;i++)for(let j=0;j<forms.length;j++){
  const z=(Math.min(i,j)*17+Math.max(i,j)*31+seed*11)%23;
  t+=z;if(i===j)d+=z;w+=(i===j?p*p-p+1:1-p)*z;
 }ok(w===p*p*d-(p-1)*t,"aggregate");}
 out.push({p,rows,pairs:pairs.length,checks});
 }
 return {status:"PASS",results:out,checks:out.reduce((s,x)=>s+x.checks,0),rows:out.reduce((s,x)=>s+x.rows,0)};
}
console.log(JSON.stringify(verify(),null,2));
