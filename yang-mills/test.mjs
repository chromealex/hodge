import { assert, close, qMul, qConj, qDot, rng, haar, lattice, shift, edge, field, plaquetteEdges, plaquette, plaquetteSum, wilsonAction, gaugeTransform, logTransfer, spatialIncidences, fixedVolumeBound, strongCouplingBound } from "./lattice.mjs";

function runTests(){
 const results=[];const test=(name,f)=>{f();results.push(name)};
 const I=[1,0,0,0],i=[0,1,0,0],j=[0,0,1,0],k=[0,0,0,1];
 test("quaternion algebra",()=>{assert(JSON.stringify(qMul(i,j))===JSON.stringify(k));assert(JSON.stringify(qMul(j,i))===JSON.stringify([0,0,0,-1]));close(qDot(qMul(i,qConj(i)),I),1)});
 test("Haar sampler stays on S3 and is reproducible",()=>{const r=rng(123),s=rng(123);for(let n=0;n<100;n++){const q=haar(r);close(qDot(q,q),1);assert(JSON.stringify(q)===JSON.stringify(haar(s)))}});
 test("periodic shifts",()=>{const l=lattice([2,3,4,2]);for(let x=0;x<l.sites;x++)for(let mu=0;mu<l.dim;mu++){assert(shift(l,shift(l,x,mu),mu,-1)===x);assert(shift(l,x,mu,l.shape[mu])===x)}});
 test("cold 4D action",()=>{const l=lattice([2,3,2,2]);close(wilsonAction(l,field(l),2.3),0);close(plaquetteSum(l,field(l)),6*l.sites)});
 test("single center-flipped link costs 12 beta",()=>{const l=lattice([2,3,2,2]);const u=field(l);u[7]=[-1,0,0,0];close(wilsonAction(l,u,2.3),12*2.3)});
 test("local gauge invariance of all plaquette traces",()=>{const l=lattice([2,3,2,2]),r=rng(42),u=field(l,r),g=Array.from({length:l.sites},()=>haar(r)),v=gaugeTransform(l,u,g);for(let x=0;x<l.sites;x++)for(let mu=0;mu<l.dim;mu++)for(let nu=mu+1;nu<l.dim;nu++)close(plaquette(l,u,x,mu,nu)[0],plaquette(l,v,x,mu,nu)[0]);close(wilsonAction(l,u,1.2),wilsonAction(l,v,1.2))});
 test("transfer symmetry and simultaneous gauge invariance",()=>{const l=lattice([2,2,3]),r=rng(17),u=field(l,r),v=field(l,r),g=Array.from({length:l.sites},()=>haar(r));close(logTransfer(l,u,v,.2),logTransfer(l,v,u,.2));close(logTransfer(l,u,v,.2),logTransfer(l,gaugeTransform(l,u,g),gaugeTransform(l,v,g),.2))});
 test("transfer Gram quadratic forms (numeric smoke test)",()=>{const l=lattice([2,2,2]),r=rng(31),u=Array.from({length:6},()=>field(l,r));const b=.1;for(let n=0;n<20;n++){const c=u.map(()=>2*r()-1);let q=0;for(let a=0;a<u.length;a++)for(let d=0;d<u.length;d++)q+=c[a]*c[d]*Math.exp(logTransfer(l,u[a],u[d],b));assert(q>=-1e-10)}});
 test("spatial incidence sums and temporal-gauge budget",()=>{for(const shape of [[2,2,2],[3,4,2]]){const l=lattice(shape);assert(spatialIncidences(l).every(n=>n===12));assert(spatialIncidences(l).every(n=>n+2===14))}assert(spatialIncidences(lattice([2,3,2,2])).every(n=>n===18))});
 test("exact finite volume dyadic arithmetic",()=>{assert(fixedVolumeBound(1n,3n,2n).exponent==="3");assert(fixedVolumeBound(2n,1n,24n).expression==="2^(-192)");assert(fixedVolumeBound(1n,100000000000000000000n,1n).exponent==="1")});
 test("exact strong coupling threshold and rational lower bound",()=>{const r=strongCouplingBound(1n,20n);assert(r.certified&&r.ratioUpper.num==="14"&&r.dimensionlessGapLower.num==="6"&&r.dimensionlessGapLower.den==="20");assert(!strongCouplingBound(1n,14n).certified);assert(!strongCouplingBound(1n,13n).certified);assert(strongCouplingBound(1n,15n).certified)});
 test("invalid inputs rejected",()=>{for(const f of [()=>lattice([1,2]),()=>fixedVolumeBound(0n,1n,2n),()=>strongCouplingBound(1n,0n),()=>wilsonAction(lattice([2,2]),field(lattice([2,2])),-1)]){let rejected=false;try{f()}catch{rejected=true}assert(rejected)}});
 return {status:"PASS",passed:results.length,tests:results}
}

console.log(JSON.stringify(runTests(),null,2));
