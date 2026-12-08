import {Q,cmp,sub,div} from "./two-plaquettes.mjs";
import {rat,nn,geometry,factorial,coefficient,enclosure,localInterval,nearOne,mulQuat,conj,sheetAudit,verify} from "./twist-leading-coefficient.mjs";
function runTests(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++},eq=(x,y)=>cmp(x,y)===0,o=Q(1n),z=Q(0n);
 T("geometry",()=>geometry(3n,1n).A===9n&&geometry(3n,1n).P===486n);
 T("three twist orientations",()=>geometry(4n,7n).minimalSheets===48n);
 T("exact coefficient",()=>eq(coefficient(3n,1n).leadingCoefficient,Q(18n,4n**9n)));
 T("symbolic large lattice",()=>coefficient(100n,1n).leadingCoefficient===null);
 T("zero beta",()=>eq(enclosure(3n,1n,z).ratioLower,o));
 T("factorial",()=>factorial(10n)===3628800n);
 T("local derivative",()=>localInterval(3n,1n).strictMonotonicityOnOpenInterval);
 T("small beta enclosure",()=>{const c=localInterval(3n,1n),e=enclosure(3n,1n,c.betaMax);return cmp(e.deficitLower,z)>0&&cmp(e.deficitLower,e.deficitUpper)<0&&verify(3n,1n,c.betaMax,e)});
 T("derivative at smaller beta",()=>enclosure(3n,3n,div(localInterval(3n,3n).betaMax,Q(10n))).strictlyIncreasingCertified);
 T("near one local root",()=>{const c=localInterval(3n,1n),s=nearOne(3n,1n,sub(o,div(c.deficitAtEndpointLower,Q(2n))));return s.uniqueLocalRootCertified&&!s.globalUniquenessCertified&&cmp(s.betaPowerLower,s.betaPowerUpper)<0});
 T("ordinary target not certified",()=>!nearOne(3n,1n,Q(1n,2n)).uniqueLocalRootCertified);
 T("sheet exact Haar",()=>sheetAudit().verified);
 T("tampering rejected",()=>{const c=enclosure(3n,1n,z);c.fullYangMillsGapCertified=true;return !verify(3n,1n,z,c)});
 T("invalid",()=>[()=>geometry(2n,1n),()=>geometry(3n,0n),()=>enclosure(3n,1n,o),()=>nearOne(3n,1n,o),()=>factorial(-1n)].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed:n}}
console.log(JSON.stringify(runTests()));
