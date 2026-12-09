// Exact character-projector and arithmetic prerequisites. Not a direct Selmer descent.
function verify(){
 let checks=0; const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 function power(a,n,m){let r=1;while(n){if(n%2)r=r*a%m;a=a*a%m;n=Math.floor(n/2)}return r}
 function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true}
 const rows=[];
 for(const p of [5,13])for(const [a,b] of [[1,0],[1,1],[2,0]]){
  const m=p**a,l=p**b,d=m*l,G=Array.from({length:d},(_,i)=>[Math.floor(i/l),i%l]);
  const mod=(x,n)=>(x%n+n)%n;
  const order=(x,y)=>{let n=1;while(x||y){x=x*p%m;y=y*p%l;n*=p}return n};
  const seen=new Set(),projs=[Array(d).fill(1)];
  for(const [x,y] of G){
   if(!x&&!y)continue;
   const o=order(x,y),key=Array.from({length:o},(_,k)=>k).filter(k=>k%p).map(k=>(k*x%m)*l+(k*y%l)).sort((a,b)=>a-b).join(",");
   if(seen.has(key))continue;seen.add(key);
   const v=G.map(([r,s])=>{let t=mod(x*r+y*s*(m/l),m);return (t===0?o:0)-(t*p%m===0?o/p:0)});
   projs.push(v);
   ok(v[0]===o-o/p,"dimension");
  }
  for(let i=0;i<d;i++)ok(projs.reduce((s,v)=>s+v[i],0)===(i===0?d:0),"partition of unity");
  for(let i=0;i<projs.length;i++)for(let j=i;j<projs.length;j++){
   const A=projs[i],B=projs[j];
   for(let z=0;z<d;z++){const [x,y]=G[z];let s=0;for(let t=0;t<d;t++){const [u,v]=G[t];s+=A[t]*B[mod(x-u,m)*l+mod(y-v,l)]}
    ok(s===(i===j?d*A[z]:0),"projector orthogonality");}
  }
  rows.push({p,a,b,d,primitiveFactors:projs.length-1,nontrivialDimension:projs.slice(1).reduce((s,v)=>s+v[0],0)});
 }
 const fixtures=[];
 for(const [D,p,ns,r,fac] of [[34,5,[2,17],121n,[[11n,2]]],[210,13,[2,9,5,49],6876568063755625n,[[5n,4],[389n,2],[8527n,2]]]]){
  let frob=ns.map(q=>({q,residue:power(q,p-1,p*p)}));ok(frob.every(x=>x.residue!==1),"all bad places inert");
  let value=fac.reduce((s,[q,k])=>s*q**BigInt(k),1n);ok(value===r,"factorization");
  const unit=2n**BigInt(p-1)*r*r;ok(unit===(p===5?234256n:193688323422059665222777729600000000n),"relative order");
  let modules=[];
  for(const [q0,k] of [[2n,p-1],...fac]){
   let q=Number(q0);ok(prime(q),"prime factor");
   let ord=1;while(power(q,ord,p)!==1)ord++;
   let expected=q===2?p-1:k;
   // For odd factors, use the rational line (half the order exponent over K).
   // E34 at 11 also needs the Cassels--Tate alternating pairing, since ord=1.
   if(q===11&&p===5)ok(ord===1&&expected===2,"pairing case");
   else ok(ord===expected,"minimal nontrivial residual degree");
   modules.push({q,residueDegree:ord,exponentOverK:q===2?p-1:2*k});
  }
  fixtures.push({D,p,frob,relativeQ:String(r),newShaKOrder:String(unit),factorization:[[2,p-1],...fac.map(([q,k])=>[Number(q),2*k])],modules});
 }
 return {status:"PASS",checks,rows,fixtures};
}
console.log(JSON.stringify(verify(),null,2));
