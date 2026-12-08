function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function block(b){if(typeof b!=="bigint"||b<8n||b%2n)throw Error("even b>=8");return b}

function witness(b,kappa=Q(1n,8n)){b=block(b);kappa=nn(kappa);if(!kappa[0]||cmp(kappa,Q(1n,4n))>0)throw Error("0<kappa<=1/4");const lo=sub(div(kappa,Q(2n)),div(mul(kappa,kappa),Q(4n)));return {b,R:b/2n,kappa,meanLower:lo,meanUpper:kappa,chordUpper:Q(16n,b*b),plaquetteDefectUpper:Q(128n,b**4n),coarseLinksIdentity:true,fallbackUsed:false,scope:"deterministic nonlinear SU(2) witness, not a typical Wilson field",actualPosteriorBoundCertified:false,physicalGapCertified:false}}

function smoothBudget(b){b=block(b);const h=Q(1n,64n*b*b),meanUpper=add(Q(1n,8n),mul(Q(7n*b),h)),chord=add(Q(16n,b*b),mul(Q(4n),h)),defect=div(mul(chord,chord),Q(2n)),mix=Q(1n,b**4n);return {b,h,meanUpper,chord,defect,smoothedPositiveLawDefectUpper:Q(147n,b**4n),probabilitySmallMeanLower:sub(Q(1n),mix),verified:cmp(meanUpper,Q(1n,4n))<0&&cmp(add(defect,mul(Q(2n),mix)),Q(147n,b**4n))<0,scope:"constructed smooth positive law, not Wilson probability"}}

function wilsonLocalEvent(b,beta){b=block(b);beta=nn(beta);const h=Q(1n,64n*b),n=6n*b**3n,p=6n*n,cap=div(mul(mul(h,h),h),Q(8n));return {b,beta,h,supportLinksUpper:n,affectedPlaquettesUpper:p,capHaarLower:cap,exponentialCost:mul(Q(2n*p),beta),capPower:n,meanUpper:add(Q(1n,8n),mul(Q(7n*b),h)),symbolicLower:"exp(-exponentialCost) * capHaarLower^capPower",scope:"actual finite Wilson conditional lower for small mean; no assertion of typicality or gap"}}

function rootsAudit(b){b=block(b);if(b>8192n)throw Error("diagnostic b<=8192");const n=Number(b),R=n/2,mult=Array(R).fill(0);let maxStep=0,previous=0;for(let y=0;y<n;y++){const d=Math.min(y,n-y);mult[d%R]++;if(y)maxStep=Math.max(maxStep,Math.abs(d-previous));previous=d}maxStep=Math.max(maxStep,previous);return {b,rootMultiplicity:mult.every(x=>x===2),maxStep,nonconstant:R>=4,verified:mult.every(x=>x===2)&&maxStep===1}}

function firstMomentObstruction(b,p,C=Q(1n)){b=block(b);if(typeof p!=="bigint"||p<0n||p>4n)throw Error("integer exponent 0..4");C=nn(C);return {b,p,C,constructedEventProbability:Q(1n),hypotheticalUpper:mul(C,Q(256n*b**p,b**4n)),contradictsHypothetical:cmp(mul(C,Q(256n*b**p,b**4n)),Q(1n))<0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;for(const b of [8n,10n,16n,64n,1024n]){T("root geometry "+b,()=>rootsAudit(b).verified);T("positive mean "+b,()=>{const v=witness(b);return cmp(v.meanLower,Q(0n))>0&&cmp(v.meanUpper,Q(1n,4n))<=0});T("smooth law "+b,()=>smoothBudget(b).verified);T("actual event "+b,()=>cmp(wilsonLocalEvent(b,Q(8n)).meanUpper,Q(1n,4n))<0)}T("pi majorant",()=>5n*22n<16n*7n);T("quartic scaling",()=>eq(witness(16n).plaquetteDefectUpper,mul(Q(16n),witness(32n).plaquetteDefectUpper)));T("cubic counterexample",()=>firstMomentObstruction(1024n,3n).contradictsHypothetical);T("quartic not contradicted",()=>!firstMomentObstruction(1024n,4n).contradictsHypothetical);T("support",()=>wilsonLocalEvent(8n,Q(1n)).affectedPlaquettesUpper===36n*8n**3n);T("scope flags",()=>!witness(8n).actualPosteriorBoundCertified&&!witness(8n).physicalGapCertified);T("invalid",()=>[()=>witness(7n),()=>witness(8n,Q(0n)),()=>witness(8n,Q(1n,2n)),()=>wilsonLocalEvent(8n,Q(-1n)),()=>firstMomentObstruction(8n,5n)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {witness,smoothBudget,wilsonLocalEvent,rootsAudit,firstMomentObstruction,audit};
