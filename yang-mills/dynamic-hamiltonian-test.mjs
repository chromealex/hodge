import {Q,add,sub,mul,div,cmp,pow,neg,min,max,abs,serialize} from "./two-plaquettes.mjs";
import { rat, nonnegative, positive, integer, shapeCheck, spectrumCertificate, verifySpectrum, eliminationBudget, verifyElimination, firstBand, verifyBand, plaquetteParityAudit, sum, eye, plus, minus, scale, mm, block, norm, diag, equalMatrix, inv, det, finiteAudit, toy } from "./dynamic-hamiltonian.mjs";

function runTests(){
 let passed=0;const T=(name,fn)=>{if(!fn())throw Error(name);passed++},eq=(x,y)=>cmp(x,y)===0,k=Q(1n),S=[6n,6n,6n];
 T("exact free physical gaps for all small tori",()=>[2n,3n,4n,6n].every(n=>{const c=spectrumCertificate(k,Q(0n),[n,n,n]);return eq(c.physicalGapLower,Q(3n*(n<4n?n:4n),2n))}));
 T("improved lower throughout Stage45 disk",()=>{const c=spectrumCertificate(k,Q(23n,1000n),S);return c.certified&&cmp(c.physicalGapLower,Q(3n))>0&&cmp(c.physicalGapLower,c.vacuum.hamiltonianGapLower)>0&&verifySpectrum(k,Q(23n,1000n),S,c)});
 T("strict vacuum radius respected",()=>!spectrumCertificate(k,Q(3n,128n),S).certified);
 T("scaling fixed dimensionless coupling",()=>{const a=spectrumCertificate(k,Q(1n,100n),S),b=spectrumCertificate(Q(2n),Q(1n,200n),S);return eq(a.driftRelativeBound,b.driftRelativeBound)&&eq(a.physicalGapLower,mul(Q(2n),b.physicalGapLower))});
 T("exact free plaquette band rank",()=>{const c=firstBand(k,Q(0n),S);return c.certified&&c.rank===648n&&eq(c.bandPhysicalLower,Q(6n))&&eq(c.bandPhysicalUpper,Q(6n))&&eq(c.nextPhysicalEnergyLower,Q(9n))&&verifyBand(k,Q(0n),S,c)});
 T("strict band threshold and winding restriction",()=>firstBand(k,Q(149n,10000n),S).certified&&!firstBand(k,Q(3n,200n),S).certified&&!firstBand(k,Q(0n),[5n,6n,6n]).certified);
 T("first-order cancellation improves small t",()=>{const c=firstBand(k,Q(1n,1000n),S);return c.certified&&c.firstOrderRetainedDriftZero&&cmp(c.bandHalfWidthUpper,mul(Q(12n),c.spectrum.driftRelativeBound))<0});
 T("quadratic half-width scaling",()=>{const a=firstBand(k,Q(1n,10000n),S),b=firstBand(k,Q(1n,20000n),S);return cmp(a.bandHalfWidthUpper,mul(Q(4n),b.bandHalfWidthUpper))>0&&cmp(a.bandHalfWidthUpper,mul(Q(5n),b.bandHalfWidthUpper))<0});
 T("first band lies below remaining spectrum",()=>{const c=firstBand(k,Q(1n,100n),S);return cmp(c.bandPhysicalUpper,c.nextPhysicalEnergyLower)<0&&cmp(c.bandPhysicalLower,c.spectrum.physicalGapLower)>=0});
 T("symbolic band rank at enormous extent",()=>firstBand(k,Q(0n),[10n**20n,10n**20n,10n**20n]).rank===3n*10n**60n);
 T("actual periodic plaquette incidence and parity",()=>{const c=plaquetteParityAudit([6,6,6]);return c.verified&&c.maxOverlap===1&&c.minNonzeroParity===6&&c.rank===648});
 T("exact complement and Schur budget",()=>{const c=eliminationBudget(Q(1n,10n),Q(12n),Q(18n),Q(12n),2);return eq(c.neumannRatioUpper,Q(3n,10n))&&eq(c.energyWeightedResolventUpper,Q(30n,7n))&&eq(c.schurMemoryNormUpper,Q(18n,35n))&&verifyElimination(Q(1n,10n),Q(12n),Q(18n),Q(12n),c)});
 T("complement strict invertibility threshold",()=>!eliminationBudget(Q(1n,4n),Q(12n),Q(20n),Q(15n)).certified);
 T("Neumann tail decays with exact order",()=>{const a=eliminationBudget(Q(1n,10n),Q(12n),Q(18n),Q(12n),1),b=eliminationBudget(Q(1n,10n),Q(12n),Q(18n),Q(12n),2);return eq(b.schurTailUpper,mul(a.schurTailUpper,a.neumannRatioUpper))});
 T("free zero memory including zero terms",()=>eq(eliminationBudget(Q(0n),Q(12n),Q(18n),Q(12n),0).schurTailUpper,Q(0n)));
 T("nonsymmetric exact root and lift",()=>{const c=toy();return c.verified&&eq(c.effectiveDeterminant,Q(0n))&&eq(c.determinant,Q(0n))&&eq(c.lift[0][0],Q(-1n,10n))});
 T("genuinely nonzero Neumann memory remainder",()=>{const c=finiteAudit([Q(12n),Q(18n)],[[Q(0n),Q(1n)],[Q(1n),Q(1n)]],1,Q(12n),Q(1n,8n),2);return c.verified&&c.error[0]>0n&&cmp(c.error,c.budget.schurTailUpper)<=0});
 T("zero-order tail bounds entire memory",()=>{const c=toy(0);return c.verified&&eq(c.error,norm(c.memory))});
 T("false relative norm rejected",()=>{try{finiteAudit([Q(12n),Q(18n)],[[Q(0n),Q(3n)],[Q(1n),Q(0n)]],1,Q(12n),Q(1n,10n));return false}catch{return true}});
 T("two retained and two high labels",()=>finiteAudit([12n,12n,18n,24n].map(n=>Q(n)),[[0n,0n,1n,0n],[0n,0n,0n,1n],[1n,1n,1n,1n],[0n,1n,1n,1n]].map(r=>r.map(x=>Q(x,4n))),2,Q(12n),Q(1n,8n),6).verified);
 T("tampering with proof flags rejected",()=>{const c=firstBand(k,Q(0n),S);c.fullSpatialRGCertified=true;if(verifyBand(k,Q(0n),S,c))return false;const a=spectrumCertificate(k,Q(0n),S);a.weakSpatialCouplingGapCertified=true;return !verifySpectrum(k,Q(0n),S,a)});
 T("invalid input rejected",()=>[()=>spectrumCertificate(Q(0n),Q(0n),S),()=>spectrumCertificate(k,Q(0n),[1n,2n,3n]),()=>firstBand(k,Q(0n),S,-1),()=>eliminationBudget(Q(1n),Q(1n),Q(2n),Q(0n)),()=>eliminationBudget(Q(0n),Q(2n),Q(1n),Q(0n)),()=>plaquetteParityAudit([4,4,4]),()=>finiteAudit([Q(12n)],[],1,Q(0n),Q(0n))].every(fn=>{try{fn();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));
