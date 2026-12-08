function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function ceil(x){if(x[0]<0n)throw Error("nonnegative");return (x[0]+x[1]-1n)/x[1]}

function floor(x){return x[0]>=0n?x[0]/x[1]:(x[0]-x[1]+1n)/x[1]}

function ceilLog2(n){if(typeof n!=="bigint"||n<1n)throw Error("positive");return n===1n?0n:BigInt((n-1n).toString(2).length)}

function logUpper(x){if(x[0]<=0n)throw Error("positive");let a=BigInt(x[0].toString(2).length)-BigInt(x[1].toString(2).length);let c=a>=0n?cmp(x,Q(2n**a)):cmp(x,Q(1n,2n**(-a)));return c<=0?a:a+1n}

function budget(b,L,beta,r,delay,T){beta=nn(beta);r=nn(r);delay=nn(delay);T=nn(T);if(typeof b!=="bigint"||b<32n||b%2n||!Array.isArray(L)||L.length!==3||L.some(x=>typeof x!=="bigint"||x<2n*b||x%b)||!r[0]||cmp(r,Q(1n,1000n*b*b))>0)throw Error("compatible even b>=32 and positive radius <=1/(1000 b²)");const V=L.reduce((x,y)=>x*y,1n),M=3n*V,D=3n*M,k=L[1]/b-1n,rate=Q(3n*k,32n*b*b),density=mul(Q(16n),mul(add(Q(1n),mul(Q(6n),beta)),add(Q(1n),mul(Q(6n),beta)))),g=div(Q(4n*M),r),gcap=mul(Q(8n),mul(mul(g,g),g)),box=mul(Q(4n),r);const pref=V*logUpper(gcap)+M*logUpper(density)+D*logUpper(box),growth=ceil(mul(Q(24n*M),delay)),loss=floor(mul(rate,T)),exponent=loss-pref-growth,materialized=exponent>4096n?4096n:exponent>0n?exponent:0n;return {b,L,beta,r,delay,T,V,M,D,k,conditionalResidenceDecayRate:rate,log2PrefactorUpper:pref,log2DelayDistortionUpper:growth,log2ResidenceDecayLower:loss,certifiedDyadicExponentIfRadiusVerified:exponent,conditionalDelayedResidenceUpperIfRadiusVerified:Q(1n,2n**materialized),chartRadiusVerified:false,finiteLatticeAsymptoticSaddleAvoidanceDerived:true,terminalProbabilityRateAtPhysicalScaleDerived:false,uniformContinuumEstimateCertified:false,physicalGapCertified:false,continuumCertified:false}}

function logAudit(){let n=0;for(let a=1n;a<=20n;a++)for(let b=1n;b<=20n;b++){const x=Q(a,b),k=logUpper(x),p=i=>i>=0n?Q(2n**i):Q(1n,2n**(-i));if(cmp(x,p(k))>0||cmp(x,p(k-1n))<=0)throw Error("log enclosure");n++}return n}

function linearToy(s,t,r){if(!Number.isSafeInteger(s)||!Number.isSafeInteger(t)||s<0||t<0||s+t>100||typeof r!=="bigint"||r<1n)throw Error("toy"); // X'=X, Y'=-Y, time units log 2, uniform on [-r,r]^2
const unstableWidth=Q(r,2n**BigInt(s+t)),stableWidth=Q(r),p=div(mul(unstableWidth,stableWidth),Q(r*r));const terminalExpansion=Q(2n**BigInt(s)),stablePreimageWidth=mul(Q(r),terminalExpansion);return {p,stablePreimageWidth,verified:cmp(p,Q(1n,2n**BigInt(s+t)))===0&&cmp(stablePreimageWidth,Q(r))>=0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("exact signed log ceilings",()=>logAudit()===400);T("stable direction backward enlargement",()=>linearToy(8,3,1n).verified&&cmp(linearToy(8,3,1n).stablePreimageWidth,Q(256n))===0);T("delay distortion",()=>{const v=budget(32n,[64n,96n,64n],Q(8n),Q(1n,10000000n),Q(1n,2n),Q(1024n));return v.log2DelayDistortionUpper===12n*v.M&&cmp(v.conditionalResidenceDecayRate,Q(3n,16384n))===0});T("long residence",()=>budget(32n,[64n,64n,64n],Q(8n),Q(1n,10000000n),Q(1n),Q(10n**20n)).certifiedDyadicExponentIfRadiusVerified>4096n);T("physical time delay can defeat estimate",()=>budget(32n,[64n,64n,64n],Q(8n),Q(1n,10000000n),Q(1024n),Q(1024n)).conditionalDelayedResidenceUpperIfRadiusVerified[1]===1n);T("scope flags",()=>{const v=budget(32n,[64n,64n,64n],Q(8n),Q(1n,10000000n),Q(0n),Q(0n));return v.finiteLatticeAsymptoticSaddleAvoidanceDerived&&!v.chartRadiusVerified&&!v.terminalProbabilityRateAtPhysicalScaleDerived&&!v.physicalGapCertified&&!v.continuumCertified});T("invalid",()=>[()=>budget(30n,[60n,60n,60n],Q(8n),Q(1n,10000000n),Q(0n),Q(0n)),()=>budget(32n,[64n,64n,65n],Q(8n),Q(1n,10000000n),Q(0n),Q(0n)),()=>budget(32n,[64n,64n,64n],Q(8n),Q(1n),Q(0n),Q(0n)),()=>logUpper(Q(0n))].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,physicalGapCertified:false,independentReviewCompleted:false}}

export {budget,logAudit,linearToy,audit};
