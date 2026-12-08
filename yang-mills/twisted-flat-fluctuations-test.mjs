import {Q,cmp} from "./two-plaquettes.mjs";
import {shapeCheck,twistCheck,shifts,dimensions,laplaceBudget,rankMod,geometry,signedComplex,detBareiss,determinantAudit,holonomyAudit,traceRatioBound} from "./twisted-flat-fluctuations.mjs";
function runTests(){
 let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++},eq=(x,y)=>cmp(x,y)===0,s=[2n,2n,2n,3n];
 T("nonzero twist shifts",()=>shifts(5n).join(",")==="8,5,13");
 T("all nonzero colors twisted",()=>Array.from({length:7},(_,i)=>shifts(BigInt(i+1))).every(m=>m.every(x=>x>0n)));
 T("rank twisted",()=>dimensions(s,5n).hessianRank===216n);
 T("rank regular",()=>dimensions(s,0n,true).hessianRank===213n&&dimensions(s,0n,true).harmonicDimension===4n);
 T("central rank",()=>dimensions(s,0n).hessianRank===207n&&dimensions(s,0n).harmonicDimension===12n);
 T("twisted gauge orbit",()=>dimensions(s,1n).zeroDimension===72n);
 T("normal gap lower",()=>eq(dimensions(s,1n).twistedNormalGapLower,Q(4n,9n)));
 T("fixed volume Laplace ratio",()=>eq(laplaceBudget(s,7n).ratioDecayPower,Q(3n,2n)));
 T("volume dependence flagged",()=>!laplaceBudget(s,1n).constantsUniformInVolume);
 T("untwisted signed complex",()=>signedComplex([2,2,2,2],0n).harmonicDimension===4);
 T("antiperiodic signed complex",()=>signedComplex([2,2,2,2],8n).harmonicDimension===0);
 T("mixed twists rectangular",()=>signedComplex([2,2,2,3],13n).verified);
 T("exact determinant temporal twist",()=>determinantAudit(8n).verified);
 T("exact determinant all twists",()=>eq(Q(determinantAudit(15n).determinant),Q(8n**16n)));
 T("determinant different axes",()=>determinantAudit(5n).verified);
 T("all seven canonical twists",()=>Array.from({length:7},(_,i)=>holonomyAudit(BigInt(i+1))).every(x=>x.verified));
 T("all twist ratios zero implies sector traces equal",()=>traceRatioBound(Array(7).fill(Q(0n))).every(x=>eq(x.sectorRatioLower,Q(1n))));
 T("four negative twist characters",()=>traceRatioBound(Array(7).fill(Q(1n,100n))).every(x=>eq(x.sectorRatioLower,Q(23n,25n))));
 T("invalid inputs",()=>[()=>dimensions([1n,2n,2n,2n],1n),()=>dimensions(s,1n,true),()=>laplaceBudget(s,0n),()=>signedComplex([2,2,2,2],16n),()=>determinantAudit(0n),()=>traceRatioBound([])].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed:n}
}
console.log(JSON.stringify(runTests()));
