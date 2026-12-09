// Exact necessary local squareclass tests for (1+i)-descent over Q(i).
function verify(){
 const ok=(x,m)=>{if(!x)throw Error(m);checks++};let checks=0;
 const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c];
 const norm=([a,b])=>a*a+b*b;
 const divide=([a,b],[c,d])=>{let n=c*c+d*d,x=(a*c+b*d)/n,y=(b*c-a*d)/n;ok(Number.isInteger(x)&&Number.isInteger(y),"Gaussian quotient");return [x,y]};
 const mods=(a,p)=>(a%p+p)%p;
 const rows=[];
 for(const [D,ps] of [[34,[[4,1],[4,-1]]],[210,[[3,0],[2,1],[2,-1],[7,0]]]]){
 let gens=[[0,1],...ps], candidates=[];
 const support=ps.reduce((a,b)=>mul(a,b),[1,0]);
 ok(support[0]===D/2&&support[1]===0,"support product");
 for(let mask=0;mask<2**gens.length;mask++){
 let a=[1,0];for(let j=0;j<gens.length;j++)if(mask>>j&1)a=mul(a,gens[j]);
 let checksLocal=[];
 for(let j=0;j<ps.length;j++){
  const q=ps[j],inert=q[1]===0,p=inert?q[0]:norm(q);
  const reduce=inert?(a=>a.map(x=>mods(x,p))):(a=>mods(a[0]+a[1]*Array.from({length:p},(_,i)=>i).find(i=>mods(q[0]+q[1]*i,p)===0),p));
  const sqs=new Set();for(let x=0;x<p;x++)for(let y=0;y<(inert?p:1);y++)sqs.add(JSON.stringify(reduce(mul([x,y],[x,y]))));
  ok(sqs.size===((inert?p*p:p)+1)/2,"finite field square count");
  const e=mask>>(j+1)&1,unit=e?divide(a,q):a;
  const root=e?mul([0,1],divide([D/2,0],q)):[1,0];
  const value=reduce(mul(unit,root));
  ok(inert?value.some(Boolean):value!==0,"unit residue");
  const pass=sqs.has(JSON.stringify(value));
  checksLocal.push(pass);
 }
 candidates.push({mask,a,checks:checksLocal});
 }
 const matrix=ps.map((q,j)=>gens.map((g,k)=>candidates[1<<k].checks[j]?0:1));
 for(const c of candidates)for(let j=0;j<ps.length;j++){
  let bit=0;for(let k=0;k<gens.length;k++)if(c.mask>>k&1)bit^=matrix[j][k];
  ok(c.checks[j]===(bit===0),"linearity");
 }
 const reduced=matrix.map(x=>x.slice());let rank=0;
 for(let j=0;j<gens.length;j++){
  let k=rank;while(k<reduced.length&&!reduced[k][j])k++;if(k===reduced.length)continue;
  [reduced[k],reduced[rank]]=[reduced[rank],reduced[k]];
  for(let i=0;i<reduced.length;i++)if(i!==rank&&reduced[i][j])reduced[i]=reduced[i].map((x,t)=>x^reduced[rank][t]);rank++;
 }
 const remaining=candidates.filter(x=>x.checks.every(Boolean));ok(remaining.length===2**(gens.length-rank)&&remaining.length===8,"dimension upper bound");
 rows.push({D,ps,matrix,reduced,rank,remaining:remaining.map(({mask,a})=>({mask,a})),total:candidates.length})
 }
 return {status:"PASS",checks,rows}
}
console.log(JSON.stringify(verify(),null,2));
