export function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

export function Q(n,d=1n){if(typeof n!=="bigint"||typeof d!=="bigint"||!d)throw Error("bad rational");if(d<0n){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]}

export function add(a,b){return Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}

export function neg(a){return [-a[0],a[1]]}

export function sub(a,b){return add(a,neg(b))}

export function mul(a,b){return Q(a[0]*b[0],a[1]*b[1])}

export function div(a,b){return Q(a[0]*b[1],a[1]*b[0])}

export function cmp(a,b){const x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0}

export function pow(a,n){return Q(a[0]**BigInt(n),a[1]**BigInt(n))}

export function max(a,b){return cmp(a,b)>=0?a:b}

export function min(a,b){return cmp(a,b)<=0?a:b}

export function abs(a){return a[0]<0n?neg(a):a}

export function fact(n){let v=1n;for(let i=2;i<=n;i++)v*=BigInt(i);return v}

export function choose(n,k){return fact(n)/(fact(k)*fact(n-k))}

export function J(a,h=0){if(!Number.isInteger(a)||!Number.isInteger(h)||a<0||h<0||a>1024||h>64)throw Error("moment budget");if(a%2)return Q(0n);let z=Q(1n);for(let i=0;i<h;i++)z=mul(z,Q(BigInt(2*i+3),BigInt(2*i+4)));for(let i=0;i<a/2;i++)z=mul(z,Q(BigInt(2*i+1),BigInt(2*i+2*h+4)));return z}

export function intAdd(a,b){return [add(a[0],b[0]),add(a[1],b[1])]}

export function intScale(a,c){return c[0]>=0n?[mul(a[0],c),mul(a[1],c)]:[mul(a[1],c),mul(a[0],c)]}

export function positiveMul(a,b){if(a[0][0]<0n||b[0][0]<0n)throw Error("negative interval");return [mul(a[0],b[0]),mul(a[1],b[1])]}

export function expTail(beta,K){const rho=div(beta,Q(BigInt(K+2)));if(cmp(rho,Q(1n))>=0)throw Error("increase Taylor order");return div(div(pow(beta,K+1),Q(fact(K+1))),sub(Q(1n),rho))}

export function expUpper(beta,K){let s=Q(1n),t=Q(1n);for(let k=1;k<=K;k++){t=div(mul(t,beta),Q(BigInt(k)));s=add(s,t)}return add(s,expTail(beta,K))}

export function tiltedMoment(a,h,beta,K){let s=Q(0n),t=Q(1n);for(let k=0;k<=K;k++){if(k)t=div(mul(t,beta),Q(BigInt(k)));s=add(s,mul(t,J(a+k,h)))}return [s,add(s,expTail(beta,K))]}

export function moment(i,j,k,moment1){if(![i,j,k].every(x=>Number.isSafeInteger(x)&&x>=0&&x<=64))throw Error("moment exponents");let s=[Q(0n),Q(0n)];for(let l=0;l<=k;l+=2){const a=moment1(i+k-l,l/2),b=moment1(j+k-l,l/2);s=intAdd(s,intScale(positiveMul(a,b),Q(choose(k,l),BigInt(l+1))))}return s}

export function basis(){return [[{i:0,j:0,k:0,c:Q(1n)}],[{i:1,j:0,k:0,c:Q(1n)}],[{i:0,j:1,k:0,c:Q(1n)}],[{i:0,j:0,k:1,c:Q(1n)}],[{i:1,j:1,k:0,c:Q(1n)},{i:0,j:0,k:1,c:Q(-1n,4n)}]]}

export function product(a,b){return a.flatMap(x=>b.map(y=>({i:x.i+y.i,j:x.j+y.j,k:x.k+y.k,c:mul(x.c,y.c)})))}

export function intervalMatrix(observable,beta=null,K=32){const cache=new Map(),mc=new Map(),M=(a,h)=>{const key=a+","+h;if(!cache.has(key)){const x=beta===null?[J(a,h),J(a,h)]:tiltedMoment(a,h,beta,K);cache.set(key,x)}return cache.get(key)},integral=(i,j,k)=>{const key=[i,j,k].join(",");if(!mc.has(key))mc.set(key,moment(i,j,k,M));return mc.get(key)};const f=basis();return f.map(a=>f.map(b=>product(product(a,b),observable).reduce((s,t)=>intAdd(s,intScale(integral(t.i,t.j,t.k),t.c)),[Q(0n),Q(0n)])))}

export function rawMatrix(which){const f=basis();if(!["identity","A","B","C","V","AB"].includes(which))throw Error("unknown observable");const o=which==="identity"?f[0]:which==="A"?f[1]:which==="B"?f[2]:which==="C"?f[3]:which==="AB"?product(f[1],f[2]):[...f[1],...f[2]];return intervalMatrix(o).map(row=>row.map(x=>x[0]))}

export function besselSeries(x,n,K){let t=div(pow(x,n),Q(fact(n+1))),s=t;const x2=mul(x,x);for(let k=1;k<=K;k++){t=div(mul(t,x2),Q(BigInt(k*(k+n+1))));s=add(s,t)}const first=div(mul(t,x2),Q(BigInt((K+1)*(K+n+2)))),rho=div(x2,Q(BigInt((K+2)*(K+n+3))));if(cmp(rho,Q(1n))>=0)throw Error("increase Bessel order");return [s,add(s,div(first,sub(Q(1n),rho)))]}

export function ratios(beta,K){const x=div(beta,Q(2n)),z=besselSeries(x,0,K);return [1,2].map(n=>{const s=besselSeries(x,n,K);return [div(s[0],z[1]),min(Q(1n),div(s[1],z[0]))]})}

export function isqrt(n){if(n<0n)throw Error("negative sqrt");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){const y=(x+n/x)/2n;if(y>=x)return x;x=y}}

export function sqrtUpper(a,bits=48){if(a[0]<0n)throw Error("negative sqrt");const D=1n<<BigInt(bits),v=a[0]*D*D/a[1],k=isqrt(v);return Q(k*k*a[1]===a[0]*D*D?k:k+1n,D)}

export function spectralCertificate(p,q,K=32,bits=48){const beta=Q(p,q);if(p<=0n||q<=0n||!Number.isSafeInteger(K)||K<0||K>128||!Number.isSafeInteger(bits)||bits<8||bits>128)throw Error("invalid certificate input");const [r1,r2]=ratios(beta,K),u=r1[1],v=r2[1],norm=[Q(1n),Q(1n,4n),Q(1n,4n),Q(1n,4n),Q(3n,64n)],kin=[Q(1n),pow(u,4),pow(u,4),pow(u,6),mul(pow(u,6),v)],tail=max(pow(v,4),mul(pow(u,3),pow(v,3))),M=intervalMatrix(basis()[0],beta,K),E=expUpper(mul(Q(2n),beta),K),entry=(i,j)=>mul(max(abs(M[i][j][0]),abs(M[i][j][1])),sqrtUpper(div(mul(kin[i],kin[j]),mul(norm[i],norm[j])),bits));let block=Q(0n);for(let i=1;i<5;i++){let row=Q(0n);for(let j=1;j<5;j++)row=add(row,entry(i,j));block=max(block,row)}const outside=mul(E,tail),cross=mul(E,sqrtUpper(mul(kin[1],tail),bits)),upper=add(max(block,outside),cross),ground=M[0][0][0],ratio=div(upper,ground),certified=cmp(ratio,Q(1n))<0;return {graph:"open two-plaquette theta graph; path lengths 1,3,3",beta,K,bits,gramNorms:norm,kineticRatioIntervals:[r1,r2],retainedKineticUpper:kin,omittedKineticUpper:tail,interactionMatrixIntervals:M,groundLower:ground,excitedCompressionUpper:block,omittedBlockUpper:outside,crossBlockUpper:cross,excitedUpper:upper,ratioUpper:ratio,certified,dimensionlessGapLower:certified?sub(Q(1n),ratio):Q(0n),continuumCertified:false}}

export function serialize(x){return JSON.stringify(x,(_,v)=>typeof v==="bigint"?String(v):v)}

export function verify(p,q,c){try{return serialize(c)===serialize(spectralCertificate(p,q,c.K,c.bits))}catch{return false}}
