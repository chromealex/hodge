import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {boundaryBudget} from "./local-endpoint-prediction.mjs";
import {enumerate} from "./stationary-slab-gap.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive required");return x}

export function unit(x){x=nn(x);if(cmp(x,Q(1n))>0)throw Error("unit interval");return x}

export function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("integer budget");return x}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function localForm(beta,b,s,m,K=24){
 const boundary=boundaryBudget(beta,b,s,m,K),k=boundary.marginExponent;
 if(b===0n)return {boundary,correlationRowUpper:Q(0n),relativeSingleSliceVarianceUpper:null,conditionalFixedEndpointNormCoefficient:Q(0n),conditionalFixedEndpointEnergyCoefficient:Q(0n),boundaryNormCoefficient:Q(0n),conditionalFreeEndpointNormCoefficient:Q(0n),actualConditionalWilsonUpper:true,fullYangMillsGapCertified:false};
 const dyadic=k<=4096n?1n<<k:null;
 const row=Q(dyadic===null||dyadic>m?m:dyadic);
 // At m=1 both neighbors are fixed. At m>=2 use one interior neighbor; endpoint sites also have the fixed neighbor.
 const varianceCoeff=m===1n?Q(2n):dyadic===null?null:Q(2n*dyadic);
 const energyCoeff=varianceCoeff===null?null:mul(row,varianceCoeff),boundaryCoeff=boundary.endpointPredictionLossPerTimeUpper;
 return {boundary,correlationRowUpper:row,relativeSingleSliceVarianceUpper:varianceCoeff,conditionalFixedEndpointNormCoefficient:row,conditionalFixedEndpointEnergyCoefficient:energyCoeff,boundaryNormCoefficient:boundaryCoeff,conditionalFreeEndpointNormCoefficient:min(Q(m),add(row,boundaryCoeff)),actualConditionalWilsonUpper:true,fullYangMillsGapCertified:false,scope:"UPPER bounds, per M, for a specified hidden component family; not a collective lower"};
}

export function band(beta,b,s,m,a,E,K=24){
 a=pos(a);E=nn(E);const c=localForm(beta,b,s,m,K),x=mul(a,E),hiddenNorm=mul(x,c.conditionalFixedEndpointNormCoefficient),hiddenEnergy=c.conditionalFixedEndpointEnergyCoefficient===null?null:mul(pow(x,2),c.conditionalFixedEndpointEnergyCoefficient),hidden=min(Q(1n),hiddenEnergy===null?hiddenNorm:min(hiddenNorm,hiddenEnergy)),boundary=min(Q(1n),mul(x,c.boundaryNormCoefficient)),free=min(Q(1n),min(mul(x,c.conditionalFreeEndpointNormCoefficient),add(hidden,boundary)));
 return {local:c,a,E,hiddenFixedEndpointRatioUpper:hidden,boundaryLossRatioUpper:boundary,hiddenFreeEndpointRatioUpper:free,hiddenEnergyBasedRatioUpper:hiddenEnergy,requiresNoGlobalGap:true,conditionalOnSpecifiedCenteredBand:true,fullYangMillsGapCertified:false,scope:"asymptotic M->infinity at fixed cutoff; relative to full additive susceptibility"};
}

export function collective(beta,b,s,m,a,E,g,K=24){
 g=unit(g);const c=band(beta,b,s,m,a,E,K);return {...c,suppliedFullSlabRatioLower:g,necessaryCollectiveRatioLower:max(Q(0n),sub(g,c.hiddenFixedEndpointRatioUpper)),conditionalOnActualFullSlabLower:true,scope:"necessary retained-posterior contribution IF a true slab lower is supplied; not a lower established by local integration"};
}

export function familyBound(coeffs,weights){
 if(!Array.isArray(coeffs)||!Array.isArray(weights)||coeffs.length!==weights.length||coeffs.length<1||coeffs.length>4096)throw Error("family budget");
 coeffs=coeffs.map(unit);weights=weights.map(nn);
 return {count:coeffs.length,totalWeight:sum(weights),weightedLocalRatioUpper:sum(coeffs.map((x,i)=>mul(x,weights[i]))),scope:"nonnegative weighted sum of local forms; bounded total weights required for uniform conclusion"};
}

export function verifyLocal(beta,b,s,m,c){try{return serialize(c)===serialize(localForm(beta,b,s,m,c.boundary.K))}catch{return false}}

export function bond(a,x,y){return x===y?a:div(Q(1n),a)}

export function chainData(a,m,sites,left,right){
 a=pos(a);if(cmp(a,Q(1n))<0||!Number.isSafeInteger(m)||m<1||m>10||sites.length!==m||![0,1].includes(left)||![0,1].includes(right))throw Error("binary chain diagnostic budget");
 const rows=[];let total=Q(0n);
 for(let z=0;z<1<<m;z++){let w=Q(1n),last=left;const v=[];for(let i=0;i<m;i++){const bit=(z>>i)&1;v.push(bit?-1n:1n);w=mul(w,mul(pos(sites[i][bit]),bond(a,last,bit)));last=bit}w=mul(w,bond(a,last,right));total=add(total,w);rows.push({w,v})}
 const E=fn=>div(sum(rows.map(row=>mul(row.w,Q(fn(row.v))))),total),means=Array.from({length:m},(_,i)=>E(v=>v[i])),second=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>E(v=>v[i]*v[j])));
 return {means,second};
}

export function covarianceAudit(m=6,a=Q(3n,2n)){
 if(!Number.isSafeInteger(m)||m<1||m>10)throw Error("m 1..10");a=pos(a);
 const sites1=Array.from({length:m},(_,i)=>[Q(BigInt(i%3+1)),Q(BigInt((i+1)%5+1))]),sites2=Array.from({length:m},(_,i)=>[Q(BigInt((i+2)%4+1)),Q(BigInt(i%2+1))]),A=chainData(a,m,sites1,0,1),B=chainData(a,m,sites2,1,1),means=A.means.map((x,i)=>mul(x,B.means[i])),cov=A.second.map((row,i)=>row.map((x,j)=>sub(mul(x,B.second[i][j]),mul(means[i],means[j])))),a2=pow(a,2),theta=div(sub(a2,Q(1n)),add(a2,Q(1n))),vs=cov.map((r,i)=>r[i]);
 for(let i=0;i<m;i++)for(let j=0;j<m;j++)if(cmp(pow(cov[i][j],2),mul(pow(theta,2*Math.abs(i-j)),mul(vs[i],vs[j])))>0)throw Error("conditional covariance contraction");
 const total=sum(cov.flat()),trace=sum(vs),chi=div(add(Q(1n),theta),sub(Q(1n),theta)),row=min(Q(BigInt(m)),chi);
 if(cmp(total,mul(row,trace))>0||cmp(total,Q(0n))<0)throw Error("row bound");
 return {m,a,theta,conditionalCovariance:cov,conditionalVarianceSum:trace,additiveConditionalVariance:total,rowBound:row,verified:true,scope:"two inhomogeneous binary chains, fixed endpoints; exact product observable diagnostic, not Wilson spectrum"};
}

export function productAudit(rh,rr,m,M){
 rh=unit(rh);rr=unit(rr);if(cmp(rh,Q(1n))>=0||cmp(rr,Q(1n))>=0)throw Error("ratios <1");
 const h=enumerate(rh,m,M),r=enumerate(rr,m,M),V=add(h.variance,r.variance),qfull=add(h.energy,r.energy),R=h.unconditional,RD=h.energy,C=r.energy;
 // f(x,y)=sign(x)+sign(y); independent chains. Z contains the entire retained y path.
 const row=min(Q(BigInt(m)),div(add(Q(1n),rh),sub(Q(1n),rh))),norm=Q(2n),qL=add(sub(Q(1n),rh),sub(Q(1n),rr)),energyCoeff=div(mul(Q(2n),row),sub(Q(1n),rh));
 if(cmp(add(RD,C),qfull)||cmp(RD,R)>0||cmp(RD,mul(Q(BigInt(M)),mul(row,norm)))>0||cmp(RD,mul(Q(BigInt(M)),mul(energyCoeff,qL)))>0)throw Error("collective decomposition");
 return {rh,rr,m,M,totalVariance:V,fullSlabEnergy:qfull,hiddenFreeEndpointEnergy:R,hiddenFixedEndpointEnergy:RD,collectivePosteriorEnergy:C,hiddenEndpointLoss:sub(R,RD),fullRatio:div(qfull,V),collectiveRatio:div(C,V),retainedOnly:{hiddenEnergy:Q(0n),fullEnergy:r.energy,collectiveEnergy:r.energy},verified:true,scope:"independent stationary binary hidden/retained chains; exact conditional variance decomposition, not Wilson spectrum"};
}
