import {Q,add,sub,mul,div,cmp,pow,neg,min,max,abs,sqrtUpper,serialize} from "./two-plaquettes.mjs";
import {rat,nn,pos,shapeCheck,ceilQ,sum,hardConvexity,fastBudget,verifyFast,coupledBudget,smallBallBand,centralChartBand,chartScaling,vacuumHessianAudit,z4,qa,qs,norm2,qpoly,polyMul,expPoly,derivativeAudit} from "./non-gaussian-fibers.mjs";
function runTests(){
 let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++},eq=(x,y)=>cmp(x,y)===0,S=[4n,4n,4n],r=Q(1n,256n),h=Q(1n,1024n),o=Q(1n),z=Q(0n),f=fastBudget(S,r,h,o,o);
 T("hard dimension",()=>hardConvexity(S,r,h).dimension===378n);
 T("uniform Hessian exact constants",()=>{const c=hardConvexity(S,r,h);return eq(c.eta,Q(653n,4096n))&&eq(c.hessianLower,Q(3443n,4096n))&&c.strictConvexity});
 T("large chart no convexity certificate",()=>!fastBudget(S,Q(1n,2n),h,o,o).certified);
 T("fast gap rational lower",()=>f.certified&&cmp(pow(f.fastGapLower,2),f.gammaSquaredLower)<=0&&f.fastGapLower[0]>0n&&verifyFast(S,r,h,o,o,f));
 T("bounded domain norm upper",()=>cmp(f.hardSquaredNormMeanUpper,mul(Q(192n),pow(h,2)))<=0);
 T("derivative and vacuum curvature exact arithmetic",()=>eq(f.groundDerivativeSquaredSumUpper,div(mul(Q(9n),f.slowDirectionalVarianceUpper),pow(f.fastGapLower,2)))&&eq(f.fastVacuumHessianNormUpper,add(mul(Q(128n),f.meanPerVertexUpper),div(mul(Q(2n),f.slowDirectionalVarianceUpper),f.fastGapLower))));
 T("central vacuum variation vanishes at zero slow radius",()=>eq(fastBudget(S,z,h,o,o).vacuumVariationUpper,z));
 T("tiny fast box improves variation",()=>cmp(fastBudget(S,r,Q(1n,10n**8n),o,o).vacuumVariationUpper,f.vacuumVariationUpper)<0);
 T("conditional coupled bridge",()=>{const c=coupledBudget(o,Q(2n),o,Q(1n,10n),{certified:true,fastGapLower:Q(10n),groundDerivativeSquaredSumUpper:Q(1n,100n),vacuumVariationUpper:Q(1n,100n)});return c.certified&&eq(c.gapLower,Q(67n,100n))});
 T("failed hard chart stops coupled certificate",()=>!coupledBudget(o,o,o,Q(1n,2n),{certified:false}).certified);
 T("actual spectral small ball",()=>{const c=smallBallBand(Q(8n),Q(1n,100n),o,z);return eq(c.spectralMassUpper,Q(2401n,62500n))&&c.actualWilsonBound});
 T("energy amplification",()=>{const c=smallBallBand(Q(8n),Q(1n,100n),Q(1n,2n),o,2n);return eq(c.spectralMassUpper,Q(2401n,15625n))});
 T("zero cap exact zero",()=>eq(smallBallBand(Q(8n),z,o,o).spectralMassUpper,z));
 T("large cap trivial",()=>eq(smallBallBand(Q(8n),Q(2n),o,z).spectralMassUpper,o));
 T("eight charts share one event",()=>{const c=centralChartBand(Q(100n),S,r,h,o,z);return eq(c.allEightCenterChartsMassUpper,c.band.spectralMassUpper)&&eq(c.allPlaquetteChordUpper,add(mul(Q(2n),pow(r,2)),mul(Q(4n),h)))});
 T("physical box shrinking chart certificate",()=>{const c=chartScaling(1000000n,Q(100n),Q(1n,1000000n),o);return c.chart.strictConvexity&&cmp(c.allEightCenterChartsMassUpper,Q(1n,10n**28n))<0});
 T("volume symbolic",()=>fastBudget([10n**12n,10n**12n,10n**12n],Q(1n,64n*10n**12n),Q(1n,64n*10n**24n),o,o).certified);
 T("vacuum Hessian cancellation",()=>vacuumHessianAudit(Q(3n),Q(2n),Q(5n),Q(2n,3n)).verified);
 T("translation derivative zero",()=>eq(vacuumHessianAudit(Q(3n),o,o,z).exactDerivativeSquared,z));
 T("exact mixed jets",()=>derivativeAudit([2,2,2]).verified);
 T("rectangular mixed jets",()=>derivativeAudit([2,2,3]).verified);
 T("tampering rejected",()=>{const c=fastBudget(S,r,h,o,o);c.fullYangMillsGapCertified=true;return !verifyFast(S,r,h,o,o,c)});
 T("invalid inputs rejected",()=>[()=>hardConvexity([1n,2n,2n],r,h),()=>hardConvexity(S,r,z),()=>fastBudget(S,r,h,z,o),()=>smallBallBand(Q(7n),r,o,o),()=>smallBallBand(Q(8n),r,o,o,0n),()=>coupledBudget(o,o,o,o,f),()=>chartScaling(1n,Q(8n),o,o)].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed:n}
}
console.log(JSON.stringify(runTests()));
