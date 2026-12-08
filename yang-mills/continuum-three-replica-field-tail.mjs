function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||b===0n)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-x[1]*y[0];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function max(x,y){return cmp(x,y)>=0?x:y}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function floor(x){return x[0]>=0n?x[0]/x[1]:-((-x[0]+x[1]-1n)/x[1])}

function dyadic(rate,entropyBits=0n){const e=floor(rate)-entropyBits,n=e>0n?e:0n,used=n>4096n?4096n:n;return {exponent:n,materializedExponent:used,upper:Q(1n,2n**used)}}

function temporal(beta,threshold,m=1n,aE=Q(0n)){beta=nn(beta);threshold=nn(threshold);aE=nn(aE);if(!beta[0]||!threshold[0]||cmp(threshold,Q(2n))>0||typeof m!=="bigint"||m<1n)throw Error("beta>0, 0<threshold<=2, integer m>=1");const p=dyadic(mul(Q(m,8n),mul(beta,threshold)),2n*m);return {beta,threshold,m,aE,thirdReplicaConditionalProbabilityUpper:p,latentWeightedProbabilityUpper:p.upper,endpointBandProbabilityUpper:min(Q(1n),mul(Q(2n),add(p.upper,min(Q(1n),aE)))),scope:"actual stationary pair on prescribed temporal faces; not full covariance or collective gap",actualCollectiveGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function field(beta,delta,m=1n,aE=Q(0n)){beta=nn(beta);delta=nn(delta);aE=nn(aE);if(!beta[0]||!delta[0]||cmp(delta,Q(4n))>0||typeof m!=="bigint"||m<1n)throw Error("beta>0, 0<delta<=4, m>=1");const p=temporal(beta,div(delta,Q(4n)),m,aE).thirdReplicaConditionalProbabilityUpper,noise=dyadic(mul(Q(m,16n),mul(beta,mul(delta,delta)))),q=min(Q(1n),aE),mass=min(Q(1n),add(mul(Q(4n),add(p.upper,q)),noise.upper));return {beta,delta,m,aE,fieldNormThreshold:mul(mul(beta,Q(m)),sub(Q(4n),delta)),temporalTail:p,noiseTail:noise,endpointBandProbabilityUpper:mass,twoSidedLatentBandProbabilityUpper:mass,actualCollectiveGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function pair(beta,delta,aE,entropy){beta=nn(beta);delta=nn(delta);aE=nn(aE);entropy=nn(entropy);if(cmp(beta,Q(8n))<0||!delta[0]||cmp(delta,Q(3n))>0)throw Error("beta>=8, 0<delta<=3");const C=add(mul(Q(12n),entropy),Q(1n)),alpha=mul(Q(7n,64n),beta),p=temporal(beta,div(delta,Q(6n)),1n,aE).thirdReplicaConditionalProbabilityUpper,noise=dyadic(mul(beta,div(mul(delta,delta),Q(36n)))),spatial=dyadic(sub(sub(mul(alpha,div(delta,Q(3n))),mul(Q(3n),C)),aE)),bad=min(Q(1n),add(add(mul(Q(4n),add(p.upper,min(Q(1n),aE))),noise.upper),spatial.upper)),lambda=max(Q(3n),sub(mul(beta,sub(Q(6n),delta)),Q(3n))),rho=min(Q(1n),div(beta,lambda));return {beta,delta,aE,entropy,temporalTail:p,noiseTail:noise,spatialBandTail:spatial,oneFieldBadBandMassUpper:bad,twoFieldsBadBandMassUpper:min(Q(1n),mul(Q(2n),bad)),goodExteriorPairCorrelationUpper:rho,goodExteriorPairGapLower:sub(Q(1n),rho),ordinaryDegree12RowUpper:mul(Q(12n),rho),entropyInputVerified:false,actualCollectiveGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function replicaAudit(){// finite iid copies conditional on a binary latent label; exact difference symmetry and weighted conditional independence
const a=[Q(1n,3n),Q(2n,3n)],vals=[-1n,1n],weights=[Q(3n),Q(7n)];let direct=Q(0n),factor=Q(0n),norm=Q(0n);for(let i=0;i<2;i++){norm=add(norm,mul(a[i],weights[i]));for(let j=0;j<2;j++)for(let k=0;k<2;k++){const w=mul(mul(a[i],a[j]),a[k]),D=(vals[j]-vals[k])**2n,Ga=-(vals[j]+vals[i]),Gb=-(vals[k]+vals[i]);if((Ga-Gb)**2n!==D)throw Error("replica difference");direct=add(direct,mul(w,mul(weights[i],Q(D))));factor=add(factor,mul(w,Q(D)))}}return {direct,factor,norm,verified:cmp(direct,mul(norm,factor))===0}}

function incidence(L){if(!Number.isSafeInteger(L)||L<4||L>12)throw Error("L=4..12");const V=L**3,M=3*V,idx=x=>((x[2]%L*L+x[1]%L)*L+x[0]%L),coord=i=>[i%L,Math.floor(i/L)%L,Math.floor(i/L**2)],edge=(x,m)=>3*idx(x)+m,shift=(x,m)=>x.map((v,j)=>v+(m===j?1:0)),counts=Array(M).fill(0),pairs=new Set();let unique=true;for(let i=0;i<V;i++)for(let m=0;m<3;m++)for(let n=m+1;n<3;n++){const x=coord(i),a=[edge(x,m),edge(shift(x,m),n),edge(shift(x,n),m),edge(x,n)].sort((u,v)=>u-v);for(let j=0;j<4;j++){counts[a[j]]++;for(let k=j+1;k<4;k++){const key=a[j]+":"+a[k];if(pairs.has(key))unique=false;pairs.add(key)}}}return {L,V,M,unique,verified:unique&&counts.every(x=>x===4)}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;T("conditional replica algebra",()=>replicaAudit().verified);for(const L of [4,5,6,8])T("unique spatial face "+L,()=>incidence(L).verified);const t=temporal(Q(1000n),Q(1n,2n),4n,Q(1n,100000000n));T("temporal exponent",()=>t.thirdReplicaConditionalProbabilityUpper.exponent===242n);T("specified set exponent",()=>temporal(Q(1000n),Q(1n,2n),8n).thirdReplicaConditionalProbabilityUpper.exponent===484n);T("uniform state weighted field budget",()=>{const v=field(Q(10000n),Q(1n),4n,Q(1n,1000000n));return v.temporalTail.exponent===1242n&&v.noiseTail.exponent===2500n&&cmp(v.endpointBandProbabilityUpper,Q(1n,100000n))<0});const p=pair(Q(100000n),Q(1n),Q(1n,1000000n),Q(6n));T("good pair correlation",()=>eq(p.goodExteriorPairCorrelationUpper,Q(100000n,499997n)));T("spatial event exponent",()=>p.spatialBandTail.exponent>3000n);T("ordinary row still fails",()=>cmp(p.ordinaryDegree12RowUpper,Q(1n))>0);T("low beta trivial field",()=>eq(field(Q(1n),Q(1n)).endpointBandProbabilityUpper,Q(1n)));T("large exponent capped",()=>temporal(Q(100000000n),Q(1n)).thirdReplicaConditionalProbabilityUpper.materializedExponent===4096n);T("scope flags",()=>!p.entropyInputVerified&&!p.actualCollectiveGapCertified&&!p.physicalGapCertified&&!p.continuumCertified);T("invalid",()=>[()=>temporal(Q(0n),Q(1n)),()=>temporal(Q(1n),Q(3n)),()=>field(Q(1n),Q(5n)),()=>pair(Q(7n),Q(1n),Q(0n),Q(6n)),()=>incidence(3)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualCollectiveGapCertified:false}}

export {temporal,field,pair,replicaAudit,incidence,audit};
