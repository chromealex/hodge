// Exact finite-character product/phase and unit-exponent checks; not actual L-value computations.
function verify(){
 const rows=[];
 for(const p of [5,13]){
  const mod=x=>(x%p+p)%p;
  const nonsq=p===5?3:11,j2=p===5?1:4;
  const mul=([a,b],[c,d])=>[mod(a*c+nonsq*b*d),mod(a*d+b*c)];
  function pow(a,n){let r=[1,0];while(n){if(n%2)r=mul(r,a);a=mul(a,a);n=Math.floor(n/2)}return r}
  const lambda=[1,1],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
  for(const [a,b] of [[1,0],[1,1],[2,1],[2,2]]){
   const m=p**a,l=p**b,d=m*l;
   const ord=x=>{x=(x%m+m)%m;let k=0;while(x){x=x*p%m;k++}return k};
   for(const [r,s,t,u] of [[1,0,0,1],[1,1,1,2],[0,1,1,1]]){
    let prod=[1,0],phase1=0,phase2=0,e1=0,e2=0,un1=0,un2=0,count=0;
    for(let i=0;i<m;i++)for(let j=0;j<l;j++){
     if(!i&&!j)continue;
     let x=(r*i+s*j*(m/l))%m,y=(t*i+u*j*(m/l))%m;
     let o1=ord(x),o2=ord(y),n=Math.max(o1,o2);
     if(!n)throw Error("nontrivial");
     let scale=p**(a-n),x0=mod(x/scale),y0=mod(y/scale);
     if(!Number.isInteger(x/scale)||!Number.isInteger(y/scale))throw Error("valuation scale");
     let q=mod(nonsq*(x0-y0)**2-j2*(x0+y0)**2);
     if(!q)throw Error("isotropic");
     prod=mul(prod,mul(lambda,[q,0]));
     phase1=(phase1+x)%m;phase2=(phase2+y)%m;
     if(o1)e1+=o1+1;else un1++;
     if(o2)e2+=o2+1;else un2++;
     count++;
    }
    if(count!==d-1||phase1||phase2||!eq(prod,pow(lambda,d-1)))throw Error("product or phase");
    if([e1,e2,un1,un2].some(x=>x%(p-1)))throw Error("unit exponents");
    rows.push({p,a,b,d,characters:count,unitExponents:[e1,e2,un1,un2],residue:prod});
   }
  }
 }
 return {status:"PASS",configurations:rows.length,charactersChecked:rows.reduce((s,x)=>s+x.characters,0),rows};
}
console.log(JSON.stringify(verify(),null,2));
