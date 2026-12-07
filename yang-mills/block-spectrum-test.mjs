import { Q, add, sub, mul, div, cmp, pow, neg, min, max, serialize } from "./two-plaquettes.mjs";
import { rat, nonnegative, positive, unit, strictUnit, integer, precision, floorQ, ceilQ, round, dyadic, powerUpper, relativeDeficits, blockBridge, verifyBridge, blockPlan, verifyPlan, knownGapBlock, strongBlock, uvBlock, verifyUV, sum, eye, transpose, mm, plus, minus, times, equalMatrix, weighted, centeredGram, matrixPower, normAudit, endpointAudit, binaryExact, binaryNoisy, negativeToy } from "./block-spectrum.mjs";

function runTests(){
 let passed=0;const T=(name,fn)=>{if(!fn())throw Error(name);passed++},eq=(a,b)=>cmp(a,b)===0;
 T("relative gap interval and negative spectrum budget",()=>{const c=relativeDeficits(Q(1n,10n),Q(1n,2n));return eq(c.referenceUpperGapLower,Q(5n,11n))&&eq(c.referenceCenteredNormUpper,Q(6n,11n))});
 T("relative inverse bridge exact rational",()=>{const c=blockBridge(Q(1n,4n),Q(1n,2n),3n,5n,Q(1n,20n));return eq(c.exactCoarseGapLower,Q(3n,32n))&&eq(c.physicalGapLower,Q(3n,8n))&&eq(c.physicalSpanUpper,Q(1n))&&verifyBridge(Q(1n,4n),Q(1n,2n),3n,5n,Q(1n,20n),c)});
 T("one correlation gives no certificate",()=>!blockBridge(Q(0n),Q(1n),1n,1n).certified);
 T("power zero and zero base",()=>eq(powerUpper(Q(0n),0n).upper,Q(1n))&&eq(powerUpper(Q(0n),100n).upper,Q(0n)));
 T("symbolic power remains outward",()=>{const p=powerUpper(Q(1n,2n),10n**20n);return !p.exact&&eq(p.upper,Q(1n,1n<<64n))&&p.decayExponent===5n*10n**19n});
 T("known strong bound gives nontrivial separated block norm",()=>{const c=strongBlock(Q(1n,10n),Q(1n,16n),3n,10n);return c.certified&&eq(c.r,Q(1n,4n))&&cmp(c.blockCorrelationUpper,Q(1n,2n))<0&&!c.conditionalOnFineRatio});
 T("no enlarged strong coupling range",()=>!strongBlock(Q(1n,7n),Q(1n,16n),2n,10n).certified);
 T("one step cannot be certified contractive by factorization",()=>eq(knownGapBlock(Q(1n,2n),Q(0n),1n,4n).blockCorrelationUpper,Q(1n)));
 T("separator plan reused without accumulation budget",()=>{const c=blockPlan(Q(1n,2n),1n,3n,12n);return c.separator.separatorBonds===65n&&eq(c.b,Q(1n,16384n))&&verifyPlan(Q(1n,2n),1n,3n,12n,c)});
 T("huge beta symbolic separator",()=>{const c=blockPlan(Q(10n**20n),1n,10n**20n,5000n);return c.separator.separatorBonds===null&&eq(c.b,Q(1n,1n<<64n))&&!c.actualWeakCouplingGapCertified});
 T("one-component conditional UV and bounded span",()=>{const c=uvBlock(Q(8n),Q(1000n),Q(1n),1n,Q(1n,2n));return c.certified&&c.twoBlocksFitCertified&&c.vanishingWidthAsymptotically&&cmp(c.conditionalGapLower,Q(49n,100n))>0&&verifyUV(Q(8n),Q(1000n),Q(1n),1n,Q(1n,2n),Q(1n),40n,Q(1n),c)});
 T("two-component sufficient scale fails",()=>{const c=uvBlock(Q(8n),Q(1000n),Q(1n),2n,Q(1n,2n));return !c.twoBlocksFitCertified&&!c.vanishingWidthAsymptotically&&c.conditionalGapLower===null});
 T("unproved UV remainder fails honestly",()=>!uvBlock(Q(8n),Q(10n),Q(1000n),1n,Q(1n,2n)).certified);
 T("exact shared-slice reference operator",()=>{const c=binaryExact(Q(3n,4n));return c.formVerified&&c.powersVerified&&equalMatrix(c.endpointOperator,c.exact)&&normAudit(c.blockOperator,c.blockMarginal,Q(1n))&&!normAudit(c.blockOperator,c.blockMarginal,Q(999n,1000n))});
 T("fully observed exact lagged norm",()=>{const c=binaryExact(Q(3n,4n)),K2=matrixPower(c.blockOperator,2n);return normAudit(K2,c.blockMarginal,Q(3n,4n))&&!normAudit(K2,c.blockMarginal,Q(7n,10n))});
 T("two-sided norm sandwich verified on nonreversible overlapping blocks",()=>{const c=binaryExact(Q(1n,2n)),ell=3n;return normAudit(matrixPower(c.blockOperator,ell),c.blockMarginal,Q(1n,4n))&&normAudit(matrixPower(c.endpointOperator,ell+1n),c.endpointMarginal,Q(1n,4n))&&!normAudit(matrixPower(c.blockOperator,ell),c.blockMarginal,Q(1n,5n))});
 T("noisy endpoint posterior and relative form checks",()=>{const c=binaryNoisy(Q(1n,2n),Q(1n,4n));return c.formVerified&&c.powersVerified&&c.adjoints&&c.reflected&&c.posteriorDeficit.some(row=>row.some(v=>v[0]!==0n))});
 T("negative endpoint spectrum allowed despite positive original",()=>{const c=negativeToy();return eq(sub(c.exact[0][0],c.exact[0][1]),Q(1n,8n))&&eq(sub(c.endpointOperator[0][0],c.endpointOperator[0][1]),Q(-1n,16n))&&c.formVerified&&c.powersVerified});
 T("false conditional bound rejected",()=>{const t=[[Q(3n),Q(1n)],[Q(1n),Q(3n)]];try{endpointAudit([t],[0],Q(1n,4n));return false}catch{return true}});
 T("finite inverse bridge implies original gap",()=>{const c=negativeToy(),q=Q(1n,16n),w=blockBridge(Q(1n,5n),q,1n,1n);return normAudit(c.blockOperator,c.blockMarginal,q)&&cmp(w.exactCoarseGapLower,Q(7n,8n))<=0});
 T("tampered flags rejected",()=>{const a=blockBridge(Q(0n),Q(1n,2n),2n,2n);a.actualWeakCouplingGapCertified=true;if(verifyBridge(Q(0n),Q(1n,2n),2n,2n,Q(1n),a))return false;const b=blockPlan(Q(1n,2n),1n,3n);b.b=Q(0n);return !verifyPlan(Q(1n,2n),1n,3n,40n,b)});
 T("invalid inputs and reflection rejected",()=>[()=>blockBridge(Q(1n),Q(0n),1n,1n),()=>blockBridge(Q(0n),Q(2n),1n,1n),()=>blockBridge(Q(0n),Q(0n),0n,1n),()=>powerUpper(Q(1n,2n),-1n),()=>uvBlock(Q(8n),Q(7n),Q(0n),1n,Q(1n,2n)),()=>binaryNoisy(Q(1n,2n),Q(3n,4n)),()=>endpointAudit([[[Q(1n),Q(2n)],[Q(1n),Q(1n)]]],[0],Q(1n,2n))].every(fn=>{try{fn();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));
