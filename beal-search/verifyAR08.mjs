// AR08 exact BigInt regression; synthetic fixtures are not Beal outputs.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
 function depth(n){if(n<2n)return 0;let e=0;for(let p=2n;p*p<=n;p++){let k=0;while(n%p===0n){n/=p;k++}if(k)e=gcd(e,k)}if(n>1n)e=gcd(e,1);return e}
 function isPrimePower(n){if(n<2n)return false;for(let p=2n;p*p<=n;p++)if(n%p===0n){while(n%p===0n)n/=p;return n===1n}return true}
 let gapChecks=0,forwardChecks=0,sameChecks=0,rationalBounds=0,apChecks=0,bothPowerEdges=0,forwardFixtures=0;
 for(let T=2n;T<=20n;T++)for(let k=2n;k<=24n;k++)for(let l=2n;l<=24n;l++){
 if(k===l||gcd(k,l)!==1n)continue;const W=T**(k*l),a=T**l,b=T**k,L=W-(a-1n)**k,R=(a+1n)**k-W,S=(b+1n)**l-W;
 assert(k<l?L<S:L>S,"opposite gaps");gapChecks++;assert(k<l?R<S:R>S,"forward gaps");forwardChecks++;
 if(k>l){assert(k*b-l*a>2n*k*l,"strict rational bound");assert(L*(a+k)>=W*k,"lower bound");assert(S*(b-l)<=W*l,"upper bound");rationalBounds++}
 }
 for(let k=2n;k<=20n;k++)for(let U=2n;U<=50n;U++){assert((U+1n)**k-U**k>U**k-(U-1n)**k,"same exponent convexity");sameChecks++}
 const max=100000n,powers=new Map();
 for(let a=2n;a*a<=max;a++)for(let p=2,v=a*a;v<=max;p++,v*=a)powers.set(v,gcd(powers.get(v)||0,p)===0?p:Math.max(powers.get(v)||0,p));
 // The largest available exponent is the gcd of the factorization valuations.
 for(const [v,p] of powers)assert(depth(v)===p,"maximal depth");
 const vals=[...powers.keys()].sort((a,b)=>a<b?-1:1);
 for(let i=0;i<vals.length;i++)for(let j=i+1;j<vals.length;j++){
 const x=vals[i],w=vals[j],d=w-x,z=w+d;if(d%2n===0n||gcd(x,d)!==1n||!isPrimePower(d)||!powers.has(z))continue;
 apChecks++;const k=gcd(powers.get(x),powers.get(w)),l=gcd(powers.get(w),powers.get(z));assert(k===1||l===1,"AP rigidity");if(k>1||l>1)bothPowerEdges++;
 }
 // Synthetic forward ordering controls at a common power, no assertion of prime-power gaps.
 for(let T=2n;T<=9n;T++)for(const [k,l] of [[3n,2n],[5n,3n],[7n,5n]]){const W=T**(k*l),N=(T**l+1n)**k-W,d=(T**k+1n)**l-W;assert(N>d,"forward ordering");forwardFixtures++}
 return {status:"PASS",gapChecks,forwardChecks,sameChecks,rationalBounds,apChecks,apWithOneSharedEdge:bothPowerEdges,forwardFixtures};
}
console.log(JSON.stringify(verify(),null,2));
