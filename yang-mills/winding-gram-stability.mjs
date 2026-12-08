function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nonneg(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function min(x,y){return cmp(x,y)<=0?x:y}

function powerBudget(x,n){if(typeof n!=="bigint"||n<0n||cmp(x,Q(0n))<0||cmp(x,Q(1n))>0)throw Error("unit base and integer exponent");return pow(x,n>4096n?4096n:n)}

function influence(t){t=nonneg(t);if(cmp(t,Q(1n,10000n))>0)throw Error("t<=1e-4");const a=mul(Q(64n,3n),t),x=mul(Q(128n,3n),t);return div(mul(Q(16n),a),pow(sub(Q(1n),mul(Q(2n),x)),2n))}

function budget(L,t,kappa=Q(1n)){if(typeof L!=="bigint"||L<16n)throw Error("L>=16");t=nonneg(t);kappa=nonneg(kappa);if(!kappa[0]||cmp(t,Q(1n,1000000n))>0)throw Error("kappa>0 and t<=1e-6");const o=Q(1n),base=mul(Q(2000n),t),x=mul(Q(4000n),t),gPower=L/2n;
 // For enormous L use the uniform monotone envelope instead of multiplying a capped power by L.
 const etaUniform=mul(Q(121856n),pow(x,8n)),eta=L>8192n?etaUniform:min(etaUniform,mul(Q(7168n*L),powerBudget(x,gPower))),qrowPerLink=mul(Q(29952n),powerBudget(base,L)),gapErrorPerLink=div(add(qrowPerLink,mul(Q(4n),eta)),sub(o,eta)),t2=pow(t,2n),t3=pow(t,3n),diag= sub(Q(3n),div(t2,Q(21n))),error=add(mul(Q(2000000000n),t3),gapErrorPerLink),simpleError=mul(Q(2001000000n),t3);
return {L,t,kappa,base,weightedInfluenceUpper:influence(t),gramRowUpper:eta,gramUniformEnvelope:etaUniform,gramLower:sub(o,eta),gramUpper:add(o,eta),gramConditionUpper:div(add(o,eta),sub(o,eta)),energyOffDiagonalRowPerLinkUpper:qrowPerLink,superpositionErrorPerLink:gapErrorPerLink,dimensionlessRitzPerLinkLower:sub(diag,error),dimensionlessRitzPerLinkUpper:add(diag,error),simpleCubicErrorPerLink:simpleError,physicalRitzPerLinkUpper:div(add(diag,error),mul(Q(2n),kappa)),certifiedSimpleRemainder:cmp(error,simpleError)<=0,strictImprovementSufficientT:Q(1n,42021000000n),scope:"actual Stage45 vacuum, all translated Stage127 trials, not complementary spectrum or true band identification",fullAnalyticRadiusEstablished:false,weakCouplingMassGapEstablished:false}}

function distanceAudit(a,b){if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||a<5||b<5||a*b>4096)throw Error("small transverse extents");const d=(x,n)=>Math.min(x,n-x),counts=Array(Math.floor(a/2)+Math.floor(b/2)+1).fill(0);for(let x=0;x<a;x++)for(let y=0;y<b;y++)counts[d(x,a)+d(y,b)]++;return {a,b,counts,nearCount:counts[1]+counts[2],verified:counts[0]===1&&counts[1]===4&&counts[2]===8&&counts.every((n,i)=>i===0||n<=4*i)}}

function signAudit(L){if(!Number.isSafeInteger(L)||L<1||L>12)throw Error("small sign audit");const one=Q(1n),zero=Q(0n),t=Q(1n,100n),u=Q(1n,7n),N=1<<L;let numerator=zero,den=zero;for(let mask=0;mask<N;mask++){let a=one,b=one,w=one;for(let i=0;i<L;i++){const s=Q(mask&(1<<i)?1n:-1n);a=mul(a,add(s,t));b=mul(b,add(one,mul(t,s)));w=mul(w,add(one,mul(u,s)))}numerator=add(numerator,mul(mul(a,b),w));den=add(den,w)}const expected=pow(add(mul(Q(2n),t),mul(u,add(one,pow(t,2n)))),BigInt(L));return {L,ratio:div(numerator,den),expected,verified:cmp(div(numerator,den),expected)===0}}

function constants(){const tmax=Q(1n,1000000n),etaPerT3=mul(Q(121856n*4000n**8n),pow(tmax,5n)),qPerT3=mul(Q(29952n*2000n**16n),pow(tmax,13n)),extra=mul(Q(2n),add(qPerT3,mul(Q(4n),etaPerT3))),eta=mul(Q(121856n),pow(mul(Q(4000n),tmax),8n));return {etaPerT3,qPerT3,extra,eta,verified:cmp(eta,Q(1n,2n))<0&&cmp(extra,Q(1000000n))<0&&cmp(influence(tmax),Q(1n,16n))<0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n),t=Q(1n,1000000n),b=budget(16n,t);T("free",()=>{const x=budget(16n,z);return eq(x.gramLower,o)&&eq(x.gramUpper,o)&&eq(x.dimensionlessRitzPerLinkUpper,Q(3n))});T("influence",()=>cmp(b.weightedInfluenceUpper,Q(1n,16n))<0);T("base",()=>eq(b.base,Q(1n,500n)));T("gram row",()=>cmp(b.gramRowUpper,Q(1n,1000000000000n))<0);T("condition",()=>cmp(b.gramConditionUpper,Q(1000001n,1000000n))<0);T("constants",()=>constants().verified);T("uniform remainder",()=>[16n,17n,18n,64n,8193n,100000n].every(L=>budget(L,t).certifiedSimpleRemainder));T("tiny improvement",()=>cmp(budget(16n,Q(1n,10n**15n)).dimensionlessRitzPerLinkUpper,Q(3n))<0);T("physical units",()=>eq(budget(16n,z,Q(2n)).physicalRitzPerLinkUpper,Q(3n,4n)));T("support row count",()=>[5,6,7,10].every(a=>[5,6,9].every(b=>distanceAudit(a,b).verified)));for(const L of [1,2,3,5,8])T("sign polynomial "+L,()=>signAudit(L).verified);T("large conservative",()=>eq(budget(100000n,t).gramRowUpper,b.gramUniformEnvelope));T("scope flags",()=>!b.fullAnalyticRadiusEstablished&&!b.weakCouplingMassGapEstablished);T("invalid",()=>[()=>budget(15n,z),()=>budget(16n,Q(1n,10000n)),()=>budget(16n,z,z),()=>distanceAudit(4,5),()=>signAudit(13)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,influence,distanceAudit,signAudit,constants,audit};
