import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {sqrtLo,qmul,qconj,basisQuat,faceTrace,unitQuaternion} from "./vacuum-renormalization.mjs";
import {parameters,tailBound,marginalError} from "./rg-contraction.mjs";

export function rational(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nonnegative(x){x=rational(x);if(x[0]<0n)throw Error("nonnegative rational required");return x}

export function positive(x){x=rational(x);if(x[0]<=0n)throw Error("positive rational required");return x}

export function integer(n,lo=0n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt integer");return n}

export function ceilDiv(n,d){integer(n);integer(d,1n);return (n+d-1n)/d}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function weightedVacuum(t,bits=64){
 t=nonnegative(t);sqrtLo(Q(1n),bits);
 const R=Q(4n),a=mul(Q(16384n,3n),t),b=Q(1n,8n),x=div(a,Q(2n)),radius=Q(3n,8192n),entrance=Q(765n,134217728n),base={t,bits,R,sourceNormUpper:a,bilinearConstant:b,seriesRatioUpper:x,weightedSeriesRadius:radius,entranceRadius:entrance,fullSpacetimeContinuumCertified:false};
 if(cmp(x,Q(1n))>=0)return {...base,certified:false,reason:"weighted vacuum series disk exceeded",rgEntranceCertified:false};
 const rho=mul(Q(4n),sub(Q(1n),sqrtLo(sub(Q(1n),x),bits))),rg=cmp(t,entrance)<=0,input=div(rho,Q(2n));
 return {...base,certified:true,weightedFourierNormUpper:rho,interactionNormUpper:rg?min(input,Q(1n,64n)):input,rgEntranceCertified:rg,scope:"actual log vacuum density 2F, canonical interactions grouped by actual nontrivial representation supports; no Hamiltonian RG closure"};
}

export function verifyWeighted(t,c){try{return serialize(c)===serialize(weightedVacuum(t,c.bits))}catch{return false}}

export function tileWeights(){
 const edges=[[0,1],[0,2],[1,3],[2,3]],rows=[{mask:0,size:0,adjacencies:0,casimir:0,weight:Q(1n)}];
 for(let mask=1;mask<16;mask++){
  let size=0;for(let i=0;i<4;i++)if(mask&(1<<i))size++;
  const c=edges.filter(([i,j])=>(mask&(1<<i))&&(mask&(1<<j))).length,E=3*(4*size-2*c),w=mul(Q(2n,BigInt(E)),sum(Array.from({length:4},(_,i)=>i).filter(i=>mask&(1<<i)).map(i=>rows[mask^(1<<i)].weight)));
  rows.push({mask,size,adjacencies:c,casimir:E,weight:w});
 }
 const allocations=rows.map(({mask,weight})=>mul(weight,rows[15^mask].weight)),factor=sum(allocations),disk=Q(1n,64n),densityCoefficient=mul(factor,disk);
 return {rows,allocations,allocationSum:factor,diskCoefficient:disk,logDensityPlaquetteCoefficient:densityCoefficient,coarseLogVacuumCoefficient:div(densityCoefficient,Q(2n)),scope:"actual multilinear fourth Taylor coefficient after projecting completed interior edges to the trivial SU(2) representation; not an all-orders Wilson closure"};
}

export function coarseBudget(t,bits=64){
 const c=weightedVacuum(t,bits),P=parameters(),base={vacuum:c,parameters:P,fullHamiltonianRGCertified:false,continuumCertified:false};
 if(!c.rgEntranceCertified)return {...base,certified:false,reason:"outside the sufficient Stage 16 entrance disk"};
 const z=div(c.t,c.entranceRadius),C=mul(P.contraction,P.stableRadius),analytic=mul(C,pow(z,4)),rho=min(analytic,mul(P.contraction,c.interactionNormUpper)),lead=mul(Q(1024n),mul(tileWeights().logDensityPlaquetteCoefficient,pow(c.t,4))),trivial=add(mul(Q(2n),rho),lead),rem=cmp(z,Q(1n))<0?min(trivial,div(mul(mul(Q(2n),C),pow(z,5)),sub(Q(1n),z))):trivial;
 return {...base,certified:true,ratioToDisk:z,complexBoundaryNormUpper:C,firstCoarseNormUpper:rho,firstNonconstantOrder:4,logDensityPlaquetteCoefficient:tileWeights().logDensityPlaquetteCoefficient,centeredLeadingInteractionNorm:lead,centeredRemainderNormUpper:rem,scope:"exact first factor-two marginal of the true Hamiltonian vacuum; Stage 16 canonical norm and separately centered Taylor remainder; coarse extents >=5"};
}

export function verifyCoarse(t,c){try{return serialize(c)===serialize(coarseBudget(t,c.vacuum.bits))}catch{return false}}

export function iteration(t,cutoffs,supportSize=1,bits=64){
 const c=coarseBudget(t,bits);
 if(!Array.isArray(cutoffs)||cutoffs.length<1||cutoffs.length>64||cutoffs.some(k=>!Number.isSafeInteger(k)||k<0||k>4096)||!Number.isSafeInteger(supportSize)||supportSize<0)throw Error("iteration and cutoff budget");
 if(!c.certified)return {certificate:c,certified:false};
 const P=c.parameters,z=c.ratioToDisk,C=c.complexBoundaryNormUpper;
 let exact=c.vacuum.interactionNormUpper,approx=exact,error=Q(0n);const steps=[];
 for(let i=0;i<cutoffs.length;i++){
  const cut=cutoffs[i],tail=tailBound(approx,cut),nextExact=i===0?c.firstCoarseNormUpper:mul(P.contraction,exact),nextApprox=cut<=8?Q(0n):i===0?c.firstCoarseNormUpper:tail.retainedNormUpper;
  let discard=tail.discardedNormUpper;if(i===0)discard=min(discard,mul(C,pow(z,Math.max(4,Math.ceil(cut/4)))));
  const recurrence=add(mul(P.lipschitz,error),discard);error=min(recurrence,add(nextExact,nextApprox));
  exact=nextExact;approx=nextApprox;
  steps.push({level:i+1,cutoff:cut,exactNormUpper:exact,approximateNormUpper:approx,discardedNormUpper:discard,recurrenceUpper:recurrence,errorUpper:error,marginal:marginalError(error,exact,supportSize)});
 }
 return {certificate:c,certified:true,supportSize,steps,finalNormUpper:exact,finalErrorUpper:error,finalMarginalTVUpper:steps.at(-1).marginal.marginalTVUpper,fullHamiltonianRGCertified:false,continuumCertified:false,scope:"exact repeated vacuum-measure marginals and actual recursive canonical cluster truncations within compatible nested spatial tori, final extents >=5"};
}

export function verifyIteration(t,c){try{return serialize(c)===serialize(iteration(t,c.steps.map(s=>s.cutoff),c.supportSize,c.certificate.vacuum.bits))}catch{return false}}

export function compressedGap(kappa,b,rho){
 kappa=positive(kappa);integer(b,1n);rho=nonnegative(rho);
 if(cmp(rho,Q(1n,32n))>0)return {kappa,b,rho,certified:false,reason:"outside supplied small-norm region"};
 const alpha=div(rho,Q(16n)),logOsc=div(rho,Q(2n)),P=div(Q(1n),mul(Q(3n),mul(sub(Q(1n),alpha),sub(Q(1n),logOsc)))),gap=div(Q(b),mul(mul(Q(2n),kappa),P));
 return {kappa,b,rho,certified:true,conditionalPairRowUpper:alpha,oneLinkLogDensityOscillationUpper:logOsc,coarsePoincareUpper:P,compressedGapLower:gap,kineticMultiplier:b,scope:"gap of restriction of fine ground-state Dirichlet form to coarse functions, not a spectral lower for the discarded states"};
}

export function nestedGeometry(finalShape,levels){
 if(!Array.isArray(finalShape)||finalShape.length!==3||finalShape.some(n=>typeof n!=="bigint"||n<5n)||!Number.isSafeInteger(levels)||levels<1||levels>64)throw Error("three final extents >=5 and 1..64 levels required");
 const b=1n<<BigInt(levels),fine=finalShape.map(n=>n*b);
 return {finalShape:[...finalShape],levels,blockFactor:b,fineShape:fine,coarseLinks:3n*finalShape.reduce((a,b)=>a*b,1n),fineLinks:3n*fine.reduce((a,b)=>a*b,1n),exactPathComposition:true};
}

export function freeObstruction(kappa,b,coarseShape=[5n,5n,5n]){
 kappa=positive(kappa);integer(b,2n);
 if(!Array.isArray(coarseShape)||coarseShape.length!==3||coarseShape.some(n=>typeof n!=="bigint"||n<5n))throw Error("coarse extents >=5");
 return {kappa,b,coarseShape:[...coarseShape],finePhysicalGap:div(Q(6n),kappa),compressedPhysicalGap:div(Q(6n*b),kappa),discardedPlaquetteEnergy:div(Q(6n),kappa),discardedPlaquetteConditionalMean:Q(0n),compressionIsSpectrallyEquivalent:false,scope:"exact free Hamiltonian t=0; fine plaquette trace lies in omitted sector despite perfect Haar vacuum blocking"};
}

export function tileDisk(boundary){
 // 3x3 vertices; horizontal edges h(x,y)=3? index x+2*y, vertical v(x,y)=6+x+3*y.
 if(!Array.isArray(boundary)||boundary.length!==8||boundary.some(u=>!unitQuaternion(u)))throw Error("eight rational unit boundary quaternions required");
 const h=(x,y)=>x+2*y,v=(x,y)=>6+x+3*y,faces=[];
 for(let y=0;y<2;y++)for(let x=0;x<2;x++)faces.push([h(x,y),v(x+1,y),h(x,y+1),v(x,y)]);
 const ordered=[h(0,0),h(1,0),v(2,0),v(2,1),h(1,2),h(0,2),v(0,1),v(0,0)],field=Array.from({length:12},()=>basisQuat(0));ordered.forEach((e,i)=>field[e]=boundary[i]);
 const interior=Array.from({length:12},(_,i)=>i).filter(i=>!ordered.includes(i));
 function rec(i){if(i===interior.length)return faces.map(f=>faceTrace(field,f)).reduce(mul,Q(1n));let s=Q(0n);for(let j=0;j<4;j++){field[interior[i]]=basisQuat(j);s=add(s,rec(i+1))}return div(s,Q(4n))}
 let loop=basisQuat(0);for(let i=0;i<8;i++)loop=qmul(loop,i<4?boundary[i]:qconj(boundary[i]));
 const integral=rec(0),expected=mul(Q(1n,64n),loop[0]);
 if(cmp(integral,expected)!==0)throw Error("SU(2) disk contraction failed");
 return {interiorEdges:interior.length,quadraticHaarSamples:4**interior.length,boundaryHalfTrace:loop[0],integral,expected,verified:true};
}
