import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import { rat, nn, pos, count, ceilQ, ceilLog2, sum, shapeCheck, rankBudget, layout, approximation, lowCapture, smoothStability, expBound, averageBudget, verifyAverage, mesoscopic, randomTimeTail, zeros, eye, transpose, plus, minus, scaleM, mm, mv, dot, eqM, inv, blockGeometry, adjointMatrix, covariantBlock, psd3, heatAudit, resolventAudit } from "./covariant-low-modes.mjs";

function runTests(){
 let passed=0;const T=(name,f)=>{if(!f())throw Error(name);passed++},eq=(x,y)=>cmp(x,y)===0;
 T("rank bound independent of scale",()=>[1n,2n,128n,10n**30n].every(n=>{const c=rankBudget(n);return c.oneColorFieldRankUpper<=30n&&c.threeCurvatureComponentsRankUpper<=90n&&!c.quantumSpectrumCertified}));
 T("short boundary rank",()=>rankBudget(8n,[1n,1n,1n]).oneColorFieldRankUpper===3n);
 T("exact shape and heat count",()=>{const c=rankBudget(4n,[4n,2n,1n]);return eq(c.scalarHeatTraceUpper,Q(135n,64n))&&c.oneColorFieldRankUpper===18n});
 T("symbolic partition no full lattice",()=>{const c=layout([10n**30n,10n**30n,10n**30n],10n**29n);return c.blockCount===1000n&&c.curvatureCoordinatesUpper===90000n});
 T("small shortened block layout",()=>layout([9n,8n,7n],4n).blockCount===12n);
 T("sharp and smooth cutoff bounds",()=>{const c=approximation(4n,Q(1n,64n),Q(1n));return eq(c.sharpResidualSquaredUpper,Q(1n,4n))&&eq(c.smoothResidualSquaredUpper,Q(1n,16n))});
 T("large error clipped only by input norm",()=>eq(approximation(4n,Q(10n),Q(1n)).smoothResidualSquaredUpper,Q(1n)));
 T("low sector injection requires strict margin",()=>{const a=lowCapture(4n,Q(1n,64n)),b=lowCapture(4n,Q(1n,16n));return a.injectiveOnGlobalLowSector&&eq(a.retainedNormSquaredLower,Q(3n,4n))&&!b.injectiveOnGlobalLowSector&&!a.quantumLowEnergyCoverageCertified});
 T("zero covariant gradient preserves mode",()=>eq(approximation(8n,Q(0n),Q(1n)).sharpResidualSquaredUpper,Q(0n)));
 T("smooth gauge comparison bound",()=>eq(smoothStability(4n,Q(1n,100n)).operatorDifferenceUpper,Q(4n,25n))&&eq(smoothStability(4n,Q(1n)).operatorDifferenceUpper,Q(1n)));
 T("small block no periodic wrap",()=>blockGeometry([2,2,2]).edges.length===12&&blockGeometry([1,2,3]).edges.length===7);
 T("exact heat power domination noncommuting",()=>heatAudit([2,2,2],3).verified);
 T("heat zero-size boundary directions",()=>heatAudit([1,2,2],2).verified);
 T("exact resolvent and gauge covariance",()=>resolventAudit([2,2,2],2n).verified);
 T("flat field resolvent",()=>resolventAudit([2,2,1],2n,"flat").verified);
 T("commuting parallel mode exactly retained",()=>{const c=resolventAudit([2,2,1],2n,"parallel");return c.verified&&eq(c.gradientEnergy,Q(0n))&&eq(c.residualSquared,Q(0n))});
 T("single site identity",()=>{const c=resolventAudit([1,1,1],1n);return eq(c.traceSquared,Q(3n))&&eq(c.residualSquared,Q(0n))});
 T("mean bound and dependency replay",()=>{const b=Q(100000000n),T0=Q(10n),d=Q(1n,2n),t0=Q(5n),c=averageBudget(b,2n,T0,d,t0);return c.actualStationaryWilsonBound&&verifyAverage(b,2n,T0,d,t0,c)&&eq(c.duration,Q(5n))});
 T("small coupling budget not falsely nontrivial",()=>eq(averageBudget(Q(8n),4n,Q(10n),Q(1n)).sharpRelativeToInitialUpper,Q(2n)));
 T("late half dissipation coefficient",()=>{const c=mesoscopic(64n);return eq(div(mul(Q(c.m*c.m),c.certificate.meanGradientTerms.dissipation),c.certificate.initialMeanDefectUpper),Q(2n,64n*64n))});
 T("actual mesoscopic residual small relative to initial upper",()=>{const c=mesoscopic(128n).certificate;return c.badHistory.rateLower[0]>0n&&cmp(c.sharpRelativeToInitialUpper,Q(1n,1000n))<0&&c.globalVolumeFactorAbsent&&!c.fixedPhysicalFlowCertified});
 T("symbolic exponent remains useful at large beta",()=>{const c=mesoscopic(1n<<30n,16).certificate;return c.badHistory.rateLower[0]>0n&&cmp(c.sharpRelativeToInitialUpper,Q(1n,10n**12n))<0});
 T("random time tail uses same normalization",()=>{const c=mesoscopic(128n).certificate;return eq(randomTimeTail(c,Q(1n,10n)).probabilityUpper,mul(Q(10n),c.sharpRelativeToInitialUpper))});
 T("tampering rejected",()=>{const c=averageBudget(Q(8n),1n,Q(1n),Q(1n));c.quantumSpectrumCertified=true;return !verifyAverage(Q(8n),1n,Q(1n),Q(1n),Q(0n),c)});
 T("invalid inputs rejected",()=>[()=>rankBudget(0n),()=>rankBudget(1n,[2n,1n,1n]),()=>layout([0n,1n,1n],1n),()=>approximation(1n,Q(-1n),Q(0n)),()=>smoothStability(1n,Q(3n)),()=>averageBudget(Q(7n),1n,Q(1n),Q(1n)),()=>averageBudget(Q(8n),1n,Q(1n),Q(1n),Q(1n)),()=>resolventAudit([2,2,2],1n),()=>mesoscopic(1n)].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));
