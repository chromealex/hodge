// AR15 exact bounded BigInt regression.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function val(n,p){let h=0;while(n%p===0n){n/=p;h++}return h}
 function factors(n){let out=[];for(let p=2n;p*p<=n;p++){if(n%p)continue;let e=0;while(n%p===0n){n/=p;e++}out.push([p,e])}if(n>1n)out.push([n,1]);return out}
 let triples=0,valuation=0,gcdChecks=0,generator=0,strict=0,primeExtraction=0,criterion=0,perfectIndex=0,square=0;
 for(let U=2n;U<=45n;U++)for(let V=1n;V<U;V++){if(gcd(U,V)!==1n)continue;for(const n of [3n,5n,7n,9n,15n,21n,25n,27n])for(const sign of [-1n,1n]){
 const D=U+sign*V,T=U**n+sign*V**n,Q=T/D;
 assert(T%D===0n&&gcd(D,Q)===gcd(D,n),"gcd");gcdChecks++;
 const f=factors(D);for(const [l,h] of f){assert(val(T,l)===h+val(n,l),"LTE");valuation++}
 for(const p of [3,4,5,7]){const condition=f.every(([l,h])=>val(n,l)%p===0);const depthD=f.every(([l,h])=>h%p===0);const conditional=f.every(([l,h])=>val(T,l)%p===0);if(conditional)assert(depthD===condition,"power iff on D support");criterion++;if(factors(n).every(([l,h])=>h%p===0)){assert(condition,"power index");perfectIndex++}}
 if([3n,5n,7n].includes(n)){assert((D%n===0n)===(T%n===0n),"prime index support");primeExtraction++}
 assert(D**n!==T,"nontrivial generator");assert(gcd(U,V)===1n&&gcd(D,V)===1n,"primitive");
 // (D/V)^n=(D^n/T)*(T/V^n), exact cross multiplication.
 const g=gcd(D**n,T),wn=D**n/g,wd=T/g;assert(wn*T===wd*D**n&&gcd(wn,V)===1n&&gcd(wd,V)===1n&&gcd(wn,U)===1n&&gcd(wd,U)===1n,"ratio identity/support");generator++;
 const H=sign===1n?T:U**n,Hnew=sign===1n?D:U;assert(Hnew<H,"height");strict++;triples++;
 }}
 for(let U=2n;U<=80n;U++)for(let V=1n;V<U;V++){if(gcd(U,V)!==1n||(U-V)%2n===0n)continue;assert(gcd(U-V,U+V)===1n&&(U-V)*(U+V)===U*U-V*V,"square branch");square++}
 assert(perfectIndex>0&&primeExtraction>0,"branch coverage");
 return {status:"PASS",triples,valuation,gcdChecks,generator,strict,primeExtraction,criterion,perfectIndex,square};
}
console.log(JSON.stringify(verify(),null,2));
