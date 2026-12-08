import {Q,add,sub,mul,div,cmp,pow,neg,min,max,sqrtUpper,serialize} from "./two-plaquettes.mjs";
import {rat,nn,pos,unit,count,sum,ceilQ,inverseSum,tower,verifyTower,levelBound,angleBudget,windowAngle,twoColor,singleFiber,matrix,psd,subDiag,schurLast,schurAudit,binaryAngleAudit,geometryAudit} from "./conditional-schur-tower.mjs";
function runTests(){
 let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++},eq=(x,y)=>cmp(x,y)===0,o=Q(1n),z=Q(0n);
 T("one fiber harmonic mean",()=>eq(tower([Q(1n,2n)],Q(1n,3n),o,o).fullDeficitLower,Q(1n,5n)));
 T("three level exact inverse sum",()=>{const c=tower([Q(1n,2n),Q(1n,3n),Q(1n,4n)],o,o,Q(1n,100n));return eq(c.fullDeficitLower,Q(1n,10n))&&eq(c.bandResidualSquaredUpper,Q(9n,100n))&&verifyTower(c.coefficients,o,o,Q(1n,100n),c)});
 T("empty tower identity",()=>eq(tower([],Q(1n,3n),o,o).fullDeficitLower,Q(1n,3n)));
 T("min max level zero retained",()=>eq(levelBound([o],z).fullLevelLower,z));
 T("gap no multiplicative loss when scale separated",()=>{const c=tower([Q(1n,100n)],Q(1n,100000000n),Q(1n,100000000n),o);return cmp(c.relativeGapFactor,Q(99999n,100000n))>0});
 T("zero energy exact residual",()=>eq(tower([Q(1n,10n)],o,o,z).bandResidualSquaredUpper,z));
 T("commuting angle adds BOTH residuals",()=>eq(angleBudget(Q(1n,2n),Q(1n,3n),z).combinedCoefficientLower,Q(1n,5n)));
 T("equal coefficient nonzero angle",()=>eq(angleBudget(Q(1n,2n),Q(1n,2n),Q(3n,4n)).combinedCoefficientLower,Q(1n,16n)));
 T("unequal weighted improvement",()=>{const c=angleBudget(o,Q(1n,4n),Q(1n,2n));return eq(c.combinedInverseUpper,Q(28n,3n))&&cmp(c.combinedInverseUpper,c.simpleInverseUpper)<0});
 T("angle one uncertified",()=>!angleBudget(o,o,o).certified);
 T("binary obstruction equality",()=>binaryAngleAudit(Q(999n,1000n)).unweightedAngleInequalitySaturated);
 T("exact Schur tower rational",()=>schurAudit().verified);
 T("zero cross face exact angle",()=>eq(windowAngle(Q(8n),2n,0n).angleUpper,z));
 T("cross face coefficient per component",()=>windowAngle(Q(1n),2n,3n).angleMarginDyadicExponent===48n);
 T("long window honest symbolic",()=>windowAngle(Q(100n),10000n,2n).angleUpper===null);
 T("two color zero band exact",()=>eq(twoColor(Q(100n),10000n,2n,o,z).residualSquaredUpper,z));
 T("two color positive bound",()=>eq(twoColor(Q(1n,4n),1n,1n,Q(1n,100n),o).unionEnergyCoefficientLower,Q(1n,16n)));
 T("period two mixed face multiplicity",()=>geometryAudit([2,2,2],[0],[6]).mixedFacesMax===2);
 T("disjoint isolated group",()=>geometryAudit([4,4,4],[0],[3]).mixedFacesMax===0);
 T("actual single fiber finite budget",()=>{const c=singleFiber(Q(8n),1n,Q(1n,10n**20n),Q(1n,10n**20n),o);return c.actualStage34Fiber&&cmp(c.budget.relativeGapFactor,Q(99n,100n))>0});
 T("symbolic large beta",()=>singleFiber(Q(10000n),1n,o,o,o).budget===null);
 T("forgery rejected",()=>{const c=tower([o],o,o,o);c.fullYangMillsGapCertified=true;return !verifyTower([o],o,o,o,c)});
 T("invalid inputs rejected",()=>[()=>tower([z],o,o,o),()=>tower([o],o,z,o),()=>angleBudget(o,o,Q(2n)),()=>windowAngle(o,0n,0n),()=>geometryAudit([2,2,2],[0],[0]),()=>singleFiber(o,0n,o,o,o)].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed:n}
}
console.log(JSON.stringify(runTests()));
