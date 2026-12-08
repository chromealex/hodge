function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-x[1]*y[0];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function abs(x){return Q(x[0]<0n?-x[0]:x[0],x[1])}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function ceil(x){return (x[0]+x[1]-1n)/x[1]}

function budget(beta,totalAttenuation,aE){beta=nn(beta);totalAttenuation=nn(totalAttenuation);aE=nn(aE);const B=mul(beta,totalAttenuation),exponent=ceil(mul(Q(4n),B)),expUpper=exponent<=4096n?Q(2n**exponent):null,C=expUpper?div(add(Q(1n),expUpper),Q(2n)):null,L=C?sub(C,Q(1n)):null,loss=L?min(Q(1n),mul(L,min(Q(1n),aE))):Q(1n);return {beta,totalAttenuation,aE,residualCouplingBudget:B,exponentialUpperDyadicExponent:exponent,relativeDeficitUpper:C,relativeObservationLossUpper:L,bandObservationLossUpper:loss,actualLocalComparisonCertified:true,volumeUniformCollectiveGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function finiteOddsAudit(k,prior){k=nn(k);if(cmp(k,Q(1n))<0||!Array.isArray(prior)||prior.length!==3)throw Error("k>=1 and three weights");prior=prior.map(nn);if(prior.some(x=>!x[0]))throw Error("positive weights");const K=[[k,Q(1n),div(Q(1n),k)],[Q(1n),k,Q(1n)],[div(Q(1n),k),Q(1n),k]],sum=xs=>xs.reduce(add,Q(0n)),rows=K.map(row=>{const w=row.map((v,i)=>mul(v,prior[i])),z=sum(w);return w.map(x=>div(x,z))}),theta=div(sub(mul(k,k),Q(1n)),add(mul(k,k),Q(1n)));let checked=0;for(const x of rows)for(const y of rows){const tv=div(sum(x.map((v,j)=>abs(sub(v,y[j])))),Q(2n));if(cmp(tv,theta)>0)throw Error("odds diameter");checked++}return {theta,checked,verified:checked===9}}

function binarySharp(k){k=nn(k);if(cmp(k,Q(1n))<0)throw Error("k>=1");const k2=mul(k,k),r=div(sub(k2,Q(1n)),add(k2,Q(1n))),q=sub(Q(1n),r),C=div(add(k2,Q(1n)),Q(2n));return {r,q,conditionalVariance:Q(1n),relativeDeficitFactor:C,verified:cmp(mul(C,q),Q(1n))===0}}

function gaussianSplitAudit(a,b){a=nn(a);b=nn(b);if(cmp(add(mul(a,a),mul(b,b)),Q(1n))!==0)throw Error("orthogonal coefficients");const covariance=add(mul(a,b),mul(b,Q(-a[0],a[1]))),visible=mul(a,a),hidden=mul(b,b);return {visible,hidden,covariance,verified:!covariance[0]&&cmp(add(visible,hidden),Q(1n))===0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;T("no attenuation exact",()=>eq(budget(Q(100n),Q(0n),Q(1n,10n)).relativeDeficitUpper,Q(1n)));T("zero coupling exact",()=>eq(budget(Q(0n),Q(100n),Q(1n)).relativeDeficitUpper,Q(1n)));T("distributed attenuation budget",()=>eq(budget(Q(100n),Q(1n,100n),Q(1n,1000n)).relativeDeficitUpper,Q(17n,2n)));T("same budget no geometry",()=>eq(budget(Q(100n),Q(1n,100n),Q(0n)).relativeDeficitUpper,budget(Q(1n),Q(1n),Q(0n)).relativeDeficitUpper));T("finite band loss",()=>eq(budget(Q(1n),Q(1n),Q(1n,1000n)).bandObservationLossUpper,Q(3n,400n)));for(const k of [Q(1n),Q(3n,2n),Q(5n),Q(100n)]){T("odds "+k[0],()=>finiteOddsAudit(k,[Q(1n,3n),Q(5n,2n),Q(7n)]).verified);T("binary sharp "+k[0],()=>binarySharp(k).verified)}T("exact orthogonal noise split",()=>gaussianSplitAudit(Q(3n,5n),Q(4n,5n)).verified);T("symbolic large bound",()=>budget(Q(1000000n),Q(1n),Q(0n)).relativeDeficitUpper===null);T("scope flags",()=>{const v=budget(Q(1n),Q(1n),Q(0n));return v.actualLocalComparisonCertified&&!v.volumeUniformCollectiveGapCertified&&!v.physicalGapCertified&&!v.continuumCertified});T("invalid",()=>[()=>budget(Q(-1n),Q(1n),Q(0n)),()=>budget(Q(1n),Q(-1n),Q(0n)),()=>binarySharp(Q(1n,2n)),()=>gaussianSplitAudit(Q(1n),Q(1n))].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualVolumeUniformWeakCouplingGapCertified:false}}

export {budget,finiteOddsAudit,binarySharp,gaussianSplitAudit,audit};
