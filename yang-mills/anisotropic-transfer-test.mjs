import { Q, add, sub, mul, div, cmp, pow, neg, min, max, abs, serialize } from "./two-plaquettes.mjs";
import { rat, positive, nonnegative, integer, ceilQ, precision, weightedRow, weightedCertificate, verifyWeighted, damping, kineticBlock, anisotropic, verifyAnisotropic, hamiltonianCertificate, verifyHamiltonian, resolventTail, coverAudit, sum, mm, binaryBridgeAudit, kineticDiagnostic } from "./anisotropic-transfer.mjs";

function runTests(){
 let passed=0;const T=(name,fn)=>{if(!fn())throw Error(name);passed++},eq=(a,b)=>cmp(a,b)===0,b=Q(1n,5n);
 T("weighted isotropic grid witness",()=>{const c=weightedCertificate(b,b);return c.certified&&c.volumeUniformLatticeGapCertified&&cmp(c.witness.tiltedRowUpper,Q(1n))<0&&verifyWeighted(b,b,Q(1n),c)});
 T("weighted improves Stage 42 ratio",()=>{const c=weightedCertificate(b,b),old=div(b,sub(c.initial.sqrt12Lower,mul(Q(13n),b)));return cmp(c.ratioUpper,old)<0});
 T("weighted endpoint and failure",()=>weightedCertificate(Q(2474n,10000n),Q(2474n,10000n)).certified&&!weightedCertificate(Q(2475n,10000n),Q(2475n,10000n)).certified);
 T("anisotropic weighted criterion uses separate couplings",()=>weightedCertificate(Q(0n),Q(1n)).certified&&!weightedCertificate(Q(1n,4n),Q(1n)).certified);
 T("strict weighted temporal budget",()=>{const c=weightedRow(Q(0n),Q(1n),Q(1n,2n));return eq(c.spatialRowUpper,Q(0n))&&cmp(c.tiltedRowUpper,Q(1n))<0});
 T("kinetic tail exact rational",()=>{const c=kineticBlock(Q(1n));return c.ell===12n&&cmp(c.characterTailUpper,Q(1n,8n))<0&&eq(c.kernelLower,Q(7n,8n))});
 T("representation damping gives uniform kinetic scale",()=>[Q(1n),Q(5n,4n),Q(1000n),Q(10n**20n)].every(bt=>[1n,2n,100n,10n**10n].every(n=>cmp(mul(Q(kineticBlock(bt).ell),damping(bt,n)),Q(6n*n))>=0)));
 T("ceil kinetic length exact",()=>kineticBlock(Q(13n,10n)).ell===16n);
 T("finite block sufficient row and physical gap",()=>{const c=anisotropic(Q(1n,13312n),Q(1n));return c.certified&&c.blockLength===191n&&cmp(c.coarseConditionalMinorantLower,Q(1n,2n))>=0&&cmp(c.weightedRowUpper,Q(1n))<0&&eq(c.dimensionlessGapLower,Q(1n,382n))&&verifyAnisotropic(Q(1n,13312n),Q(1n),Q(1n),c)});
 T("local budget stronger than universal product condition",()=>{const c=anisotropic(Q(1n,12288n),Q(1n));return c.certified&&!c.universalProductCondition});
 T("large temporal beta at fixed Hamiltonian product",()=>{const bt=Q(10n**20n),a=div(Q(2n),bt),bs=div(Q(1n,13312n),bt),c=anisotropic(bs,bt,a);return c.certified&&c.blockLength>10n**20n&&eq(c.universalPhysicalGapLower,Q(1n,832n))&&cmp(c.physicalGapLower,c.universalPhysicalGapLower)>=0});
 T("no spatial coupling allowed",()=>anisotropic(Q(0n),Q(100n)).certified);
 T("failed block budget honest",()=>!anisotropic(Q(1n,100n),Q(1n)).certified);
 T("Hamiltonian time limit with actual sufficient budget",()=>{const c=hamiltonianCertificate(Q(2n),Q(1n,26624n));return c.certified&&eq(c.spatialVolumeUniformGapLower,Q(1n,832n))&&!c.fullSpacetimeContinuumCertified&&verifyHamiltonian(Q(2n),Q(1n,26624n),c)});
 T("Hamiltonian outside sufficient interval",()=>!hamiltonianCertificate(Q(1n),Q(1n,100n)).certified);
 T("free resolvent tail and high label limit",()=>{const c=resolventTail(Q(1000n),Q(2n),10n);return eq(c.limitOfEnergyLower,Q(30n))&&cmp(c.freeResolventTailUpper,c.limitOfTailUpper)>=0&&cmp(c.freeResolventTailUpper,Q(1n,20n))<0});
 T("free tail improves with cutoff",()=>cmp(resolventTail(Q(100n),Q(1n),20n).freeResolventTailUpper,resolventTail(Q(100n),Q(1n),10n).freeResolventTailUpper)<0);
 T("cyclic overlap normalization and response sums",()=>[1,2,7].every(ell=>coverAudit(ell,40*ell).verified));
 T("nonuniform binary bridge response",()=>binaryBridgeAudit(Q(3n,4n),Array.from({length:13},(_,i)=>[Q(BigInt(i+1)),Q(BigInt(2*i+1))]),3,1).verified);
 T("independent kinetic binary bridge exact",()=>{const c=binaryBridgeAudit(Q(0n),Array.from({length:9},(_,i)=>[Q(BigInt(i+1)),Q(2n)]),2);return eq(c.q,Q(0n))&&c.times.every(t=>eq(t.tv,Q(0n)))});
 T("fixed-label Laplace scaling diagnostic",()=>[1,2,4,8].every(n=>{const c=kineticDiagnostic(10000,n);return Math.abs(c.scaledDeficit/c.limit-1)<.01}));
 T("forged certificate rejected",()=>{const c=anisotropic(Q(0n),Q(1n));c.continuumCertified=true;if(verifyAnisotropic(Q(0n),Q(1n),Q(1n),c))return false;const d=weightedCertificate(b,b);d.ratioUpper=Q(0n);return !verifyWeighted(b,b,Q(1n),d)});
 T("invalid inputs rejected",()=>[()=>weightedCertificate(Q(-1n),Q(1n)),()=>weightedCertificate(Q(1n),Q(0n)),()=>weightedRow(Q(1n),Q(1n),Q(2n)),()=>kineticBlock(Q(1n,2n)),()=>anisotropic(Q(1n),Q(1n),Q(0n)),()=>hamiltonianCertificate(Q(0n),Q(1n)),()=>resolventTail(Q(1n),Q(1n),0n),()=>coverAudit(2,10),()=>binaryBridgeAudit(Q(1n),[[Q(1n),Q(1n)]],1),()=>kineticDiagnostic(0,1)].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));
