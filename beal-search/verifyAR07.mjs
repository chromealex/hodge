// AR07 exact BigInt regression; synthetic controls are not Beal solutions.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
 const mod=(a,n)=>(a%n+n)%n;
 function eg(a,b){if(!b)return [a,1n,0n];const [g,s,t]=eg(b,a%b);return [g,t,s-a/b*t]}
 function inv(a,n){const [g,s]=eg(mod(a,n),n);assert(g===1n,"inverse");return mod(s,n)}
 function pow(a,e,n){a=mod(a,n);if(e<0n){a=inv(a,n);e=-e}let z=1n;while(e){if(e&1n)z=z*a%n;a=a*a%n;e>>=1n}return z}
 function root(n,e){if(n<0n)throw Error("negative root");let lo=0n,hi=1n;while(hi**e<=n)hi*=2n;while(hi-lo>1n){const mid=(hi+lo)/2n;if(mid**e<=n)lo=mid;else hi=mid}return lo}
 function phiFactors(n){const out=[];for(let p=2n;p*p<=n;p++){if(n%p)continue;let a=1n;while(n%p===0n){n/=p;a*=p}out.push([a,a-a/p])}if(n>1n)out.push([n,n-1n]);return out}
 function pairs(x,d,q,r){const u=q*inv(q,r),T=mod(pow(2n,u,x)*d,x),out=[];for(let w=1n;w<x;w++)if(gcd(w,x)===1n&&pow(w,q*r,x)===T)out.push([mod(pow(w,r,x)*pow(2n,-u/q,x),x),mod(pow(w,q,x)*pow(2n,(1n-u)/r,x),x)]);return out}
 function count(x,d,q,r){const u=q*inv(q,r);let c=1n;for(const [n,phi] of phiFactors(x)){const e=gcd(q*r,phi),T=mod(pow(2n,u,n)*d,n);if(pow(T,phi/e,n)!==1n)return 0n;c*=e}return c}
 function window(H,d,q,r){return [root(d,q)+1n,root(H-d-1n,q),root(2n*d,r)+1n,root(H-1n,r)]}
 function reconstructed(x,H,d,q,r){const [bl,bh,cl,ch]=window(H,d,q,r);const result=new Set();let checks=0;const side=q>=r;for(const [b,c] of pairs(x,d,q,r)){if(side){for(let B=bl+mod(b-bl,x);B<=bh;B+=x){checks++;const z=B**q+d,C=root(z,r);if(C>=cl&&C<=ch&&C**r===z&&C%x===c&&gcd((B**q-d)/x,d)===1n)result.add(String((B**q-d)/x))}}else{for(let C=cl+mod(c-cl,x);C<=ch;C+=x){checks++;const z=C**r-d,B=root(z,q);if(B>=bl&&B<=bh&&B**q===z&&B%x===b&&gcd((B**q-d)/x,d)===1n)result.add(String((B**q-d)/x))}}}return {result,checks}}
 function direct(x,H,d,q,r){const out=new Set();for(let m=1n;m*x+2n*d<H;m++){if(gcd(m,d)!==1n)continue;const b=m*x+d,c=b+d;if(root(b,q)**q===b&&root(c,r)**r===c)out.add(String(m))}return out}
 const sig=[[2n,3n],[3n,4n],[3n,5n],[4n,5n],[5n,7n],[3n,7n]];
 let local=0,soluble=0,pairCount=0,unique=0,global=0,positive=0,balanced=0,oneCandidate=0,perfectD=0,synthetic=0,actualChecks=0;
 for(let x=3n;x<=81n;x+=2n)for(let d=1n;d<x;d++){if(gcd(x,d)!==1n)continue;for(const [q,r] of sig){const a=pairs(x,d,q,r),keys=new Set(a.map(z=>z.join(","))),bs=[],cs=[];for(let v=1n;v<x;v++){if(pow(v,q,x)===d)bs.push(v);if(pow(v,r,x)===2n*d%x)cs.push(v)}assert(keys.size===a.length&&a.length===bs.length*cs.length&&BigInt(a.length)===count(x,d,q,r),"pair count");for(const b of bs)for(const c of cs)assert(keys.has([b,c].join(",")),"missing pair");local++;if(a.length)soluble++;pairCount+=a.length;if(a.length===1)unique++}}
 function check(x,H,d,q,r,isSynthetic){const a=reconstructed(x,H,d,q,r),b=direct(x,H,d,q,r);assert(a.result.size===b.size&&[...b].every(v=>a.result.has(v)),"global mismatch");global++;actualChecks+=a.checks;if(a.result.size)positive++;if(isSynthetic)synthetic++;if(H<=x**(q>r?q:r)){balanced++;const c=count(x,d,q,r);assert(BigInt(a.checks)<=c,"balanced cap");if(c===1n){oneCandidate++;assert(a.checks<=1,"unique cap")}}}
 for(let x=3n;x<=25n;x+=2n)for(let d=3n;d<=91n;d+=2n){if(gcd(x,d)!==1n)continue;for(const [q,r] of sig){check(x,2n*x+3n*d,d,q,r,false);if(q>=3n&&r>=3n&&(root(d,3n)**3n===d||root(d,4n)**4n===d)){perfectD++;}}}
 // Explicit positive synthetic controls, d not a perfect power in general.
 for(const [x,d,q,r,m] of [[7n,1n,3n,2n,1n],[149n,1899n,3n,4n,2n],[5n,17n,3n,2n,19n]]){if(d===1n)continue;const H=2n*x+3n*d;if(root(m*x+d,q)**q===m*x+d&&root(m*x+2n*d,r)**r===m*x+2n*d){assert(reconstructed(x,H,d,q,r).result.has(String(m)),"positive control");check(x,H,d,q,r,true)}}
 assert(synthetic>=1,"missing positive control");
 return {status:"PASS",local,soluble,pairCount,unique,global,positive,balanced,oneCandidate,perfectD,synthetic,actualChecks}
}
console.log(JSON.stringify(verify(),null,2));
