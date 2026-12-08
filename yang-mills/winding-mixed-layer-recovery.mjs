function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function max(x,y){return cmp(x,y)>=0?x:y}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function constants(){const o=Q(1n),q=Q(1n,16n),p=Q(1n,4n),t=Q(1n,1000000n),hessianFactor=div(Q(64n,3n),sub(o,mul(Q(128n,3n),t))),row=div(Q(96n),sub(o,q)),sqrtRowSquared=mul(Q(24n),pow(div(Q(4n),sub(o,p)),2n)),moment=div(Q(192n),pow(sub(o,q),2n)),excess=add(Q(128n),mul(Q(312n),Q(1n,1000n)));return {hessianFactor,row,sqrtRowSquared,moment,excess,verified:cmp(hessianFactor,Q(24n))<0&&cmp(row,Q(104n))<0&&cmp(sqrtRowSquared,Q(32n**2n))<0&&cmp(moment,Q(224n))<0&&cmp(excess,Q(132n))<0&&12n*104n<1300n&&cmp(mul(Q(24n),t),o)<0}}

function budget(L,t,sqrtTUpper,s2=Q(1n),kappa=Q(1n)){if(typeof L!=="bigint"||L<16n)throw Error("L>=16");t=nn(t);sqrtTUpper=nn(sqrtTUpper);s2=nn(s2);kappa=nn(kappa);if(cmp(t,Q(1n,1000000n))>0||cmp(pow(sqrtTUpper,2n),t)<0||cmp(sqrtTUpper,Q(1n,1000n))>0||cmp(s2,Q(1n,L))<0||cmp(s2,Q(1n))>0||!kappa[0])throw Error("t<=1e-6, outward sqrt t<=1e-3, 1/L<=s2<=1, kappa>0");const t2=pow(t,2n),b=sub(Q(3n),mul(Q(1700n),t2)),loss=mul(Q(132n),sqrtTUpper),background=mul(Q(1300n*L),t),shift=mul(Q(1860n),t2),shiftLoss=div(mul(Q(2n),shift),s2),high=sub(mul(Q(6n),sub(Q(1n),mul(Q(12n),t))),b);return {L,t,sqrtTUpper,s2,kappa,b,dimensionlessPhysicalEnergyLower:mul(Q(L),b),physicalEnergyLower:div(mul(Q(L),b),mul(Q(2n),kappa)),unshiftedResidualMultiplier:Q(1n),conditionalHighDistanceLower:high,conditionalDefectMultiplier:Q(4n),excessLossUpper:loss,backgroundLossUpper:background,trialCenterShiftUpper:shift,extraExcessLossAtTrialCenter:shiftLoss,commutatorCoefficient:mul(Q(448n),t),scope:"actual finite-coupling window form with extensive additive error; no centered interacting complement gap",fixedCouplingPhysicalGapEstablished:false,weakCouplingMassGapEstablished:false}}

function pairAudit(M,delta,b,e1,e2){M=nn(M);delta=nn(delta);b=nn(b);e1=nn(e1);e2=nn(e2);if(!delta[0]||cmp(pow(delta,2n),M)!==0||cmp(b,Q(3n))>0)throw Error("M=delta^2>0, b<=3");const q1=add(e1,b),q2=add(e2,b),sum=add(e1,e2);const symmetric=add(add(mul(div(add(b,Q(1n)),Q(2n)),mul(delta,sum)),mul(b,M)),mul(mul(Q(3n,2n),M),add(q1,q2)));const envelope=add(mul(add(mul(Q(2n),delta),mul(Q(3n,2n),M)),sum),mul(Q(12n),M));return {symmetric,envelope,verified:cmp(symmetric,envelope)<=0}}

function convolutionAudit(L,r){if(!Number.isSafeInteger(L)||!Number.isSafeInteger(r)||L<5||r<1||r>=L||L>128)throw Error("small cyclic geometry");const w=Array.from({length:L},(_,j)=>j<r?BigInt(Math.min(j+1,r-j))**2n:0n),s2=w.reduce((s,x)=>s+x*x,0n),cs=Array.from({length:L},(_,d)=>Q(w.reduce((s,x,j)=>s+x*w[(j+d)%L],0n),s2));return {L,r,verified:cs.every((c,d)=>cmp(c,Q(0n))>=0&&cmp(c,Q(1n))<=0&&cmp(c,cs[(L-d)%L])===0)&&cmp(cs[0],Q(1n))===0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,t=Q(1n,1000000n),z=Q(0n),s=Q(1n,1000n),o=Q(1n),b=budget(64n,t,s,Q(1n,8n));T("row constants",()=>constants().verified);T("free baseline",()=>eq(budget(64n,z,z).b,Q(3n)));T("free errors vanish",()=>{const v=budget(64n,z,z);return eq(v.excessLossUpper,z)&&eq(v.backgroundLossUpper,z)&&eq(v.commutatorCoefficient,z)});T("free recovery",()=>eq(b.unshiftedResidualMultiplier,o));T("high distance",()=>cmp(b.conditionalHighDistanceLower,Q(2n))>0);T("background",()=>eq(b.backgroundLossUpper,Q(52n,625n)));T("excess",()=>eq(b.excessLossUpper,Q(33n,250n)));T("shift",()=>eq(b.extraExcessLossAtTrialCenter,Q(29760n,10n**12n)));T("commutator",()=>eq(b.commutatorCoefficient,Q(7n,15625n)));T("physical units",()=>eq(budget(64n,t,s,o,Q(2n)).physicalEnergyLower,div(b.dimensionlessPhysicalEnergyLower,Q(4n))));for(const d of [Q(1n,10n),Q(1n,1000n),Q(1n,100000n)])for(const e of [z,Q(7n,5n)])T("pair bound",()=>pairAudit(pow(d,2n),d,b.b,e,Q(3n)).verified);for(const [L,r] of [[5,1],[16,8],[64,63],[128,32]])T("convolution "+L+"/"+r,()=>convolutionAudit(L,r).verified);T("independence from window size",()=>eq(b.excessLossUpper,budget(64n,t,s,Q(1n,64n)).excessLossUpper)&&eq(b.backgroundLossUpper,budget(64n,t,s,o).backgroundLossUpper));T("scope flags",()=>!b.fixedCouplingPhysicalGapEstablished&&!b.weakCouplingMassGapEstablished);T("invalid",()=>[()=>budget(15n,t,s),()=>budget(64n,t,z),()=>budget(64n,t,s,Q(1n,65n)),()=>budget(64n,t,s,o,z),()=>convolutionAudit(16,16)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {constants,budget,pairAudit,convolutionAudit,audit};
