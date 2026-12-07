import {Q,add,sub,mul,div,cmp,pow,neg,min,max,abs,serialize} from "./two-plaquettes.mjs";
import {basisQuat} from "./vacuum-renormalization.mjs";
import { rat, nonnegative, positive, integer, ceilQ, ceilLog2, dyadicUpper, cappedDyadic, checkBeta, damping, geometricTail, pathBudget, verifyPath, requiredBlock, maxBig, visibility, expLowerDyadic, verifyVisibility, uvAudit, verifyUV, geometryAudit, sum, tiltMomentAudit, binaryMinorantAudit } from "./bare-holonomy-audit.mjs";

function runTests(){
 let passed=0;const T=(name,f)=>{if(!f())throw Error(name);passed++},eq=(x,y)=>cmp(x,y)===0;
 T("all-label damping comparison",()=>[Q(1n),Q(3n,2n),Q(1000n),Q(10n**20n)].every(beta=>[1n,2n,9n,10n**15n].every(n=>cmp(damping(beta,n),div(Q(n),add(mul(Q(4n),beta),Q(1n))))>=0)));
 T("geometric dimension-square series",()=>eq(geometricTail(Q(1n,20n)),Q(1541n,6859n))&&eq(geometricTail(Q(0n)),Q(0n)));
 T("dyadic tail majorant",()=>[3n,4n,10n,64n].every(k=>cmp(geometricTail(Q(1n,1n<<k)),Q(8n,1n<<k))<=0));
 T("short path does not certify density",()=>!pathBudget(Q(1n),19n).certified);
 T("exact density and symbolic exponent",()=>{const c=pathBudget(Q(1n),20n,1n);return c.certified&&c.dampingFloor===4n&&c.conditionalDensityDeviationDyadicExponent===1n&&cmp(c.conditionalDensityDeviationUpper,Q(1n,2n))<0&&verifyPath(Q(1n),20n,1n,c)});
 T("path conditional target for arbitrary volume count",()=>{const c=requiredBlock(Q(100n),3000n,40n);return c.verified&&c.certificate.maximalCorrelationDyadicExponent>=40n&&c.certificate.certified});
 T("TV target",()=>requiredBlock(Q(5n,2n),17n,50n,"tv").certificate.marginalTVDyadicExponent>=50n);
 T("finite-box static norm budget explicitly scales with count",()=>{const c=requiredBlock(Q(100n),3000n,40n,"static-norm");return c.certificate.singleSupportInteractionNormDyadicExponent>=40n&&c.certificate.staticStage16HalfBallCertified&&c.sufficientPathLength>requiredBlock(Q(100n),3000n,40n).sufficientPathLength});
 T("symbolic huge block length",()=>{const c=pathBudget(Q(1000n),10n**100n,10n**20n);return c.certified&&c.maximalCorrelationDyadicExponent>10n**90n&&eq(c.maximalCorrelationUpper,Q(1n,1n<<256n))});
 T("symbolic huge support never materializes 4^m",()=>{const c=requiredBlock(Q(10n**20n),10n**30n,100n,"static-norm");return c.certificate.singleSupportInteractionNormDyadicExponent>=100n});
 T("visibility and omitted norm under actual low band hypothesis",()=>{const c=visibility(Q(100n),100000n,100n,Q(1n,1000n),Q(2n));return c.certified&&c.conditionalOnNonemptyLowEnergyBand&&cmp(c.lowBandOverlapSquaredUpper,Q(1n,1000000n))<0&&cmp(c.omittedCompressionNormLowerIfBandNonempty,Q(99n,100n))>0&&verifyVisibility(Q(100n),100000n,100n,Q(1n,1000n),Q(2n),1n,c)});
 T("large physical time symbolic safe lower",()=>eq(expLowerDyadic(100000n),Q(0n)));
 T("UV example finite physical coarse box",()=>{const c=uvAudit(Q(8n),Q(100n),Q(1n),3000n);return c.certified&&c.correlationTargetCertified&&c.staticFiniteBoxTargetCertified&&!c.actualTrajectoryCertified&&verifyUV(Q(8n),Q(100n),Q(1n),3000n,40n,c)});
 T("UV huge symbolic path",()=>{const c=uvAudit(Q(8n),Q(10n**20n),Q(1n),10n**10n);return c.certified&&c.pathLengthLower===null&&c.staticFiniteBoxTargetCertified});
 T("UV remainder not inferred",()=>!uvAudit(Q(8n),Q(10n),Q(1000n),1n).certified);
 T("3D spatial blocking and auxiliary column geometry",()=>{const c=geometryAudit([6,6,6],3);return c.verified&&c.paths===24&&c.maximumSamePathLinksPerFace===1});
 T("4D raw Wilson paths",()=>{const c=geometryAudit([4,4,4,4],2);return c.verified&&c.paths===64&&c.coveredFineLinks===128});
 T("noncommuting tilted Haar moments",()=>{const c=tiltMomentAudit([{direction:basisQuat(1),alpha:Q(1n,2n)},{direction:basisQuat(2),alpha:Q(3n,4n)}]);return c.verified&&eq(c.actual[3],Q(3n,128n))&&c.actual.slice(0,3).every(x=>!x[0])});
 T("uniform factor annihilates product moment",()=>tiltMomentAudit([{direction:basisQuat(1),alpha:Q(1n)},{direction:basisQuat(2),alpha:Q(0n)},{direction:basisQuat(3),alpha:Q(1n)}]).actual.every(x=>!x[0]));
 T("minorant controls all binary functions",()=>binaryMinorantAudit([[Q(5n),Q(4n)],[Q(6n),Q(9n)]],Q(1n,5n)).verified);
 T("reject false relative bound",()=>{try{binaryMinorantAudit([[Q(5n),Q(1n)],[Q(1n),Q(5n)]],Q(1n,10n));return false}catch{return true}});
 T("tampering rejected",()=>{const c=pathBudget(Q(1n),100n);c.physicalGapCertified=true;if(verifyPath(Q(1n),100n,1n,c))return false;const u=uvAudit(Q(8n),Q(100n),Q(1n),1n);u.actualTrajectoryCertified=true;return !verifyUV(Q(8n),Q(100n),Q(1n),1n,40n,u)});
 T("invalid inputs rejected",()=>[()=>pathBudget(Q(1n,2n),1n),()=>pathBudget(Q(1n),0n),()=>pathBudget(Q(1n),1n,0n),()=>requiredBlock(Q(1n),1n,0n),()=>visibility(Q(1n),100n,1n,Q(0n),Q(1n)),()=>geometryAudit([5,4,4],2),()=>tiltMomentAudit([])].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));
