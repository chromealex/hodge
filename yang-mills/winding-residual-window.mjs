function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function nonneg(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function count(n,lo=1n){if(typeof n!=="bigint"||n<lo)throw Error("integer count");return n}

function insertion(t){t=nonneg(t);if(cmp(t,Q(1n,1000n))>0)throw Error("t<=1e-3");return {t,perLinkBudget:mul(pow(t,2n),add(Q(156n),mul(Q(1041482n),t))),coefficientAtReference:Q(1200n)}}

function constants(){const t=Q(1n,1000000n),r=Q(1n,1000n),b=mul(Q(2000n),t),rhoTail=div(mul(Q(13n*64n,3n),pow(Q(128n,3n),2n)),sub(Q(1n),mul(Q(128n,3n),t))),nearAt16=mul(Q(65536n*500000000n*16n**2n),pow(b,12n)),nearRatio=mul(Q(17n**2n,16n**2n),b),farAt16=Q(6400000000n*16n,2n**240n),farRatio=Q(17n,16n*2n**15n),eta=mul(Q(121856n),pow(mul(Q(4000n),t),8n));return {realInsertion:div(insertion(t).perLinkBudget,pow(t,2n)),analyticInsertion:div(insertion(r).perLinkBudget,pow(r,2n)),tailCoefficientTimesT:mul(mul(Q(2n),rhoTail),t),nearAt16,nearRatio,farAt16,farRatio,eta,verified:cmp(insertion(t).perLinkBudget,mul(Q(158n),pow(t,2n)))<=0&&cmp(insertion(r).perLinkBudget,mul(Q(1200n),pow(r,2n)))<=0&&cmp(mul(mul(Q(2n),rhoTail),t),Q(2n))<=0&&cmp(nearAt16,Q(1n))<0&&cmp(nearRatio,Q(1n))<0&&cmp(farAt16,Q(1n))<0&&cmp(farRatio,Q(1n))<0&&cmp(eta,Q(1n,2n))<0&&2n*3000000n<2500n**2n}}

function budget(L,t,kappa=Q(1n),windowMultiple=Q(6000n)){count(L,16n);t=nonneg(t);kappa=nonneg(kappa);windowMultiple=nonneg(windowMultiple);if(!kappa[0]||!windowMultiple[0]||cmp(t,Q(1n,1000000n))>0)throw Error("kappa>0, 0<=t<=1e-6, window multiplier>0");const o=Q(1n),z=Q(0n),scale=mul(Q(L),pow(t,2n)),center=sub(Q(3n*L),div(scale,Q(21n))),w=mul(windowMultiple,scale),res=mul(Q(2500n),scale),centered=mul(Q(3000n),scale),leak=t[0]?min(o,pow(div(Q(3000n),windowMultiple),2n)):z,physical=mul(Q(2n),kappa);return {L,t,kappa,windowMultiple,dimensionlessResidualNormUpper:res,dimensionlessOffTrialNormUpper:res,dimensionlessCenteredResidualUpper:centered,dimensionlessCenter:center,dimensionlessHalfWidth:w,dimensionlessWindowLower:sub(center,w),dimensionlessWindowUpper:add(center,w),physicalWindowLower:div(sub(center,w),physical),physicalWindowUpper:div(add(center,w),physical),outsideSpectralMassUpper:leak,insideSpectralMassLower:sub(o,leak),trialProjectionInjective:cmp(leak,o)<0,scope:"actual finite spatial continuous-time Hamiltonian, Stage127 normalized winding trial space; no isolation or complement lower",weakCouplingMassGapEstablished:false}}

function spectralAudit(){// Exact finite spectral model: trial vector has squared weights 3/4 at center and 1/4 at center+2.
const center=Q(10n),w=Q(1n),weights=[Q(3n,4n),Q(1n,4n)],values=[center,Q(12n)],second=weights.reduce((s,p,i)=>add(s,mul(p,pow(sub(values[i],center),2n))),Q(0n)),outside=weights[1],bound=min(Q(1n),div(second,pow(w,2n)));return {second,outside,bound,verified:cmp(outside,bound)<=0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,t=Q(1n,1000000n),o=Q(1n),z=Q(0n),b=budget(16n,t);T("constants",()=>constants().verified);T("real insertion",()=>cmp(constants().realInsertion,Q(158n))<=0);T("analytic insertion",()=>cmp(constants().analyticInsertion,Q(1200n))<=0);T("near envelope",()=>cmp(constants().nearAt16,o)<0&&cmp(constants().nearRatio,o)<0);T("far envelope",()=>cmp(constants().farAt16,o)<0&&cmp(constants().farRatio,o)<0);T("residual",()=>eq(b.dimensionlessResidualNormUpper,Q(1n,25000000n)));T("off trial",()=>eq(b.dimensionlessOffTrialNormUpper,b.dimensionlessResidualNormUpper));T("center",()=>eq(b.dimensionlessCenter,sub(Q(48n),Q(16n,21000000000000n))));T("default overlap",()=>eq(b.insideSpectralMassLower,Q(3n,4n))&&b.trialProjectionInjective);T("small window",()=>!budget(16n,t,o,Q(3000n)).trialProjectionInjective);T("larger window",()=>eq(budget(16n,t,o,Q(12000n)).outsideSpectralMassUpper,Q(1n,16n)));T("free",()=>{const x=budget(16n,z);return eq(x.dimensionlessResidualNormUpper,z)&&eq(x.insideSpectralMassLower,o)&&eq(x.dimensionlessCenter,Q(48n))});T("physical units",()=>eq(budget(16n,t,Q(2n)).physicalWindowUpper,div(b.dimensionlessWindowUpper,Q(4n))));T("length uniform density",()=>eq(div(budget(100000n,t).dimensionlessResidualNormUpper,Q(100000n)),div(b.dimensionlessResidualNormUpper,Q(16n))));T("spectral diagnostic",()=>spectralAudit().verified);T("scope flags",()=>!b.weakCouplingMassGapEstablished);T("invalid",()=>[()=>budget(15n,t),()=>budget(16n,Q(1n,1000n)),()=>budget(16n,t,z),()=>budget(16n,t,o,z),()=>insertion(Q(1n,100n))].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,insertion,constants,spectralAudit,audit};
