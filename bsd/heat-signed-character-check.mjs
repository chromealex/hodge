// Exact finite character-coefficient check; no central-rank inference.
function verify(){
 const out=[];
 for(const p of [3,5,7]){
  const rows=[];for(let x=0;x<p;x++)for(let y=0;y<p;y++)rows.push([x,y]);
  const forms=[...Array.from({length:p},(_,i)=>[1,i]),[0,1]];
  const tau=(L,U)=>((L[0]*U[0]+L[1]*U[1])%p===0?p-1:-1);
  const zero=U=>U[0]===0&&U[1]===0;
  let cases=0,bsum=0,coeff=Array.from({length:p+1},()=>Array(p+1).fill(0));
  for(let u=1;u<p;u++)for(let v=1;v<p;v++)for(const U of rows)for(const W of rows){
   const det=(U[0]*W[1]-U[1]*W[0])%p;
   let d;if(u!==1&&v!==1)d=0;else if(u!==1)d=Number(zero(W));else if(v!==1)d=Number(zero(U));else d=zero(U)&&zero(W)?2:det===0?1:0;
   const a=Number(u===1&&zero(U))+Number(v===1&&zero(W));
   const b=Number(u===1&&v===1&&!zero(U)&&!zero(W)&&det===0);
   if(d!==a+b)throw Error("defect decomposition");
   cases++;bsum+=b;
   if(u===1&&v===1)for(let i=0;i<forms.length;i++)for(let j=0;j<forms.length;j++)coeff[i][j]+=d*tau(forms[i],U)*tau(forms[j],W);
  }
  if(bsum!==(p+1)*(p-1)**2)throw Error("D count");
  let checks=0;for(let i=0;i<forms.length;i++)for(let j=0;j<forms.length;j++){let exp=(p-1)**2*(i===j?p*p-p+1:1-p);if(coeff[i][j]!==exp)throw Error("character coefficient");checks++}
  out.push({p,cases,checks,diagonal:[p*p-p+1,p**4],offDiagonal:[1-p,p**4]});
 }
 return {status:"PASS",cases:out.reduce((s,x)=>s+x.cases,0),checks:out.reduce((s,x)=>s+x.checks,0),results:out};
}
console.log(JSON.stringify(verify(),null,2));
