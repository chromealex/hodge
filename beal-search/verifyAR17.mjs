// AR17 exact bounded BigInt regression.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function depth(n){let out=0n;for(let p=2n;p*p<=n;p++){let e=0n;while(n%p===0n){n/=p;e++}if(e)out=gcd(out,e)}if(n>1n)out=1n;return out}
 function root(n,e){let lo=0n,hi=n+1n;while(hi-lo>1n){let m=(hi+lo)/2n;if(m**e<=n)lo=m;else hi=m}return lo}
 function additive(a){const s=[...a].sort((a,b)=>a<b?-1:a>b?1:0);return s[0]+s[1]===s[2]}
 function key(a){return [...a].sort((a,b)=>a<b?-1:a>b?1:0).join(",")}
 let triples=0,splits=0,legSplits=0,normalCandidates=0,formulaChecks=0,positive=0,bealPowerOutputs=0,controls=0;
 for(let X=2n;X<=70n;X++)for(let Y=X+1n;Y<=100n;Y++){if(gcd(X,Y)!==1n)continue;const Z=X+Y,terms=[X,Y,Z];triples++;
 for(let i=0;i<3;i++){const T=terms[i],others=terms.filter((_,j)=>j!==i),[R,S]=others;if(gcd(depth(R),depth(S))!==1n)continue;
 for(let P=2n;P<T;P++){if(T%P)continue;const Q=T/P;if(Q<=2n||gcd(P,Q)!==1n)continue;splits++;if(i!==2)legSplits++;
 const K=root(P,depth(P));assert(K**depth(P)===P&&depth(K)===1n,"primitive root");
 const actual=new Set(),expected=new Set();
 for(let n=1n;n<=3n;n++){const v=[Q**n,R**n,S**n];if(v.some(a=>a>=Z))continue;
 for(let F=1n;F<Z;F*=K)for(let j=0;j<3;j++){const a=[...v];a[j]*=F;if(a.some(t=>t>=Z))continue;normalCandidates++;if(!additive(a))continue;
 assert(gcd(a[0],a[1])===1n&&gcd(a[0],a[2])===1n&&gcd(a[1],a[2])===1n,"primitive");
 assert(n===1n&&i===2,"strict height normal form");actual.add(key(a));if(a.every(t=>depth(t)>=3n))bealPowerOutputs++;
 }}
 if(i===2){for(const [x,y] of [[X,Y],[Y,X]])for(const eps of [-1n,1n]){formulaChecks++;const numerator=(P+eps)*Q;if(numerator%x)continue;const F=numerator/x-1n;if(F<=1n||(eps===1n&&Q>=x))continue;
 let f=F,j=0n;while(f%K===0n){f/=K;j++}if(f!==1n)continue;
 assert(x*F+Q===y||y+Q===x*F,"exact formula");assert((F+1n)%Q===0n&&(P+eps)%x===0n,"reciprocal divisibility");assert(depth(x*F)===gcd(j,depth(x)),"power preservation");expected.add(key([x*F,y,Q]));
 }}
 assert(actual.size===expected.size&&[...actual].every(k=>expected.has(k)),"classification");positive+=actual.size;
 }}
 }
 for(const [x,y,P,Q,F] of [[2n,13n,5n,3n,5n],[3n,25n,7n,4n,7n]]){assert(x+y===P*Q&&x*F+Q===y&&gcd(x,y)===1n,"positive control");controls++}
 assert(positive>0&&legSplits>0,"branch coverage");
 return {status:"PASS",triples,splits,legSplits,normalCandidates,formulaChecks,positive,bealPowerOutputs,controls};
}
console.log(JSON.stringify(verify(),null,2));
