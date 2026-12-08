// Exact checks of subset-sum degeneracies and local character factorization.
function mod(x,p){return (x%p+p)%p;}
function jac(x,p){x=mod(x,p);let s=1;while(x){while(x%2===0){x/=2;if(p%8===3||p%8===5)s=-s;}[x,p]=[p,x];if(x%4===3&&p%4===3)s=-s;x%=p;}return p===1?s:0;}
const subsets=(d,p)=>Array.from({length:8},(_,mask)=>mod(d.reduce((s,x,i)=>s+((mask>>i)&1)*x,0),p));
let tripleChecks=0, goodTriples=0, collisionChecks=0, factorChecks=0, primeChecks=0;
for(const p of [11,13,17,19,23,29,31,37,41]){
 const step=[2,3,5],J=5, vals=Array.from({length:J},(_,i)=>i);
 let good=null;
 for(const j0 of vals)for(const k0 of vals)for(const j1 of vals)for(const k1 of vals)for(const j2 of vals)for(const k2 of vals){
   const d=[(j0-k0)*step[0],(j1-k1)*step[1],(j2-k2)*step[2]];
   const s=subsets(d,p),isGood=new Set(s).size===8;
   if(isGood){goodTriples++;if(good===null)good=s;}
   else if(!s.some((x,i)=>s.slice(i+1).includes(x)))throw Error("collision");
   tripleChecks++;
 }
 for(let a=0;a<8;a++)for(let b=a+1;b<8;b++){
   let c=Array.from({length:3},(_,i)=>(((a>>i)&1)-((b>>i)&1))*step[i]);let i=c.findIndex(x=>x!==0);
   for(let j=0;j<p;j++){
      let cnt=0;for(let u=0;u<J;u++)for(let v=0;v<J;v++)if(mod(c[i]*(u-v),p)===j)cnt++;
      if(cnt>J*Math.ceil(J/p))throw Error("difference residue bound");collisionChecks++;
   }
 }
 if(good===null)throw Error("no squarefree example");
 for(let a=0;a<p;a++)for(let b=0;b<p;b++){
   let prod=1;for(let t of good)prod=mod(prod*mod((a+t)*(a+t)+b*b,p),p);
   let direct=good.reduce((s,t)=>s*jac((a+t)*(a+t)+b*b,p),1);
   if(jac(prod,p)!==direct)throw Error("character product");
   if(p%4===1){let i=1;while(mod(i*i+1,p))i++;let u=mod(a+i*b,p),v=mod(a-i*b,p),P=x=>good.reduce((s,t)=>mod(s*(x+t),p),1);
      if(direct!==jac(P(u),p)*jac(P(v),p))throw Error("split coordinate");}
   factorChecks++;
 }
 primeChecks++;
}
if(primeChecks!==9||tripleChecks!==140625||goodTriples!==43424||collisionChecks!==6188||factorChecks!==6321)throw Error("coverage");
console.log(JSON.stringify({status:"PASS",primes:primeChecks,tripleChecks,goodTriples,collisionChecks,factorChecks},null,2));
