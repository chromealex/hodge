import { Q, add, sub, mul, div, cmp, pow, neg, min, isqrt, serialize } from "./two-plaquettes.mjs";
import {field,rng,gaugeTransform,plaquette,plaquetteEdges} from "./lattice.mjs";
import {expImag} from "./weak-fields.mjs";
import { nonnegative, geometryCounts, jacobianCertificate, gaugeCertificate, axialEntry, ceilLog2, periodicEntry, verifyGauge, verifyJacobian, verifyEntry, makeGraph, dot, norm, cross, center, dStar, lap, poisson, maxChord, numeric, applyGauge, gaugeResidual, solveGauge, fpApply, helmert, logDet, jacobianDiagnostic } from "./gauge-chart.mjs";

function runTests(){
 let passed=0;const t=(n,f)=>{if(!f())throw Error(n);passed++},eq=(a,b)=>cmp(a,b)===0;
 const shape=[2n,2n,2n,2n],G=geometryCounts(shape);
 t("open counts and gauge dimensions",()=>G.vertices===16n&&G.edges===32n&&G.orbitDimension===45n&&G.sliceDimension===51n&&G.sqrtEdgesUpper===6n&&eq(G.scalarGapLower,Q(1n)));
 t("anisotropic longest extent and axial depth",()=>{const a=geometryCounts([2n,3n,4n,5n]);return a.longestExtent===5n&&a.edges===326n&&a.axialDepth===9n&&eq(a.scalarGapLower,Q(4n,25n))});
 t("exact local existence criterion including endpoint",()=>{const c=gaugeCertificate(shape,Q(1n,6144n));return c.certified&&eq(c.sufficientInputChordUpper,Q(1n,6144n))&&eq(c.initialResidualAfterInverseUpper,div(c.radius,Q(2n)))&&cmp(c.contractionFactorUpper,Q(1n,2n))<=0&&cmp(c.meanZeroGaugeNormUpper,c.radius)<=0&&verifyGauge(shape,Q(1n,6144n),c)});
 t("too large input fails without asserting no gauge",()=>!gaugeCertificate(shape,Q(1n,100n)).certified);
 t("zero field is exact",()=>{const c=gaugeCertificate(shape,Q(0n));return c.certified&&eq(c.meanZeroGaugeNormUpper,Q(0n))&&eq(c.outputChordUpper,Q(0n))&&c.jacobian.relativeLogJacobianInterval.every(x=>eq(x,Q(0n)))});
 t("FP relative bounds and quadratic trace budget",()=>{const j=jacobianCertificate(shape,Q(1n,100n));return j.certified&&eq(j.relativeFaddeevPopovError,Q(801n,20000n))&&eq(j.relativeTraceInterval[0],Q(-9n,4000n))&&cmp(j.relativeLogDetInterval[0],j.relativeTraceInterval[0])<0&&verifyJacobian(shape,Q(1n,100n),j)});
 t("FP radius has a volume dependent obstruction",()=>jacobianCertificate(Array(4).fill(8n),Q(1n,100n)).certified&&!jacobianCertificate(Array(4).fill(128n),Q(1n,100n)).certified);
 t("log determinant and Haar quadratic bound under halving",()=>{const a=jacobianCertificate(shape,Q(1n,100n)),b=jacobianCertificate(shape,Q(1n,200n));return cmp(mul(Q(4n),b.haarLogInterval[1]),a.haarLogInterval[1])<0&&cmp(mul(Q(4n),neg(b.relativeLogDetInterval[0])),neg(a.relativeLogDetInterval[0]))<0});
 t("axial entry threshold exact",()=>{const a=axialEntry(shape,Q(1n,18432n));return a.certified&&a.selectedPlaquettes===17n&&eq(a.axialChordUpper,Q(1n,6144n))&&eq(a.sufficientPlaquetteChordUpper,a.delta)});
 t("periodic large-field entry nontrivial at sufficiently large beta",()=>{const b=Q(100000000000000n),s=Array(4).fill(16n),d=Q(1n,18432n),c=periodicEntry(b,s,shape,d);return c.certified&&c.badBlockDyadicExponent>100n&&c.goodGaugeEventSymbolic!==null&&verifyEntry(b,s,shape,d,c)});
 t("periodic chart certificate can have vacuous probability",()=>{const c=periodicEntry(Q(8n),Array(4).fill(4n),shape,Q(1n,18432n));return c.certified&&c.badBlockDyadicExponent===0n&&eq(c.goodGaugeEventLower,Q(0n))});
 t("ceilLog2 exact including unity",()=>[1n,2n,3n,4n,5n,16n,17n].map(ceilLog2).join(",")==="0,1,2,2,3,4,5");
 const shapeN=[2,2,2,2],g=makeGraph(shapeN),r=rng(14);
 t("mean-zero Poisson solves actual open Laplacian",()=>{const a=center(Array.from({length:3*g.V},()=>r()-.5),g.V),b=lap(g,a),p=poisson(g,b);return norm(p.x.map((x,i)=>x-a[i]))<1e-10&&p.residual<1e-10});
 t("exact cold gauge diagnostic",()=>{const s=solveGauge(shapeN,field(g.L),Q(0n)),j=jacobianDiagnostic(shapeN,s.field,Q(0n));return s.converged&&s.iterations===0&&s.residual===0&&j.relativeLogDet===0&&j.relativeLogJacobian===0&&j.insideJacobianInterval});
 t("nonlinear gauge iteration on random small noncommuting fields",()=>{const u=field(g.L);g.open.forEach(e=>u[e]=expImag([1,1,1].map(()=>1e-5*(r()-.5))));const c=solveGauge(shapeN,u,Q(1n,10000n));return c.converged&&c.iterations>0&&c.residual<1e-12&&c.omegaNorm<=numeric(c.certificate.meanZeroGaugeNormUpper)&&c.outputChord<=numeric(c.certificate.outputChordUpper)});
 t("pure gauge becomes flat in local chart",()=>{const v=Array.from({length:g.V},()=>expImag([1,1,1].map(()=>2e-6*(r()-.5)))),u=gaugeTransform(g.L,field(g.L),v),s=solveGauge(shapeN,u,Q(1n,10000n));return s.converged&&s.outputChord<1e-11});
 t("gauge transformation preserves open plaquette traces",()=>{const u=field(g.L);g.open.forEach(e=>u[e]=expImag([1,1,1].map(()=>1e-5*(r()-.5))));const s=solveGauge(shapeN,u,Q(1n,10000n));return g.faces.every(p=>Math.abs(plaquette(g.L,u,...p)[0]-plaquette(g.L,s.field,...p)[0])<1e-11)});
 t("nonlinear FP derivative agrees with finite differences",()=>{const u=field(g.L);g.open.forEach(e=>u[e]=expImag([1,1,1].map(()=>1e-4*(r()-.5))));const w=center(Array.from({length:3*g.V},()=>r()-.5),g.V),h=1e-6,a=gaugeResidual(g,applyGauge(g,u,w.map(x=>h*x))),b=gaugeResidual(g,applyGauge(g,u,w.map(x=>-h*x))),d=fpApply(g,u,w);return norm(d.map((x,i)=>x-(a[i]-b[i])/(2*h)))<1e-8});
 t("nonzero exact divergence-free circulating field and determinant",()=>{const u=field(g.L),ids=plaquetteEdges(g.L,0,0,1),v=1e-3;ids.forEach((e,i)=>u[e]=expImag([i<2?v:-v,0,0]));const j=jacobianDiagnostic(shapeN,u,Q(1n,100n));return norm(gaugeResidual(g,u))<1e-14&&j.symmetryError<1e-12&&j.insideDetInterval&&j.insideJacobianInterval&&j.relativeLogDet<=1e-10&&j.haarLog>0});
 t("gauge-fixed random field has symmetric FP and bounded density",()=>{const u=field(g.L);g.open.forEach(e=>u[e]=expImag([1,1,1].map(()=>1e-5*(r()-.5))));const s=solveGauge(shapeN,u,Q(1n,10000n)),j=jacobianDiagnostic(shapeN,s.field,Q(1n,1000n));return j.symmetryError<1e-11&&j.insideDetInterval&&j.insideJacobianInterval});
 t("constant generators killed on exact slice",()=>{const u=field(g.L),ids=plaquetteEdges(g.L,0,0,1);ids.forEach((e,i)=>u[e]=expImag([i<2?.001:-.001,0,0]));const w=Array.from({length:3*g.V},(_,i)=>[1,2,3][i%3]);return norm(fpApply(g,u,w))<1e-12});
 t("forged mass flags and budgets rejected",()=>{const c=gaugeCertificate(shape,Q(0n));c.physicalGapCertified=true;if(verifyGauge(shape,Q(0n),c))return false;const j=jacobianCertificate(shape,Q(0n));j.continuumCertified=true;return !verifyJacobian(shape,Q(0n),j)});
 t("invalid parameters and out of chart diagnostics",()=>[()=>geometryCounts([1n,2n,2n,2n]),()=>gaugeCertificate(shape,Q(-1n)),()=>jacobianCertificate(shape,Q(3n)),()=>axialEntry(shape,Q(0n)),()=>periodicEntry(Q(8n),Array(4).fill(4n),[5n,2n,2n,2n],Q(1n,1000n)),()=>solveGauge(shapeN,field(g.L,rng(3)),Q(0n)),()=>jacobianDiagnostic(shapeN,field(g.L,rng(3)),Q(1n,100n))].every(f=>{try{f();return false}catch{return true}}));
 return {status:"PASS",passed};
}
console.log(JSON.stringify(runTests(),null,2));
