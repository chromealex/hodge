// Stage 118: finite fixed-axis character checks and exact integer lower bound.
// This does not compute the actual Milnor or Tjurina algebra.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
const K=[];
for(let i=0;i<6;i++)for(let j=0;j<6;j++)if(j!==i)for(let k=0;k<6;k++)if(k!==i&&k!==j){const a=Array(6).fill(0);a[i]=1;a[j]=2;a[k]=3;K.push(a)}
const key=(a,r=1)=>a.slice(0,5).map(x=>((r*(x-a[5])%6)+6)%6).join("");
const keys=new Set(K.map(a=>key(a)));ck(K.length===120&&keys.size===120,"characters");
const counts=[];
for(const a of K){const powers=new Set(Array.from({length:6},(_,r)=>key(a,r)));ck(powers.size===6,"order");const fixed=[...powers].filter(k=>keys.has(k));ck(fixed.length===1&&fixed[0]===key(a),"fixed axis");counts.push(fixed.length)}
const n=120n,mu=2n**n,tau=(mu+n-1n)/n;
ck(tau*n>=mu&&(tau-1n)*n<mu,"ceiling");
return {status:"PASS",tangentCharacters:keys.size,orderSixCharacters:K.length,oneDimensionalFixedSpaces:counts.filter(x=>x===1).length,milnorLowerBound:mu.toString(),tjurinaLowerBound:tau.toString()};
}
console.log(JSON.stringify(audit(),null,2));
