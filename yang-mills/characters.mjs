export function gcd(a,b){while(b)[a,b]=[b,a%b];return a}

export function Q(n,d=1n){if(typeof n!=="bigint"||typeof d!=="bigint"||n<0n||d<=0n)throw Error("nonnegative rational required");const g=gcd(n,d);return [n/g,d/g]}

export function add(a,b){return Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}

export function mul(a,b){return Q(a[0]*b[0],a[1]*b[1])}

export function div(a,b){return Q(a[0]*b[1],a[1]*b[0])}

export function sub(a,b){return Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1])}

export function cmp(a,b){const x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0}

export function pow(a,n){return Q(a[0]**BigInt(n),a[1]**BigInt(n))}

export function fact(n){let a=1n;for(let i=2;i<=n;i++)a*=BigInt(i);return a}

export function json(a){return {num:String(a[0]),den:String(a[1])}}

export function series(x,n,K){if(!Number.isInteger(n)||n<0||n>128||!Number.isInteger(K)||K<0||K>256)throw Error("n in [0,128], K in [0,256]");const x2=mul(x,x);let t=div(pow(x,n),Q(fact(n+1))),s=t;for(let k=1;k<=K;k++){t=div(mul(t,x2),Q(BigInt(k)*BigInt(k+n+1)));s=add(s,t)}const first=div(mul(t,x2),Q(BigInt(K+1)*BigInt(K+n+2))),rho=div(x2,Q(BigInt(K+2)*BigInt(K+n+3)));if(cmp(rho,Q(1n))>=0)throw Error("increase K: no geometric tail certificate");return {lo:s,hi:add(s,div(first,sub(Q(1n),rho)))}}

export function characterCertificate(p,q,n=1,K=32){const beta=Q(p,q);if(!p)throw Error("positive beta required");const x=div(beta,Q(2n)),a=series(x,n,K),b=series(x,0,K);const lo=n===0?Q(1n):div(a.lo,b.hi),hi0=n===0?Q(1n):div(a.hi,b.lo),hi=cmp(hi0,Q(1n))<0?hi0:Q(1n);return {n,K,ratioLower:json(lo),ratioUpper:json(hi),characterCoefficientLower:json(mul(Q(BigInt(n+1)),lo)),characterCoefficientUpper:json(mul(Q(BigInt(n+1)),hi)),continuumCertified:false}}

export function characterTail(p,q,N){const beta=Q(p,q);if(!p||!Number.isInteger(N)||N<0||N>128)throw Error("positive beta and N in [0,128] required");const x=div(beta,Q(2n)),n=N+1,t=div(mul(Q(BigInt(n+1)),pow(x,n)),Q(fact(n))),rho=mul(x,Q(BigInt(n+2),BigInt(n+1)**2n));if(cmp(rho,Q(1n))>=0)return {certified:false,reason:"increase representation cutoff"};return {certified:true,N,supNormTailUpper:json(div(t,sub(Q(1n),rho)))}}

export function girth(shape){if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<2))throw Error("three spatial extents >=2 required");return Math.min(4,...shape)}

export function kineticCertificate(p,q,shape,K=32){const c=characterCertificate(p,q,1,K),g=girth(shape),read=a=>Q(BigInt(a.num),BigInt(a.den)),lo=pow(read(c.ratioLower),g),hi=pow(read(c.ratioUpper),g);return {shape:[...shape],girth:g,K,exactFormula:"(I_2(beta)/I_1(beta))^girth",ratioLower:json(lo),ratioUpper:json(hi),dimensionlessGapLower:json(sub(Q(1n),hi)),positive:cmp(hi,Q(1n))<0,kineticOnly:true,continuumCertified:false}}

export function fullCertificate(p,q,shape,K=32){const c=kineticCertificate(p,q,shape,K),P=3n*shape.reduce((a,b)=>a*BigInt(b),1n),x=Q(2n*p*P,q),m=1n+(2n*x[0])/x[1];if(m>1024n)return {certified:false,reason:"volume comparison exponent exceeds arithmetic budget",kinetic:c};const E=pow(div(Q(1n),sub(Q(1n),div(x,Q(m)))),Number(m)),upper=mul(E,Q(BigInt(c.ratioUpper.num),BigInt(c.ratioUpper.den)));if(cmp(upper,Q(1n))>=0)return {certified:false,reason:"finite-volume comparison does not imply positive gap",kinetic:c};return {certified:true,volumeDependent:true,ratioUpper:json(upper),dimensionlessGapLower:json(sub(Q(1n),upper)),expUpper:json(E),kinetic:c,continuumCertified:false}}

export function verify(p,q,shape,c){try{return JSON.stringify(c)===JSON.stringify(kineticCertificate(p,q,shape,c.K))}catch{return false}}
