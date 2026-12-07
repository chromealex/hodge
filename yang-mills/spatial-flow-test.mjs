import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {qMul,qDot,field,rng,haar,gaugeTransform} from "./lattice.mjs";
import { rat, nonnegative, positive, unit, integer, ceilQ, floorQ, maxBig, dyadic, expUpperNegative, spatialGeometry, verifyField, plaquetteValue, spatialAction, force, expImag, flowStep, flow, stepCertificate, locality, requiredRadius, verifyLocality, heatTail, physicalHeat, curl, curlAdjoint, faceLaplacian, linearAudit, filteredTail, verifyFiltered, overlap, tightness, finiteFilterAudit } from "./spatial-flow.mjs";

function runTests(){
 let passed=0;const T=(name,f)=>{if(!f())throw Error(name);passed++},eq=(x,y)=>cmp(x,y)===0,G=spatialGeometry([2,3,4]),rnd=rng(913),U=field(G.L,rnd);
 T("geometry four plaquettes per spatial link",()=>G.counts.every(n=>n===4)&&G.faces.length===G.L.edges);
 T("action and force zero on identity",()=>{const W=field(G.L);return spatialAction(G,W)===0&&force(G,W).every(v=>v.every(x=>x===0))});
 T("force is derivative of negative action in each axis",()=>{const g=force(G,U),e=7,h=1e-6;return [0,1,2].every(k=>{const v=[0,0,0];v[k]=1;const a=U.slice(),b=U.slice();a[e]=qMul(U[e],expImag(v,h));b[e]=qMul(U[e],expImag(v,-h));return Math.abs((spatialAction(G,b)-spatialAction(G,a))/(2*h)-g[e][k])<1e-7})});
 T("force per link bounded by four",()=>force(G,U).every(v=>Math.hypot(...v)<=4+1e-12));
 T("Lie step preserves unit norm and decreases action",()=>{const c=flowStep(G,U,1/16);return c.after<c.before&&c.U.every(v=>Math.abs(qDot(v,v)-1)<1e-12)&&c.after<=c.analyticDescentUpper+1e-10});
 T("gauge covariance of spatial flow step",()=>{const gauges=Array.from({length:G.L.sites},()=>haar(rnd)),V=gaugeTransform(G.L,U,gauges),x=flowStep(G,V,1/32).U,y=gaugeTransform(G.L,flowStep(G,U,1/32).U,gauges);return Math.max(...x.flatMap((v,i)=>v.map((w,j)=>Math.abs(w-y[i][j]))))<1e-12});
 T("flat pure gauge stationary",()=>{const W=gaugeTransform(G.L,field(G.L),Array.from({length:G.L.sites},()=>haar(rnd)));return Math.abs(spatialAction(G,W))<1e-10&&force(G,W).every(v=>Math.hypot(...v)<1e-12)});
 T("numerical flow convergence diagnostic",()=>{const a=flow(G,U,.25,8),b=flow(G,U,.25,16),c=flow(G,U,.25,32);const d=(x,y)=>Math.max(...x.U.flatMap((v,i)=>v.map((w,j)=>Math.abs(w-y.U[i][j]))));return d(b,c)<d(a,b)&&c.finalAction<c.initialAction});
 T("exact descent coefficient",()=>eq(stepCertificate(Q(1n,16n)).descentCoefficient,Q(1n,32n))&&!stepCertificate(Q(1n,8n)).strictDescent);
 T("exact curl Laplacian identities on periodic extents",()=>[[2,2,2],[3,4,5],[4,4,4]].every(s=>linearAudit(s).integerIdentityVerified));
 T("finite propagation certificate zero flow",()=>eq(locality(Q(0n),0n).normalizedGeodesicErrorUpper,Q(0n)));
 T("sufficient locality radius and replay",()=>{const c=requiredRadius(Q(2n),100n);return c.R===143n&&c.certificate.decayExponent>=100n&&verifyLocality(Q(2n),c.R,c.certificate)});
 T("short locality range remains trivial",()=>eq(locality(Q(100n),1n).normalizedGeodesicErrorUpper,Q(1n)));
 T("symbolic huge flow budget",()=>{const c=requiredRadius(Q(10n**50n),100n);return c.R===72n*10n**50n-1n&&eq(c.certificate.normalizedGeodesicErrorUpper,Q(1n,1n<<256n))});
 T("linear heat tails vanish at zero time",()=>eq(heatTail(Q(0n),5n).tailUpper,Q(0n)));
 T("linear heat diffusive physical scale",()=>{const a=physicalHeat(Q(1n,100n),Q(1n),Q(20n)),b=physicalHeat(Q(1n,1000n),Q(1n),Q(20n));return eq(a.physicalLinearizedExponentLower,Q(50n))&&eq(a.heat.exponent,b.heat.exponent)&&b.nonlinearLocality.R>a.nonlinearLocality.R&&!b.nonlinearDiffusiveLocalityCertified});
 T("filtered spectral tail without equal-time norm",()=>{const c=filteredTail(Q(1n,10n),10n,20n,Q(10n),Q(2n),Q(1n));return cmp(c.relativeSquaredTailUpper,Q(1n,100000n))<0&&verifyFiltered(Q(1n,10n),10n,20n,Q(10n),Q(2n),Q(1n),c)});
 T("zero extra time no improvement",()=>eq(filteredTail(Q(1n),1n,1n,Q(10n),Q(2n),Q(1n)).relativeSquaredTailUpper,Q(1n)));
 T("positive observable spectral overlap conditional",()=>{const c=overlap(Q(3n,4n),Q(1n),Q(4n));return c.nonzeroBandConditional&&eq(c.lowEnergyMassLower,Q(11n,15n))&&!c.physicalGapCertified});
 T("insufficient correlation no claimed excitation",()=>eq(overlap(Q(1n,10n),Q(1n),Q(1n)).lowEnergyMassLower,Q(0n)));
 T("uniform short-time loss implies tightness",()=>eq(tightness(Q(1n,100n),Q(1n,10n),Q(10n)).highEnergyMassUpper,Q(1n,50n)));
 T("exact finite positive time filtering identity",()=>{const c=finiteFilterAudit([Q(9n,10n),Q(1n,10n)],[Q(1n),Q(10000n)],2,6,Q(1n,2n));return c.verified&&cmp(c.tail,c.bound)<=0&&cmp(c.normalizedNextMoment,Q(89n,100n))>0});
 T("forged certificate rejected",()=>{const c=locality(Q(1n),100n);c.normalizedGeodesicErrorUpper=Q(0n);return !verifyLocality(Q(1n),100n,c)});
 T("invalid inputs rejected",()=>[()=>spatialGeometry([1,2,2]),()=>stepCertificate(Q(1n,4n)),()=>flowStep(G,U,1),()=>locality(Q(-1n),0n),()=>heatTail(Q(1n),0n),()=>physicalHeat(Q(0n),Q(1n),Q(1n)),()=>filteredTail(Q(1n),2n,1n,Q(1n),Q(1n),Q(1n)),()=>filteredTail(Q(1n),0n,1n,Q(1n),Q(1n),Q(2n)),()=>overlap(Q(2n),Q(1n),Q(1n))].every(fn=>{try{fn();return false}catch{return true}}));
 return {status:"PASS",passed}
}
console.log(JSON.stringify(runTests(),null,2));
