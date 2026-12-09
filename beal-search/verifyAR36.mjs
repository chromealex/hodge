// AR36 exact synthetic regression.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 function pow(a,e,m){let r=1n;a=mod(a,m);while(e){if(e&1n)r=r*a%m;a=a*a%m;e>>=1n}return r}
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function order(a,p){let x=1n,k=0;do{x=x*a%p;k++}while(x!==1n);return k}
 let normTorsion=0,exceptional=0,liftChecks=0,wieferich=0,nonWieferich=0,eulerChecks=0,valuationChecks=0,unitDimensions=0,affinePairs=0;
 // Cyclic residue field unit group, written additively in its exponent group.
 for(const p of [3n,5n,7n,11n,13n,17n,19n,31n]){
 const f=order(2n,p),M=2n**BigInt(f)-1n,T=f%2===0?2n**BigInt(f/2)+1n:M;
 assert(M%p===0n,"residue contains zeta");
 for(const q of [3n,5n,7n,11n,13n,17n,31n]){if(q===p)continue;
 // Enumerate the p possible residues with b^p=1, not the entire field.
 let hits=0;for(let i=0n;i<p;i++){const x=i*(M/p);if(mod(q*x-2n*(M/p),M)===0n)hits++}
 assert(hits===1,"relative norm removes residue q torsion");normTorsion++;
 if(T%q===0n)exceptional++;
 for(let j=1n;j<=12n;j++){assert(gcd(q,2n**j)===1n,"injectivity on lift kernel");liftChecks++}
 }
 }
 for(const p of [3n,5n,7n,11n,13n,17n,19n,31n,1093n,3511n]){
 const M=p*p,F=(pow(2n,p-1n,M)-1n)/p;assert(pow(2n,p-1n,M)%p===1n,"Fermat");
 if(F===0n){wieferich++;
 // First Hensel digit for the transformed polynomial.
 let j=0n;while(mod((2n**p-2n)/(p*p)+2n**(p-1n)*j,p)!==0n)j++;
 assert(pow(2n+p*j,p,p**3n)===2n,"Wieferich local root lift");
 }else nonWieferich++;
 for(const r of [1n,2n,3n,5n,p-1n,p,p+1n]){
 assert(pow(2n,r*(p-1n),M)===mod(1n+r*p*F,M),"Euler expansion");
 if(r%p!==0n&&F!==0n)assert(pow(2n,r*(p-1n),M)!==1n,"Wieferich necessary");
 eulerChecks++;
 }
 }
 for(const [p,q] of [[3,5],[5,3],[7,3],[7,5],[11,3],[11,5]]){
 const modq=x=>(x%q+q)%q;
 for(let r=1;r<p;r++)for(let j=0;j<p;j++){
 const v=Array.from({length:p},(_,i)=>modq(1-((i*r)%p===j?p:0)));
 assert(v.reduce((a,b)=>modq(a+b),0)===0,"sum valuation");
 // e_j-e_0 augmentation basis maps to two nonzero entries, opposite signs.
 const w=v.map((x,i)=>modq(x-(1-((i*r)%p===0?p:0))));
 assert(w.filter(x=>x!==0).length===(j===0?0:2),"split valuation basis");valuationChecks++;
 }
 const pairs=new Set();for(let a=1;a<p;a++)for(let b=0;b<p;b++)pairs.add(b+":"+((a+b)%p));
 assert(pairs.size===p*(p-1),"two-transitivity");affinePairs+=pairs.size;
 }
 for(const p of [3,5,7,11,13,17,19]){
 const places=p*(p-1)/2,orbits=(p-1)/2,rank=places-1,inv=orbits-1;
 assert(rank-inv===(p-1)**2/2&&(rank-inv)/(p-1)===orbits,"unit multiplicity");unitDimensions++;
 }
 assert(exceptional>0&&wieferich===2&&nonWieferich>0,"coverage");
 return {status:"PASS",normTorsion,exceptional,liftChecks,wieferich,nonWieferich,eulerChecks,valuationChecks,unitDimensions,affinePairs};
}
console.log(JSON.stringify(verify(),null,2));
