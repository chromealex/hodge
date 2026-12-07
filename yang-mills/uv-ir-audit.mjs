import { Q, add, sub, mul, div, cmp, pow, neg, min, max, isqrt, serialize } from "./two-plaquettes.mjs";
import {uvCertificate,logBounds,piBounds} from "./uv-bridge.mjs";
import {damping} from "./transfer-trace.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function positive(x){const r=rat(x);if(r[0]<=0n)throw Error("positive rational required");return r}

export function nonnegative(x){const r=rat(x);if(r[0]<0n)throw Error("nonnegative rational required");return r}

export function integer(n,lo=0n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt integer");return n}

export function precision(K,bits=48){if(!Number.isSafeInteger(K)||K<4||K>64||!Number.isSafeInteger(bits)||bits<16||bits>128)throw Error("K in 4..64, bits in 16..128 required")}

export function floorQ(x){return x[0]>=0n?x[0]/x[1]:-((-x[0]+x[1]-1n)/x[1])}

export function ceilQ(x){return -floorQ(neg(x))}

export function ceilLog2(n){integer(n,1n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

export function rounded(x,bits,up=false){const D=1n<<BigInt(bits),v=mul(x,Q(D));return Q(up?ceilQ(v):floorQ(v),D)}

export function interval(a,bits){return [rounded(a[0],bits),rounded(a[1],bits,true)]}

export function logI(x,K,bits){return interval(logBounds(x,K),bits)}

export function probabilityFromLog(hi,bits){
 const e=hi[0]<0n?floorQ(neg(hi)):0n,k=e>BigInt(bits)?BigInt(bits):e;
 return {logUpper:hi,dyadicExponent:e,probabilityUpper:Q(1n,1n<<k)};
}

export function asymptoticAudit(K=24,bits=48){
 precision(K,bits);const p=piBounds(K),s=interval(p.map(v=>mul(Q(3n,11n),pow(v,2))),bits),four=mul(Q(4n),s[1]),three=mul(Q(3n),s[1]),repair=sub(Q(12n),four),union=sub(mul(Q(4n),s[0]),Q(7n,4n));
 return {K,bits,logInverseSpacingSlope:s,logPower:Q(51n,121n),singleRepairPhysicalDecaySlopeLower:sub(Q(12n),s[1]),collectiveRepairCountDecaySlopeLower:sub(Q(12n),three),collectiveRepairPhysicalDecaySlopeLower:repair,allFaceUnionGrowthSlopeLower:union,mesoscopicClusterCoefficientStrictUpperBudget:mul(Q(256n,7n),s[1]),chartPolynomialGrowthStrictUpper:Q(1n,14n),repairCertificateDegenerates:repair[0]>0n,globalFaceUnionVacuousAsymptotically:union[0]>0n,conditionalOnUV:true,continuumCertified:false,scope:"asymptotics of specified sufficient bounds, not actual masses, transition probabilities or absence of a continuum gap"};
}

export function clusterAsymptotic(delta,K=24,bits=48){
 delta=positive(delta);if(cmp(delta,Q(2n))>0)throw Error("delta <=2 required");
 const a=asymptoticAudit(K,bits),c=mul(Q(7n,16n),pow(delta,2)),groups=floorQ(div(mul(Q(4n),a.logInverseSpacingSlope[1]),c))+1n,k=4n*groups-3n;
 return {delta,K,bits,faceSlope:c,groups,sufficientClusterSize:k,strictDecaySlopeLower:sub(mul(Q(groups),c),mul(Q(4n),a.logInverseSpacingSlope[1])),conditionalOnUV:true,scope:"conditional fixed physical isotropic 4-volume; Stage 19 union bound for any rooted component of at least k somewhere"};
}

export function fieldRate(beta,delta,B){
 delta=positive(delta);if(cmp(delta,Q(2n))>0)throw Error("delta <=2 required");return max(Q(0n),sub(mul(Q(7n,16n),mul(beta,pow(delta,2))),mul(Q(96n),B)));
}

export function scaleAudit(beta0,beta,D,delta=Q(1n),K=24,bits=48){
 precision(K,bits);beta0=positive(beta0);beta=positive(beta);D=nonnegative(D);delta=positive(delta);
 if(cmp(beta0,Q(8n))<0||cmp(delta,Q(1n))>0)throw Error("beta0 >=8 and repair delta in (0,1] required");
 const u=uvCertificate(beta0,beta,D,K),base={beta0,beta,D,delta,K,bits,conditionalOnUV:true,actualTrajectoryCertified:false,physicalGapCertified:false,continuumCertified:false};
 if(!u.certified)return {...base,certified:false,reason:u.reason};
 const t=interval(u.logInverseSpacingRatio,bits),l2=logI(Q(2n),K,bits),l6=logI(Q(6n),K,bits),ld=logI(delta,K,bits),lscale=logI(div(beta,Q(8n)),K,bits);
 const levels=u.dyadicLevelInterval.map(k=>k<2n?2n:k),[lo,hi]=levels,logN=[mul(Q(lo),l2[0]),mul(Q(hi),l2[1])],logFaces=[add(l6[0],mul(Q(4n),logN[0])),add(l6[1],mul(Q(4n),logN[1]))],logPacking=[mul(Q(3n*lo-2n),l2[0]),mul(Q(3n*hi-2n),l2[1])];
 const invN=Q(1n,1n<<(lo>BigInt(bits)?BigInt(bits):lo)),B=rounded(add(Q(1n),add(mul(add(Q(6n),mul(Q(2n),pow(invN,4))),l2[1]),mul(invN,lscale[1]))),bits,true);
 const R=fieldRate(beta,delta,B),log80=logI(Q(80n),K,bits),cost=mul(Q(7n,16n),mul(beta,pow(delta,2))),logEps=[sub(add(mul(Q(-12n),beta),mul(Q(3n),ld[0])),mul(Q(3n),l2[1])),sub(add(mul(Q(-12n),beta),mul(Q(3n),ld[1])),mul(Q(3n),l2[0]))],logPhysicalUpper=add(logEps[1],t[1]),logCollectiveCountUpper=add(logPacking[1],logEps[1]),logCollectivePhysicalUpper=add(logCollectiveCountUpper,t[1]);
 const repairK=ceilQ(mul(Q(24n),beta))+3n*ceilLog2(ceilQ(div(Q(1n),delta)))+3n;
 return {...base,certified:true,logInverseSpacing:t,log2:l2,levels,physicalExtentRelativeToA0:[Q(1n),Q(4n)],symbolicIsotropicExtent:"2^level",logExtent:logN,logFaceCount:logFaces,logDisjointPackingCount:logPacking,partitionBudgetUpper:B,faceRateLower:R,faceRateUpper:cost,logAnimalBaseUpper:log80[1],logAnalyticRepairLowerNumber:logEps,repairDyadicExponent:repairK,logSingleRepairDividedBySpacingUpper:logPhysicalUpper,logCollectiveRepairCountUpper:logCollectiveCountUpper,logCollectiveRepairDividedBySpacingUpper:logCollectivePhysicalUpper,collectiveRepairCertificateUpper:probabilityFromLog(logCollectiveCountUpper,bits),uncappedGlobalBadFaceUnionLogLower:sub(logFaces[0],cost),globalBadFaceUnionVacuous:cmp(logFaces[0],cost)>=0,scope:"conditional UV trajectory; isotropic periodic extent 2^max(2,ceil(log(a0/a)/log2)); a0 is unit physical length; not the actual nonperturbative trajectory"};
}

export function verifyScale(beta0,beta,D,delta,c){try{return serialize(c)===serialize(scaleAudit(beta0,beta,D,delta,c.K,c.bits))}catch{return false}}

export function clusterBudget(c,k){
 if(!c.certified)throw Error("valid scale audit required");integer(k,1n);
 const e=(k+3n)/4n,hi=sub(add(c.logFaceCount[1],mul(Q(k-1n),c.logAnimalBaseUpper)),mul(Q(e),c.faceRateLower));
 return {k,eligibleCountLower:e,...probabilityFromLog(hi,c.bits),strictlyNontrivial:hi[0]<0n,conditionalOnUV:true,scope:"Stage 19 anywhere-cluster upper on the chosen finite physical 4-volume; if k exceeds its face count the event is empty"};
}

export function requiredCluster(c,target=1n){
 if(!c.certified)throw Error("valid scale audit required");integer(target,1n);
 const rate=sub(div(c.faceRateLower,Q(4n)),c.logAnimalBaseUpper);
 if(rate[0]<=0n)return {target,rate,certified:false,reason:"rooted cluster rate not positive"};
 const k=ceilQ(div(add(c.logFaceCount[1],Q(target)),rate)),bound=clusterBudget(c,k<1n?1n:k);
 if(bound.dyadicExponent<target)throw Error("cluster target invariant");
 return {target,rate,certified:true,requiredSufficientSize:bound.k,bound};
}

export function chartRadius(L){
 integer(L,2n);const V=L**4n,E=4n*L**3n*(L-1n),r=isqrt(E),C=r*r===E?r:r+1n,S=3n*(L-1n),delta=Q(1n,64n*L**4n*C*S);
 return {L,vertices:V,edges:E,selectedFaces:E-V+1n,sqrtEdgesUpper:C,axialDepth:S,delta,elementaryInterval:[Q(1n,384n*L**7n),Q(1n,96n*L**7n)],betaNecessaryForPositiveStage19Rate:div(Q(1536n,7n),pow(delta,2)),scope:"Stage 21 specific sufficient input radius, not maximal nonlinear gauge radius"};
}

export function chartAudit(c,L){
 if(!c.certified)throw Error("valid scale audit required");const r=chartRadius(L);
 if(ceilLog2(L)>c.levels[0])throw Error("block not guaranteed to fit every admissible torus");
 const rate=fieldRate(c.beta,r.delta,c.partitionBudgetUpper),logCount=logI(Q(r.selectedFaces),c.K,c.bits)[1],ell=logI(Q(L),c.K,c.bits);
 const hi=sub(logCount,rate);
 return {radius:r,faceRateLower:rate,logBlockPhysicalLengthUpper:sub(ell[1],c.logInverseSpacing[0]),entryFailure:probabilityFromLog(hi,c.bits),positiveProbabilityWitness:hi[0]<0n,conditionalOnUV:true,scope:"one fixed open block, unconditional good-plaquette event of Stage 19 and deterministic chart of Stage 21"};
}

export function representationBudget(c,target=40n){
 if(!c.certified)throw Error("valid scale audit required");integer(target,1n);
 const linkLog2=3n*c.levels[1]+2n,goal=add(mul(Q(8n),c.beta),Q(linkLog2+target));
 let lo=0n,hi=1n,steps=0;
 while(cmp(damping(c.beta,hi),goal)<0){hi*=2n;if(++steps>4096)throw Error("cutoff search budget")}
 while(hi-lo>1n){const m=(hi+lo)/2n;if(cmp(damping(c.beta,m),goal)>=0)hi=m;else lo=m;if(++steps>8192)throw Error("cutoff search budget")}
 const N=hi-1n,oneLink=(N+1n)*(N+2n)*(2n*N+3n)/6n,klo=c.levels[0],khi=c.levels[1];
 return {target,linkCountLog2Upper:linkLog2,sufficientCutoff:N,firstOmittedDamping:damping(c.beta,hi),goal,previousFails:cmp(damping(c.beta,lo),goal)<0,oneLinkCutoffDimension:oneLink,rankLog2UpperSymbolic:{cycleRank:"2*2^spatialVolumeExponent+1",spatialVolumeExponent:3n*khi,multiplier:ceilLog2(oneLink)},rankLog2LowerSymbolic:N>=1n?{base:2n,exponent:3n*klo-2n}:null,conditionalOnUV:true,scope:"Stage 24 simultaneous cutoff certificate on the full physical Hilbert space; independent loop products give rank lower >=2^m, not a retained spectrum bound"};
}

export function oneStepBudget(c,target=40n){if(!c.certified)throw Error("valid scale audit required");integer(target,1n);return {target,timePowerExponentInterval:c.levels,sufficientFineErrorDyadicExponent:target+c.levels[1],coarseErrorDyadicExponent:target,scope:"sufficient norm-error budget under telescoping at B=2^level; no actual approximation error computed"}}
