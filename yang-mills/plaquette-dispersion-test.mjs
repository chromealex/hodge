import {Q,add,sub,mul,div,cmp,pow,neg,min,max,abs,J,serialize} from "./two-plaquettes.mjs";
import {vacuumCertificate} from "./vacuum-renormalization.mjs";
import { rat, nonnegative, positive, shapeCheck, params, sum, coefficients, diagonalAtVolume, transpose, mm, mv, same, symbol, localTail, verifyLocal, dispersion, verifyDispersion, geometryAudit, pairHaar, selfHaar } from "./plaquette-dispersion.mjs";

function runTests(){
 let passed=0;const T=(name,f)=>{if(!f())throw Error(name);passed++},eq=(x,y)=>cmp(x,y)===0,k=Q(1n),shape=[6n,6n,6n],P=params(),R=P.diskT;
 T("analytic disk relative drift and memory arithmetic",()=>{const v=vacuumCertificate(k,R);return eq(v.rhoUpper,P.rhoAtDisk)&&eq(div(v.rhoUpper,Q(2n)),P.epsilonAtDisk)&&eq(add(mul(Q(12n),P.epsilonAtDisk),div(mul(Q(12n),pow(P.epsilonAtDisk,2)),Q(1n,8n))),Q(3n))});
 T("self trace Haar moment",()=>{const c=selfHaar();return c.verified&&eq(c.totalNormSquared,Q(1n,2n))});
 T("adjacent exact quaternion projections",()=>{const c=pairHaar();return c.verified&&eq(c.sharedZeroNormSquared,Q(1n,16n))&&eq(c.sharedTwoOrDisjointNormSquared,Q(3n,16n))});
 T("disjoint product Haar norm",()=>{const c=pairHaar("disjoint");return c.verified&&eq(c.totalNormSquared,Q(1n,4n))});
 T("second order denominators and vacuum cancellation",()=>{const c=coefficients();return eq(c.self,Q(1n,30n))&&eq(c.adj,Q(-2n,21n))&&eq(c.disjointHopping,Q(0n))&&eq(c.hopping,P.adjacent)&&eq(c.diagonal,P.diagonal)});
 T("extensive vacuum cancellation for arbitrary volume",()=>[13n,648n,10n**40n].every(n=>eq(diagonalAtVolume(n),P.diagonal)));
 T("kinetic symbol zero momentum",()=>{const A=symbol([Q(2n),Q(2n),Q(2n)]).quadraticSymbol;return same(mv(A,[k,k,k]),Array(3).fill(Q(-71n,420n)))&&same(mv(A,[k,Q(-1n),Q(0n)]),[P.diagonal,neg(P.diagonal),Q(0n)])});
 T("corner momentum flat triplet",()=>{const A=symbol([Q(0n),Q(0n),Q(0n)]).quadraticSymbol;return A.every((r,i)=>r.every((v,j)=>eq(v,i===j?P.symbolConstant:Q(0n))))});
 T("mixed momentum exact eigenvectors",()=>{const A=symbol([Q(0n),Q(2n),Q(2n)]).quadraticSymbol,b=Q(-31n,420n);return same(mv(A,[k,k,Q(0n)]),[b,b,Q(0n)])&&same(mv(A,[Q(0n),Q(0n),k]),[Q(0n),Q(0n),b])&&same(mv(A,[k,Q(-1n),Q(0n)]),[P.symbolConstant,neg(P.symbolConstant),Q(0n)])});
 T("actual periodic incidence sign flip",()=>{const a=geometryAudit([6,6,6]),b=geometryAudit([7,6,6]);return a.degree===12&&a.verified&&a.allPlaquetteSignFlipVerified&&!b.allPlaquetteSignFlipVerified});
 T("degree and plaquette count on rectangular even torus",()=>{const c=geometryAudit([6,8,10]);return c.verified&&c.plaquettes===1440&&c.allPlaquetteSignFlipVerified});
 T("distance mask even order and general order",()=>{const a=localTail(div(R,Q(2n)),shape,7),b=localTail(div(R,Q(2n)),[7n,6n,6n],7);return a.firstPossibleOmittedOrder===8&&b.firstPossibleOmittedOrder===7&&eq(a.discardedColumnNormUpper,Q(3n,256n))&&verifyLocal(div(R,Q(2n)),shape,a)});
 T("distance error at free coupling and outside disk",()=>eq(localTail(Q(0n),shape,64).discardedColumnNormUpper,Q(0n))&&!localTail(mul(Q(2n),R),shape).certified);
 T("free three branches per momentum and exact gap",()=>{const c=dispersion(k,Q(0n),shape);return c.certified&&c.bandRank===648n&&c.momentumRank===3&&eq(c.orderedBranchErrorUpper,Q(0n))&&same(c.physicalGapInterval,[Q(6n),Q(6n)])&&verifyDispersion(k,Q(0n),shape,c)});
 T("strict contour margin throughout certificate interval",()=>[1n,2n,4n,8n,64n].every(n=>{const t=div(R,Q(4n*n));return [shape,[7n,6n,6n]].every(s=>{const c=dispersion(k,t,s);return c.certified&&cmp(add(mul(P.quadraticNormUpper,pow(t,2)),c.contourRadius),c.complexEnergyWindowRadius)<0})}));
 T("quartic remainder on even torus",()=>{const a=dispersion(k,div(R,Q(64n)),shape),b=dispersion(k,div(R,Q(128n)),shape);return a.firstOmittedTaylorOrder===4&&cmp(a.coefficientColumnErrorUpper,mul(Q(16n),b.coefficientColumnErrorUpper))>=0&&cmp(a.coefficientColumnErrorUpper,mul(Q(17n),b.coefficientColumnErrorUpper))<0});
 T("cubic remainder on odd torus",()=>{const s=[7n,6n,6n],a=dispersion(k,div(R,Q(64n)),s),b=dispersion(k,div(R,Q(128n)),s);return a.firstOmittedTaylorOrder===3&&cmp(a.coefficientColumnErrorUpper,mul(Q(8n),b.coefficientColumnErrorUpper))>=0&&cmp(a.coefficientColumnErrorUpper,mul(Q(9n),b.coefficientColumnErrorUpper))<0});
 T("nontrivial mass decrease at sufficiently small coupling",()=>{const c=dispersion(k,Q(1n,10000000n),shape);return c.certified&&cmp(c.physicalGapInterval[1],Q(6n))<0&&cmp(c.physicalGapInterval[0],c.physicalGapInterval[1])<=0});
 T("same dimensionless coupling scales energies",()=>{const a=dispersion(k,Q(1n,100000n),shape),b=dispersion(Q(2n),Q(1n,200000n),shape);return eq(a.coefficientColumnErrorUpper,b.coefficientColumnErrorUpper)&&same(a.physicalGapInterval,b.physicalGapInterval.map(v=>mul(Q(2n),v)))});
 T("outside contour range not extrapolated",()=>!dispersion(k,div(R,Q(2n)),shape).certified);
 T("very large symbolic rank no lattice allocation",()=>dispersion(k,Q(0n),[10n**30n,10n**30n,10n**30n]).bandRank===3n*10n**90n);
 T("tampering rejected",()=>{const a=dispersion(k,Q(0n),shape);a.fullSpatialRGCertified=true;if(verifyDispersion(k,Q(0n),shape,a))return false;const b=localTail(R,shape);b.discardedColumnNormUpper=Q(0n);return !verifyLocal(R,shape,b)});
 T("invalid inputs rejected",()=>[()=>dispersion(Q(0n),Q(0n),shape),()=>dispersion(k,Q(-1n),shape),()=>dispersion(k,Q(0n),[5n,6n,6n]),()=>localTail(R,shape,-1),()=>symbol([Q(3n),Q(0n),Q(0n)]),()=>diagonalAtVolume(12n),()=>pairHaar("bad"),()=>geometryAudit([5,6,6])].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));
