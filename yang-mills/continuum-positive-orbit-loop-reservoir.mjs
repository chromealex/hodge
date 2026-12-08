function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function floor(x){return x[0]>=0n?x[0]/x[1]:(x[0]-x[1]+1n)/x[1]}

function dyadic(x){const k=floor(x),e=k>0n?k:0n,u=e>4096n?4096n:e;return {exponent:e,materializedExponent:u,upper:Q(1n,2n**u)}}

function budget(beta,ell,m,eta){beta=nn(beta);eta=nn(eta);if(cmp(beta,Q(1n))<0||typeof ell!=="bigint"||ell<3n||ell>4096n||typeof m!=="bigint"||m<1n||cmp(eta,Q(1n))>0)throw Error("beta>=1, cycle length 3..4096, m>=1, eta in [0,1]");const singleRatio=mul(Q(4n),pow(div(beta,add(Q(4n),mul(Q(12n),beta))),ell)),singlePresence=div(singleRatio,mul(Q(2n),add(Q(1n),singleRatio))),multiRatio=mul(Q(4n),pow(div(beta,add(Q(4n),mul(Q(48n),beta))),ell)),multiPresence=div(multiRatio,add(Q(1n),multiRatio)),occupation=dyadic(mul(Q(2n*ell*m),beta)),suppression=dyadic(mul(Q(m,2n),mul(multiPresence,eta)));return {beta,ell,m,eta,singlePresenceLower:singlePresence,singleUniformBetaLower:Q(2n,16n**ell+4n),goodResidualPresenceLower:multiPresence,goodResidualUniformBetaLower:Q(4n,52n**ell+4n),occupationTail:occupation,conditionalSuppression:suppression,normalizedKernelUpper:min(Q(1n),add(occupation.upper,suppression.upper)),singleNormalizedDiagonalUpper:sub(Q(1n),mul(singlePresence,eta)),exactPositiveOrbitChannelCertified:true,actualInteractingGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function fact(n){let a=1n;for(let i=2n;i<=n;i++)a*=i;return a}

function choose(n,k){return fact(n)/(fact(k)*fact(n-k))}

function insertionAudit(){let checked=0;for(let ell=3n;ell<=7n;ell++)for(let n=0n;n<=5n;n++)for(let k=0n;k<=5n;k++){let ratio=Q(1n);for(let i=0n;i<ell;i++)ratio=mul(ratio,Q(choose(n+k,k)*fact(n),fact(n+k)));ratio=mul(ratio,Q(fact(k)**(ell-1n)));if(cmp(ratio,Q(1n,fact(k)))!==0)throw Error("multiplicity");checked++}return {checked,verified:checked===180}}

function countWeights(beta,degrees,K){let w=Q(1n),out=[w];for(let k=0n;k<K;k++){const den=degrees.reduce((a,d)=>a*(4n+d+2n*k),1n),r=div(mul(Q(4n),pow(beta,BigInt(degrees.length))),Q(4n*(k+1n)*den)); // loop weight 4^k: correct ratio uses one factor 4, not 4^k
w=mul(w,mul(r,Q(4n)));out.push(w)}return out}

function factorAudit(){const beta=Q(3n),a=countWeights(beta,[0n,2n,4n,6n],6n),b=countWeights(beta,[2n,2n,0n,4n],5n),sum=x=>x.reduce(add,Q(0n));let z=Q(0n),both=Q(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++){const w=mul(a[i],b[j]);z=add(z,w);if(i&&j)both=add(both,w)}const marginalA=div(sum(a.slice(1)),sum(a)),marginalB=div(sum(b.slice(1)),sum(b));return {verified:cmp(z,mul(sum(a),sum(b)))===0&&cmp(div(both,z),mul(marginalA,marginalB))===0&&cmp(marginalA,div(a[1],add(Q(1n),a[1])))>=0}}

function geometry(L){if(!Number.isSafeInteger(L)||L<4||L>16||L%2)throw Error("even L=4..16");const idx=(x,y,z)=>(z*L+y)*L+x,used=new Set();let m=0;for(let z=0;z<L;z++)for(let y=0;y<L;y+=2)for(let x=0;x<L;x+=2){const p=[idx(x,y,z),idx(x+1,y,z),idx(x+1,y+1,z),idx(x,y+1,z)];for(const v of p){if(used.has(v))throw Error("overlap");used.add(v)}m++}return {L,m,vertices:used.size,verified:used.size===L**3&&4*m===L**3}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("marked extension multiplicity",()=>insertionAudit().verified);T("conditional factorization",()=>factorAudit().verified);for(const L of [4,6,8,10])T("disjoint faces "+L,()=>geometry(L).verified);for(const b of [Q(1n),Q(2n),Q(100n),Q(1000000000n)])T("uniform probability lower "+b[0],()=>{const v=budget(b,4n,100n,Q(1n));return cmp(v.singlePresenceLower,v.singleUniformBetaLower)>=0&&cmp(v.goodResidualPresenceLower,v.goodResidualUniformBetaLower)>=0});const v=budget(Q(100n),4n,1000000000n,Q(1n,2n));T("collective suppression",()=>cmp(v.normalizedKernelUpper,Q(1n,2n))<0);T("diagonal local loss",()=>cmp(v.singleNormalizedDiagonalUpper,Q(1n))<0);T("zero defect",()=>cmp(budget(Q(100n),4n,1n,Q(0n)).normalizedKernelUpper,Q(1n))===0);T("scope flags",()=>v.exactPositiveOrbitChannelCertified&&!v.actualInteractingGapCertified&&!v.physicalGapCertified&&!v.continuumCertified);T("invalid",()=>[()=>budget(Q(0n),4n,1n,Q(1n)),()=>budget(Q(1n),2n,1n,Q(1n)),()=>budget(Q(1n),4n,0n,Q(1n)),()=>geometry(5)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualInteractingGapCertified:false}}

export {budget,insertionAudit,factorAudit,geometry,audit};
