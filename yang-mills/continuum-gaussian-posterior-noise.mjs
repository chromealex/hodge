function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function max(x,y){return cmp(x,y)>=0?x:y}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function isqrt(n){if(typeof n!=="bigint"||n<0n)throw Error("nonnegative integer");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){const y=(x+n/x)/2n;if(y>=x)return x;x=y}}

function sqrtLower(x,bits=40n){x=nn(x);const s=1n<<bits;return Q(isqrt(x[0]*s*s/x[1]),s)}

function defectBudget(beta){beta=nn(beta);const root=sqrtLower(add(mul(beta,beta),Q(4n))),d=div(Q(4n),add(add(beta,Q(2n)),root));return {beta,rootLower:root,temporalDefectUpper:d,meanPosteriorCovariancePerCoordinateUpper:div(d,Q(4n)),actualStationaryDefectUpperCertified:true,actualCollectiveGapCertified:false}}

function bandBudget(beta,eta,m,aE){beta=nn(beta);eta=nn(eta);aE=nn(aE);if(!beta[0]||!eta[0]||cmp(eta,Q(1n))>0||typeof m!=="bigint"||m<1n)throw Error("beta>0, 0<eta<=1, m>=1");const x=mul(Q(m,8n),mul(beta,eta)),exponent=x[0]/x[1]-2n*m,used=exponent<=0n?0n:exponent>4096n?4096n:exponent,p=Q(1n,2n**used),q=min(Q(1n),aE),sum=add(p,q);return {beta,eta,m,aE,noiseTailDyadicExponent:exponent>0n?exponent:0n,materializedExponent:used,noiseTailUpper:p,latentBandMassUpper:min(Q(1n),mul(div(Q(32n),eta),sum)),endpointBandMassUpper:min(Q(1n),mul(div(Q(66n),eta),sum)),conditionalNoiseTailLowerOnBad:div(eta,Q(16n)),scope:"actual stationary pair, high trace of posterior covariance on a prescribed link set, not a weighted Poincare lower",actualCollectiveGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function finiteAudit(){// finite additive-noise model: independent binary endpoints variable S and noise G; observe X=S+G.
const rows=[];for(const s of [-1n,1n])for(const g of [-1n,1n])rows.push({s,g,x:s+g,w:Q(1n,4n),f:s});let v=Q(0n),def=Q(0n),noise=Q(0n);for(const x of [-2n,0n,2n]){const rr=rows.filter(r=>r.x===x),w=rr.reduce((a,r)=>add(a,r.w),Q(0n)),mean=div(rr.reduce((a,r)=>add(a,mul(r.w,Q(r.s))),Q(0n)),w),mg=div(rr.reduce((a,r)=>add(a,mul(r.w,Q(r.g))),Q(0n)),w);v=add(v,mul(w,mul(mean,mean)));noise=add(noise,mul(w,mul(mg,mg)));def=add(def,mul(w,sub(Q(1n),mul(mg,mg))))}return {posteriorMeanSquare:v,noiseConditionalMeanSquare:noise,noiseConditionalVarianceMean:def,verified:cmp(add(noise,def),Q(1n))===0&&cmp(v,Q(1n,2n))===0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;T("exact conditional noise decomposition",()=>finiteAudit().verified);T("integer square roots",()=>Array.from({length:1000},(_,i)=>BigInt(i)).every(x=>isqrt(x)**2n<=x&&(isqrt(x)+1n)**2n>x));T("beta zero",()=>eq(defectBudget(Q(0n)).temporalDefectUpper,Q(1n)));for(const b of [Q(1n,10n),Q(1n),Q(10n),Q(100000n)])T("outward CR bound "+b[0]+"/"+b[1],()=>{const v=defectBudget(b),d=v.temporalDefectUpper,x=div(mul(b,d),Q(2n)),poly=add(sub(mul(x,x),mul(add(b,Q(2n)),x)),b);return cmp(mul(v.rootLower,v.rootLower),add(mul(b,b),Q(4n)))<=0&&cmp(poly,Q(0n))<=0&&cmp(d,div(Q(2n),b))<=0});const v=bandBudget(Q(1000n),Q(1n,2n),8n,Q(1n,100000000n));T("Gaussian rate",()=>v.noiseTailDyadicExponent===484n);T("event threshold",()=>eq(v.conditionalNoiseTailLowerOnBad,Q(1n,32n)));T("band suppression",()=>cmp(v.endpointBandMassUpper,Q(1n,100000n))<0);T("trivial low beta",()=>eq(bandBudget(Q(1n),Q(1n),1n,Q(0n)).latentBandMassUpper,Q(1n)));T("large symbolic exponent",()=>bandBudget(Q(10000000n),Q(1n),100n,Q(0n)).materializedExponent===4096n);T("scope flags",()=>!v.actualCollectiveGapCertified&&!v.physicalGapCertified&&!v.continuumCertified);T("invalid",()=>[()=>defectBudget(Q(-1n)),()=>bandBudget(Q(0n),Q(1n),1n,Q(0n)),()=>bandBudget(Q(1n),Q(2n),1n,Q(0n)),()=>bandBudget(Q(1n),Q(1n),0n,Q(0n))].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualCollectiveGapCertified:false}}

export {defectBudget,bandBudget,finiteAudit,audit};
