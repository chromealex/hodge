// AR23 exact BigInt regression.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function val(n,p){let h=0;while(n%p===0n){n/=p;h++}return h}
 function primePower(n){if(n<2n)return null;for(let p=2n;p*p<=n;p++){if(n%p)continue;let e=0;while(n%p===0n){n/=p;e++}return n===1n?[p,e]:null}return [n,1]}
 let quotients=0,lte=0,single=0,evenDifference=0,dyadicSum=0,dyadicDiff=0,residual=0,exceptions=0;
 for(let U=3n;U<=32n;U++)for(let V=2n;V<U;V++){if(gcd(U,V)!==1n)continue;for(const k of [3n,5n,7n,11n])for(const eps of [-1n,1n]){
 const D=U+eps*V,T=U**k+eps*V**k,Q=T/D;
 assert(T%D===0n&&Q>k&&gcd(D,Q)===gcd(D,k),"quotient");quotients++;
 if(D%k===0n){assert(val(Q,k)===1,"LTE");lte++}
 // Factor only a bounded small expression, avoiding unbounded trial division.
 if(T<=1000000n){const pp=primePower(T);if(pp){assert(D===1n&&eps===-1n,"prime power factor");assert((pp[0]-1n)%k===0n,"order");single++}}
 }}
 for(let U=3n;U<=200n;U++)for(let V=2n;V<U;V++){if(gcd(U,V)!==1n)continue;
 if((U-V)%2n){const pp=primePower(U*U-V*V);if(pp){assert(U-V===1n,"odd prime square difference");evenDifference++}}
 else {assert((U*U+V*V)%8n===2n,"odd square sum");dyadicSum++;const pp=primePower(U*U-V*V);if(pp&&pp[0]===2n){const r=BigInt(pp[1]);assert(U===2n**(r-2n)+1n&&V===2n**(r-2n)-1n,"dyadic roots");dyadicDiff++}}
 }
 // Exact power-root controls: consecutive 8 and 9, with residual exponents 3 and 2.
 assert(9n**2n-8n**2n===17n&&9n**3n-8n**3n===7n*31n,"Catalan controls");exceptions+=2;
 for(let k=3n;k<=25n;k+=2n){assert(9n**k-8n**k>0n,"residual positivity");residual++}
 for(let r=3n;r<=20n;r++){const U=2n**(r-2n)+1n,V=2n**(r-2n)-1n;assert(U*U-V*V===2n**r,"dyadic formula");dyadicDiff++}
 assert(single>0&&lte>0&&dyadicSum>0,"branch coverage");
 return {status:"PASS",quotients,lte,single,evenDifference,dyadicSum,dyadicDiff,residual,exceptions};
}
console.log(JSON.stringify(verify(),null,2));
