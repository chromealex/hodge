import { Q, add, sub, mul, div, cmp, pow, neg, min, max, abs, serialize } from "./two-plaquettes.mjs";
import { rat, positive, integer, precision, floorQ, ceilQ, ceilLog2, log2Majorant, floorShift, ceilShift, dyadic, round, intervalBudget, tailBudget, cutoffCertificate, verifyCutoff, boundaryCertificate, verifyBoundary, localConditionalBudget, uvRange, verifyUV, geometryAudit, binaryInput, bond, partition, intervalRatio, binaryIntervalAudit, endpointLaw, binaryBoundaryAudit } from "./induced-interactions.mjs";

function runTests(){
 let passed=0;const T=(name,fn)=>{if(!fn())throw Error(name);passed++},eq=(a,b)=>cmp(a,b)===0,b=Q(1n,2n);
 T("one-site norm and first induced interval",()=>eq(intervalBudget(b,1n).intervalNormUpper,Q(2n))&&eq(intervalBudget(b,2n).intervalNormUpper,Q(1n)));
 T("dyadic interval decay",()=>{const c=intervalBudget(b,10n);return c.dampingExponent===2n&&c.decayDyadicExponent===2n&&eq(c.intervalNormUpper,Q(1n,4n))});
 T("tail bound exact dyadic bookkeeping",()=>{const c=tailBudget(b,18n);return c.dampingFloor===4n&&c.linearPrefactorUpper===6n&&c.log2TailUpper===6n&&eq(c.tailNormUpper,Q(64n))});
 T("cutoff satisfies local target and direct replay",()=>{const c=cutoffCertificate(b,12n);return c.firstOmittedLength!==null&&c.perLinkTailDyadicExponent>=12n&&tailBudget(b,c.firstOmittedLength).log2TailUpper<= -12n&&verifyCutoff(b,12n,0n,c)});
 T("aggregate tail budget accounts for region size",()=>{const c=cutoffCertificate(Q(10n),40n,100n);return c.perLinkTailDyadicExponent>=140n&&c.aggregateTailDyadicExponent>=40n&&cmp(c.aggregateTailNormUpper,Q(1n,1n<<40n))<=0});
 T("symbolic large beta avoids allocation",()=>{const c=cutoffCertificate(Q(10n**20n),40n,10n**20n);return c.firstOmittedLength===null&&c.dampingExponent>10n**20n&&c.aggregateTailDyadicExponent>=40n&&!c.volumeUniformLatticeGapCertified});
 T("guarded shift and signed symbolic powers",()=>floorShift(3n,10n**20n)===0n&&ceilShift(3n,10n**20n)===1n&&dyadic(5000n)===null&&eq(dyadic(-2n),Q(1n,4n)));
 T("endpoint buffer budget depends logarithmically on count",()=>{const a=boundaryCertificate(b,0n,12n),c=boundaryCertificate(b,100n,12n);return c.H-a.H===100n&&c.bufferBonds-a.bufferBonds===400n&&verifyBoundary(b,100n,12n,c)});
 T("conditional TV budget is relative to same exterior",()=>{const c=localConditionalBudget(b,12n,8n);return c.conditionalTVDyadicExponent>=13n&&c.logDensityOscillationDyadicExponent+2n===c.conditionalTVDyadicExponent});
 T("conditional UV physical range and boundary vanish",()=>{const c=uvRange(Q(8n),Q(1000n),Q(1n));return c.certified&&c.vanishingPhysicalRangeAsymptotically&&c.logPhysicalCutoffUpper[0]<0n&&c.logPhysicalBufferUpper[0]<0n&&c.cutoff.aggregateTailDyadicExponent>=40n&&verifyUV(Q(8n),Q(1000n),Q(1n),40n,Q(1n),c)});
 T("huge UV symbolic extent and range",()=>{const c=uvRange(Q(8n),Q(10n**20n),Q(1n));return c.certified&&c.cutoff.firstOmittedLength===null&&c.boundary.bufferBonds===null&&c.logPhysicalCutoffUpper[0]<0n});
 T("UV failure not extrapolated",()=>!uvRange(Q(8n),Q(10n),Q(1000n)).certified);
 T("actual periodic support audit even and odd",()=>[[2,2,2],[4,4,4],[5,7,3],[6,5,4]].every(s=>{const a=geometryAudit(s);return a.verified&&a.spatialColumnsPerInducedChainUpper<=12&&a.affectedChainsPerRetainedSpatialLinkUpper<=4&&a.affectedChainsPerTemporalLinkUpper<=6}));
 T("adjacent parallel links sharing face rejected",()=>{try{geometryAudit([4,4,4],[0,12]);return false}catch{return true}});
 T("normalized independent bond factorizes site partition",()=>{const m=binaryInput(Q(1n),[[Q(1n),Q(3n)],[Q(2n),Q(4n)],[Q(5n),Q(7n)]]);return eq(partition(m),Q(36n))&&eq(intervalRatio(m,0,2),Q(1n))});
 T("binary interval telescoping, reflection, sign covariance",()=>{const a=binaryIntervalAudit(Q(2n),[[Q(1n),Q(4n)],[Q(3n),Q(2n)],[Q(7n),Q(1n)],[Q(2n),Q(9n)]],[1,-1,1]);return a.telescopingVerified&&a.reflectionVerified&&a.gaugeVerified&&a.terms.length===10});
 T("longer nonconstant chain respects interval bound",()=>binaryIntervalAudit(Q(3n),Array.from({length:9},(_,i)=>[Q(BigInt(i+1)),Q(BigInt(2*i+1))])).telescopingVerified);
 T("zero-coupling interval interactions vanish in diagnostic",()=>binaryIntervalAudit(Q(1n),[[Q(1n),Q(4n)],[Q(5n),Q(2n)],[Q(3n),Q(7n)]]).terms.filter(t=>t.i!==t.j).every(t=>eq(t.ratio,Q(1n))));
 T("arbitrary correlated endpoint correction under interior change",()=>[1,2,4,8].every(d=>binaryBoundaryAudit(Q(2n),d).verified));
 T("boundary influence vanishes for independent binary bond",()=>{const a=binaryBoundaryAudit(Q(1n),3);return eq(a.correlatedBoundaryCorrectionRatio,Q(1n))&&a.endpointRatioInterval.every(v=>eq(v,Q(1n)))});
 T("forged flags or cutoffs rejected",()=>{const c=cutoffCertificate(b,12n);c.volumeUniformLatticeGapCertified=true;if(verifyCutoff(b,12n,0n,c))return false;const a=boundaryCertificate(b,4n);a.H=0n;return !verifyBoundary(b,4n,40n,a)});
 T("bad inputs and budgets rejected",()=>[()=>intervalBudget(Q(0n),1n),()=>intervalBudget(b,0n),()=>tailBudget(b,1n),()=>cutoffCertificate(b,0n),()=>boundaryCertificate(b,-1n),()=>uvRange(Q(8n),Q(7n),Q(0n)),()=>geometryAudit([1,4,4]),()=>geometryAudit([4,4,4],[0,0]),()=>binaryInput(Q(1n,2n),[[Q(1n),Q(1n)]]),()=>binaryBoundaryAudit(Q(2n),11)].every(fn=>{try{fn();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));
