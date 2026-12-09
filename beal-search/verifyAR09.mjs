// AR09 exact BigInt regressions, synthetic controls not Beal solutions.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function val(n,p){let v=0;while(n%p===0n){n/=p;v++}return v}
 function root(n,e){let lo=0n,hi=1n;while(hi**e<=n)hi*=2n;while(hi-lo>1n){const m=(lo+hi)/2n;if(m**e<=n)lo=m;else hi=m}return lo}
 function power(n,e){return root(n,e)**e===n}
 function prime(n){if(n<2n)return false;for(let p=2n;p*p<=n;p++)if(n%p===0n)return false;return true}
 function pp(n){if(n<2n)return false;for(let p=2n;p*p<=n;p++){if(n%p===0n){while(n%p===0n)n/=p;return n===1n}}return true}
 let fusion=0,fusionPass=0,polynomial=0,kDivides=0,primeGap=0,positiveSynthetic=0,split=0;
 for(let t=1;t<=25;t++)for(const J of [1n,3n,9n,27n,81n,729n,3n**12n,5n**15n,3n**20n,7n**21n,3n**35n])for(let q=2n;q<=8n;q++)for(let r=2n;r<=8n;r++){const W=2n**BigInt(t)*J,g=gcd(q,r),L=q*r/g;const actual=power(W,q)&&power(2n*W,r);const expected=BigInt(t)%q===0n&&BigInt(t+1)%r===0n&&power(J,L);assert(actual===expected,"fusion");if(actual){assert(g===1n,"coprime");fusionPass++;if(J>1n)positiveSynthetic++}fusion++}
 for(const k of [3n,5n,7n,11n,13n,17n,19n])for(let S=4n;S<=160n;S+=2n){const x=(S-1n)**k,y=(S+1n)**k,D=(y-x)/2n,W=(x+y)/2n,Q=W/S;assert(W%S===0n&&D% (S*S)===1n&&Q%(S*S)===k%(S*S),"polynomial residues");assert(Q>k&&Q%2n===1n&&gcd(D,W)===1n&&gcd(S,Q)===gcd(S,k),"factor identities");assert(Q<(S+1n)**(k-1n)&&val(W,2n)===val(S,2n),"bounds");if(S%k===0n){assert(val(Q,k)===1,"LTE");kDivides++}else assert(Q%k!==0n,"mod k");polynomial++;
 for(let L=2n;L<=8n;L++){const t=val(S,2n),J=W/(2n**BigInt(t)),b=val(S,k),Fpart=S/(2n**BigInt(t)*k**BigInt(b)),Gpart=Q/(b?k:1n);const expected=power(Fpart,L)&&power(Gpart,L)&&(b===0||BigInt(b+1)%L===0n);assert(power(J,L)===expected,"odd split");split++}
 }
 for(let U=3n;U<=25n;U+=2n)for(let V=U+2n;V<=31n;V+=2n){if(gcd(U,V)!==1n)continue;for(let k=3n;k<=7n;k+=2n){const diff=V**k-U**k;if(diff%4n!==2n||!pp(diff/2n))continue;assert(prime(k)&&V-U===2n,"odd support");primeGap++}}
 assert(positiveSynthetic>0,"positive control");
 return {status:"PASS",fusion,fusionPass,positiveSynthetic,polynomial,kDivides,primeGap,split}
}
console.log(JSON.stringify(verify(),null,2));
