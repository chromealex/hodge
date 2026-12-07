import {Q,add,sub,mul,div,cmp,pow,neg,min,max,abs,isqrt,serialize} from "./two-plaquettes.mjs";
import {vacuumCertificate} from "./vacuum-renormalization.mjs";
import { rat, nonnegative, shapeCheck, ranks, pairSectors, threshold, bands, verifyBands, params, sixSubbands, verifySix, key, coords, lex, plus, minus, directions, spans, origin, cycles, edges, loopKey, cubeKey, loopType, loopFrom, flips, haarLoops, geometryAudit, square, resonanceAudit } from "./multi-excitation.mjs";

function runTests(){
 let passed=0;const T=(name,f)=>{if(!f())throw Error(name);passed++},eq=(x,y)=>cmp(x,y)===0,k=Q(1n),S=[10n,10n,10n],p=params(),geo=geometryAudit();
 T("free loop template enumeration",()=>geo.hist[4].count===3&&geo.hist[6].count===22&&geo.hist[8].count===207);
 T("eight loop bounding-box classification",()=>Object.entries({"0,1,3":6,"0,2,2":15,"1,1,2":180,"1,1,1":6}).every(([k,v])=>geo.hist[8].spans[k]===v));
 T("all six loop transitions and Haar coefficients",()=>geo.verified&&geo.verifiedDirectedFlips===48&&eq(geo.firstOrderHopping,Q(-1n,2n)));
 T("cube bipartite Gram",()=>geo.gram.every((r,i)=>r.every((v,j)=>v===(i===j?6:2)))&&geo.incidence.every(r=>r.reduce((a,b)=>a+b,0)===2));
 T("resonant two-plaquette mixing",()=>{const r=resonanceAudit();return r.verified&&eq(r.haarNormalizedTraceIntegral,Q(1n,64n))&&eq(r.dimensionlessFirstOrderMatrixElement,Q(-1n,4n))});
 T("free pair norm decomposition",()=>["adjacent","disjoint","self"].every(k=>{const c=pairSectors(k),n=c.components.reduce((s,v)=>add(s,v.weight),Q(0n)),E=c.components.reduce((s,v)=>add(s,mul(Q(BigInt(v.casimir)),v.weight)),Q(0n));return eq(n,c.norm)&&eq(div(E,n),c.meanCasimir)}));
 T("exact ranks on even torus",()=>{const r=ranks(S);return r.onePlaquette===3000n&&r.sixTotal===22000n&&r.thetaTotal===18000n&&r.eightTotal===4717500n&&r.nextFreeCasimir===28n});
 T("odd extent conservative next threshold",()=>ranks([9n,10n,10n]).nextFreeCasimir===27n);
 T("threshold conversion",()=>eq(threshold(Q(1n,7n)),Q(9n,784n))&&eq(threshold(Q(1n,25n)),Q(9n,2500n))&&eq(threshold(Q(1n,27n)),Q(13n,3888n)));
 T("all free clusters exact",()=>{const c=bands(k,Q(0n),S);return c.allFourIsolated&&c.bands.every(b=>eq(b.physicalInterval[0],Q(b.casimir,2n))&&eq(b.physicalInterval[0],b.physicalInterval[1]))&&eq(c.twoPlaquetteEnergySeparationLower,Q(3n))&&verifyBands(k,Q(0n),S,c)});
 T("strict all four isolation region",()=>bands(k,Q(1n,400n),S).allFourIsolated&&!bands(k,Q(13n,3888n),S).allFourIsolated);
 T("six band below twice first gap",()=>bands(k,Q(1n,100n),S).sixBandBelowTwiceFirstGapCertified&&!bands(k,Q(9n,784n),S).sixBandBelowTwiceFirstGapCertified);
 T("all ranks symbolic at large volume",()=>ranks([10n**20n,10n**20n,10n**20n]).eightTotal>10n**120n);
 T("analytic disk budget",()=>{const c=vacuumCertificate(k,p.diskT);return eq(c.rhoUpper,Q(1n,8n))&&eq(div(c.rhoUpper,Q(2n)),p.epsilonAtDisk)&&cmp(add(Q(18n,16n),Q(144n,256n)),Q(2n))<0});
 T("free subbands coincide with correct count",()=>{const c=sixSubbands(k,Q(0n),S);return c.certified&&!c.distinctSubbands&&c.subbands.reduce((s,r)=>s+r.rank,0n)===22000n&&c.subbands.every(r=>eq(r.physicalInterval[0],Q(9n)))&&verifySix(k,Q(0n),S,c)});
 T("strict separated subband margin",()=>{const c=sixSubbands(k,p.subbandProductUpper,S);return c.certified&&c.distinctSubbands&&cmp(c.dimensionlessRadius,div(c.t,Q(4n)))<0&&c.subbands.every((r,i,a)=>i===0||cmp(a[i-1].physicalInterval[1],r.physicalInterval[0])<0)});
 T("quadratic error scaling",()=>{const a=sixSubbands(k,p.subbandProductUpper,S),b=sixSubbands(k,div(p.subbandProductUpper,Q(2n)),S);return cmp(a.dimensionlessRadius,mul(Q(4n),b.dimensionlessRadius))>0&&cmp(a.dimensionlessRadius,mul(Q(5n),b.dimensionlessRadius))<0});
 T("outside subband range not extrapolated",()=>!sixSubbands(k,mul(Q(2n),p.subbandProductUpper),S).certified);
 T("physical unit scaling",()=>{const a=sixSubbands(k,p.subbandProductUpper,S),b=sixSubbands(Q(2n),div(p.subbandProductUpper,Q(2n)),S);return eq(a.dimensionlessRadius,b.dimensionlessRadius)&&eq(a.physicalRadius,mul(Q(2n),b.physicalRadius))});
 T("tampering rejected",()=>{const c=bands(k,Q(0n),S);c.fullSpatialRGCertified=true;if(verifyBands(k,Q(0n),S,c))return false;const b=sixSubbands(k,Q(0n),S);b.subbands[0].rank=0n;return !verifySix(k,Q(0n),S,b)});
 T("invalid input rejected",()=>[()=>ranks([8n,9n,9n]),()=>pairSectors("bad"),()=>threshold(Q(1n)),()=>bands(Q(0n),Q(1n),S),()=>sixSubbands(k,Q(-1n),S),()=>cycles(5),()=>haarLoops([square(0)])].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed}
}
console.log(JSON.stringify(runTests(),null,2));
