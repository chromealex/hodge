import {Q,add,sub,mul,div,cmp,pow,neg,min,max,abs,sqrtUpper,serialize} from "./two-plaquettes.mjs";
import {rat,nn,pos,unit,count,ceilQ,ceilLog2,shapeCheck,energyBits,dyadicUpper,capBudget,roughness,verifyRoughness,packing,packedRoughness,geometryAudit,reconstruction,observableBudget,integratedPlan,verifyPlan,finiteAudit} from "./broad-fluctuations.mjs";
function runTests(){
 let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++},eq=(x,y)=>cmp(x,y)===0,b=Q(100n),a=Q(1n,1000000n),E=Q(1n),Z=Q(0n);
 T("natural cap exactly 1/32",()=>eq(capBudget(b,Q(1n,64n*601n),a,Z).conditionalCapUpper,Q(1n,32n)));
 T("zero cap zero",()=>eq(capBudget(b,Z,a,E).spectralMassUpper,Z));
 T("large cap trivial",()=>eq(capBudget(b,Q(2n),a,E).spectralMassUpper,Q(1n)));
 T("energy amplification exact dyadic",()=>capBudget(b,Q(1n,64n*601n),Q(1n,2n),E,2n).energyAmplificationBits===2n);
 T("collective rate even",()=>{const c=roughness(b,10n,a,Z);return c.rawDyadicRate===15n&&eq(c.spectralLowActionMassUpper,Q(1n,32768n))});
 T("collective rate odd",()=>roughness(b,11n,a,Z).rawDyadicRate===19n);
 T("threshold normalization",()=>eq(roughness(b,10n,a,Z).actionThreshold,Q(10n,256n*601n)));
 T("mean lower positive",()=>roughness(b,16n,a,E).meanActionLower[0]>0n);
 T("very high energy inconclusive",()=>eq(roughness(b,2n,Q(100n),E).spectralLowActionMassUpper,Q(1n)));
 T("symbolic large set",()=>roughness(b,10n**30n,a,E).netDyadicRate>4096n);
 T("packing even",()=>packing([4n,4n,4n]).m===16n);
 T("packing odd",()=>packing([3n,5n,2n]).m===4n);
 T("exact geometry incl extent two",()=>[ [2,2,2],[3,5,4],[4,4,4] ].every(s=>geometryAudit(s).verified));
 T("density lower threshold",()=>eq(packedRoughness(b,[4n,4n,4n],a,Z).fullActionDensityThreshold,Q(1n,3072n*601n)));
 T("reconstruction vacuum exact",()=>eq(reconstruction(Q(8n),128n,a,Z).residualSquaredUpper,Z));
 T("window count grows logarithmically in m",()=>{const c=reconstruction(Q(8n),1n,a,E),d=reconstruction(Q(8n),1024n,a,E);return d.requiredDampingBits-c.requiredDampingBits===10n&&d.dampingDyadicExponent===c.dampingDyadicExponent});
 T("window energy residual not clipped down",()=>eq(reconstruction(b,100n,a,E).residualSquaredUpper,Q(1n)));
 T("exact zero observable error",()=>eq(observableBudget(Z,E).conditionalPathLawTVUpper,Z));
 T("matrix and TV bounds",()=>{const c=observableBudget(Q(1n,100n),Q(2n));return cmp(c.conditionalPathLawTVUpper,Q(106n,1000n))<0&&cmp(c.unnormalizedProjectedMatrixElementErrorUpper,Q(401n,1000n))<0});
 T("finite conditional diagnostic",()=>finiteAudit().verified);
 T("replay",()=>{const c=integratedPlan(Q(8n),100n,a,E);return verifyPlan(Q(8n),100n,a,E,Q(1n),c)&&verifyRoughness(b,100n,a,E,1n,roughness(b,100n,a,E))});
 T("tampering rejected",()=>{const c=roughness(b,10n,a,E);c.fullYangMillsGapCertified=true;return !verifyRoughness(b,10n,a,E,1n,c)});
 T("invalid inputs rejected",()=>[()=>capBudget(Z,E,a,E),()=>roughness(b,0n,a,E),()=>packing([1n,2n,2n]),()=>reconstruction(Q(7n),1n,a,E),()=>observableBudget(Q(2n),E)].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed:n}
}
console.log(JSON.stringify(runTests()));
