import { Q, add, sub, mul, div, cmp, pow, min, expUpper, serialize } from "./two-plaquettes.mjs";
import { lattice, shift, edge, plaquetteEdges } from "./lattice.mjs";
import {geometry,patch} from "./blocking.mjs";
import { preset, certificate, verify, scaleBound, summedScaleBound, pathAddresses, composedAddresses, markedSupportAudit, geometryMarkAudit } from "./multiscale.mjs";

function runTests(){
 let passed=0;const t=(n,f)=>{if(!f())throw Error(n);passed++},eq=(a,b)=>cmp(a,b)===0,num=a=>Number(a[0]*1000000000000n/a[1])/1e12;
 t("strict common disk for all scales >=2",()=>{const c=certificate(1n,20000n);return c.certified&&verify(1n,20000n,c)&&cmp(c.markDecay,Q(1n))<0&&cmp(c.faceTreeUpper,c.params.F)<0&&cmp(c.faceKPUpper,c.params.a)<0&&cmp(c.pathKPPerLinkUpper,c.params.ap)<0});
 t("alternative minimum scales have exact larger certified disks",()=>[[4,1n,1250n],[8,1n,500n],[16,1n,400n]].every(([B,p,q])=>{const c=certificate(p,q,B,5n,4n);return c.certified&&verify(p,q,c)}));
 t("strict failure is not global gap closure",()=>{const c=certificate(1n,1000n);return !c.certified&&!c.physicalGapCertified&&!c.continuumCertified});
 t("exact dyadic oscillation at b=2,4,8",()=>{const c=certificate(1n,20000n),s=[1,2,3].map(k=>scaleBound(c,k));return eq(s[0].oscillationRationalUpper,Q(1n,32n))&&eq(s[1].oscillationRationalUpper,Q(1n,4096n))&&eq(s[2].oscillationRationalUpper,Q(1n,134217728n))});
 t("conditional TV is at most quarter oscillation",()=>{const c=certificate(1n,20000n),s=scaleBound(c,2);return eq(s.singleLinkConditionalTVUpper,Q(1n,16384n))});
 t("tail uses maximum of cutoff and structural minimum",()=>{const c=certificate(1n,20000n),a=scaleBound(c,3,10n),b=scaleBound(c,3,30n);return a.exponent===28n&&b.exponent===30n&&eq(b.oscillationRationalUpper,div(a.oscillationRationalUpper,Q(4n)))});
 t("cutoff cannot improve full conditional Haar bound",()=>{const c=certificate(1n,20000n),a=scaleBound(c,3),b=scaleBound(c,3,30n);return eq(a.singleLinkConditionalTVUpper,b.singleLinkConditionalTVUpper)&&eq(a.fullOscillationRationalUpper,b.fullOscillationRationalUpper)&&eq(b.tailConditionalTVUpper,div(a.tailConditionalTVUpper,Q(4n)))&&b.haarTVExponent===28n&&b.tailTVExponent===30n});
 t("huge scale symbolic without huge denominator",()=>{const s=scaleBound(certificate(1n,20000n),1024);return s.B===2n**1024n&&s.exponent===4n*(s.B-1n)&&s.oscillationRationalUpper===null});
 t("sum bound exact",()=>{const c=certificate(1n,20000n),s=summedScaleBound(c,1);return s.certified&&eq(s.ratioUpper,Q(1n,128n))&&eq(s.sumUpper,Q(4n,127n))});
 t("minimum scale requirement enforced",()=>{const c=certificate(1n,1250n,4,5n,4n);try{scaleBound(c,1);return false}catch{return true}});
 t("direct blocking path composition including seams",()=>{const shape=[5,6,7,8];for(const [a,b] of [[2,2],[2,4],[4,2],[3,5]])for(let mu=0;mu<4;mu++)for(const X of [[0,0,0,0],[4,5,6,7],[1,2,3,4]])if(JSON.stringify(pathAddresses(shape,a*b,X,mu))!==JSON.stringify(composedAddresses(shape,a,b,X,mu)))return false;return true});
 const G=geometry([5,5,5,5],2),H=geometry([5,5,5,5],3);
 t("fine face group geometry b=2,3",()=>[G,H].every(g=>{const a=geometryMarkAudit(g);return a.maxMarks===2&&a.interiorShares===0&&a.repeatedPathFaces===0&&a.eachPathTouchesAtMost6B}));
 const p2=patch(G),p3=patch(H);
 function marks(g){return plaquetteEdges(g.coarse,0,0,1)}
 t("full marked square disk satisfies necessary conditions",()=>[[G,p2],[H,p3]].every(([g,f])=>{const a=markedSupportAudit(g,f,marks(g));return a.completePathCoverage&&a.noLeaves&&a.necessaryNonzeroCondition&&a.minimumFacesByCoverage===4*(g.b-1)}));
 t("proper subsets of b=2 disk lose complete path coverage",()=>Array.from({length:15},(_,i)=>i).every(mask=>markedSupportAudit(G,p2.filter((_,i)=>mask&(1<<i)),marks(G)).exactZeroByPathOrLeaf));
 t("full coverage of a single mark still vanishes by gauge leaf",()=>{const a=markedSupportAudit(G,p2,[marks(G)[0]]);return a.completePathCoverage&&!a.noLeaves&&a.exactZeroByPathOrLeaf});
 t("large-radius fail and insufficient exponential order",()=>!certificate(100n,1n).certified&&!certificate(1n,10n,2,2n,1n,1).certified);
 t("tampering with proof budget rejected",()=>{const c=certificate(1n,20000n);c.faceKPUpper=Q(0n);return !verify(1n,20000n,c)});
 t("tampering continuum claim rejected",()=>{const c=certificate(1n,20000n);c.continuumCertified=true;return !verify(1n,20000n,c)});
 t("invalid inputs rejected",()=>[()=>certificate(0n,1n),()=>certificate(1n,0n),()=>certificate(1n,20000n,3),()=>certificate(1n,20000n,2,1n,1n),()=>scaleBound(certificate(1n,20000n),0),()=>scaleBound(certificate(1n,20000n),2,-1n),()=>pathAddresses([5,5,5,5],2,[5,0,0,0],0),()=>markedSupportAudit(G,[p2[0],p2[0]],marks(G))].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));
