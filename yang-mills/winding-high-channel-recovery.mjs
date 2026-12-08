function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function sq(x){return mul(x,x)}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function constants(){const t=Q(1n,1000000n),o=Q(1n),q=Q(1n,16n),x=mul(Q(128n,3n),t),a=div(Q(64n,3n),sub(o,x)),farRow=div(Q(2064n),sub(o,q)),farRootSquared=sq(div(Q(2n),sub(o,Q(1n,4n))));const nearE=3686400n,nearB=11059200n,farB=27600n,lowB=8n*3400n**2n,extraE=add(mul(Q(352n),t),mul(Q(nearE+6900n),sq(t))),background=add(Q(nearB+farB),mul(Q(lowB),sq(t))),low=mul(Q(3400n),sq(t)),high=sub(mul(Q(6n),sub(o,mul(Q(12n),t))),sub(Q(3n),mul(Q(1700n),sq(t))));return {a,farRow,farRootSquared,nearE,nearB,farB,lowB,extraE,background,low,high,verified:cmp(a,Q(24n))<0&&cmp(x,mul(Q(43n),t))<=0&&cmp(x,q)<0&&cmp(farRow,Q(2300n))<0&&cmp(mul(farRootSquared,Q(1032n)),Q(88n**2n))<0&&cmp(add(Q(3n,4n),extraE),o)<0&&cmp(background,Q(12000000n))<0&&cmp(low,Q(1n,2n))<0&&cmp(high,Q(2n))>0&&12000000n+3400n<13000000n}}

function budget(L,t,s2=Q(1n),kappa=Q(1n)){if(typeof L!=="bigint"||L<16n)throw Error("L>=16");t=nn(t);s2=nn(s2);kappa=nn(kappa);if(cmp(t,Q(1n,1000000n))>0||cmp(s2,Q(1n,L))<0||cmp(s2,Q(1n))>0||!kappa[0])throw Error("t<=1e-6, 1/L<=s2<=1, kappa>0");const t2=sq(t),b=sub(Q(3n),mul(Q(1700n),t2)),loss=add(Q(3n,4n),add(mul(Q(352n),t),mul(Q(3693300n),t2))),bg=mul(Q(L),mul(t2,add(Q(11086800n),mul(Q(92480000n),t2)))),simpleBg=mul(Q(13000000n*L),t2);return {L,t,s2,kappa,b,localLowExcessUpper:mul(Q(3400n),t2),localHighExcessLower:sub(mul(Q(6n),sub(Q(1n),mul(Q(12n),t))),b),intermediateLocalSquareCoefficient:Q(3n,4n),intermediateExcessLossUpper:loss,intermediateBackgroundUpper:bg,localSquareCoefficient:Q(1n,4n),conditionalDefectCoefficient:Q(1n),backgroundLossUpper:simpleBg,trialCenterExtraExcessLoss:div(mul(Q(3720n),t2),s2),physicalSectorEnergyLower:div(mul(Q(L),b),mul(Q(2n),kappa)),scope:"actual finite-coupling squared-window lower, extensive quadratic additive error; no interacting centered gap",fixedCouplingPhysicalGapEstablished:false,weakCouplingMassGapEstablished:false}}

function pairBudget(M,tau,norm2,el,em,sl,sm){M=nn(M);tau=nn(tau);norm2=nn(norm2);el=nn(el);em=nn(em);sl=nn(sl);sm=nn(sm);const e=add(el,em),s=add(sl,sm),q=add(e,mul(Q(6n),norm2));const direct=add(add(mul(Q(1n,16n),s),mul(Q(3n,16n),e)),add(mul(mul(Q(1600n),sq(M)),q),mul(mul(Q(4n),sq(tau)),norm2)));const expanded=add(add(mul(Q(1n,16n),s),mul(add(Q(3n,16n),mul(Q(1600n),sq(M))),e)),mul(add(mul(Q(9600n),sq(M)),mul(Q(4n),sq(tau))),norm2));return {direct,expanded,verified:cmp(direct,expanded)===0}}

function distanceAudit(L){if(!Number.isSafeInteger(L)||L<5||L>128)throw Error("5<=L<=128");const d=(a,b)=>Math.min(Math.abs(a-b),L-Math.abs(a-b));let ok=true;for(let a=0;a<L;a++)for(let b=0;b<L;b++)for(let c=0;c<L;c++)if(d(a,c)>d(a,b)+d(b,c))ok=false;const row=Array.from({length:L},(_,j)=>d(0,j));return {L,verified:ok&&row.filter(x=>x===1).length===2&&Array.from({length:Math.floor(L/2)},(_,i)=>i+1).every(k=>row.filter(x=>x===k).length<=2)}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,z=Q(0n),o=Q(1n),t=Q(1n,1000000n),b=budget(64n,t,Q(1n,8n));T("row budgets",()=>constants().verified);T("free background",()=>eq(budget(64n,z).backgroundLossUpper,z));T("free b",()=>eq(budget(64n,z).b,Q(3n)));T("low threshold",()=>eq(b.localLowExcessUpper,Q(3400n,10n**12n)));T("high threshold",()=>cmp(b.localHighExcessLower,Q(2n))>0);T("local coefficient",()=>eq(b.localSquareCoefficient,Q(1n,4n))&&eq(b.conditionalDefectCoefficient,o));T("intermediate loss",()=>cmp(b.intermediateExcessLossUpper,o)<0);T("intermediate background",()=>cmp(b.intermediateBackgroundUpper,mul(Q(12000000n*64n),sq(t)))<0);T("background",()=>eq(b.backgroundLossUpper,Q(832n,1000000n)));T("window independence",()=>eq(b.backgroundLossUpper,budget(64n,t,Q(1n,64n)).backgroundLossUpper));T("physical units",()=>eq(budget(64n,t,Q(1n,8n),Q(2n)).physicalSectorEnergyLower,div(b.physicalSectorEnergyLower,Q(2n))));T("quadratic scaling",()=>eq(b.backgroundLossUpper,mul(Q(4n),budget(64n,Q(1n,2000000n)).backgroundLossUpper)));for(const m of [z,Q(1n,1000n),Q(3n,125000n)])T("pair accounting",()=>pairBudget(m,b.localLowExcessUpper,o,Q(2n),Q(1n,7n),Q(5n),Q(3n)).verified);for(const L of [5,16,63,64])T("distance "+L,()=>distanceAudit(L).verified);T("scope flags",()=>!b.fixedCouplingPhysicalGapEstablished&&!b.weakCouplingMassGapEstablished);T("invalid",()=>[()=>budget(15n,t),()=>budget(64n,Q(1n,1000n)),()=>budget(64n,t,Q(1n,65n)),()=>budget(64n,t,o,z),()=>distanceAudit(4)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {constants,budget,pairBudget,distanceAudit,audit};
