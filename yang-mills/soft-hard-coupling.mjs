import {Q,add,sub,mul,div,cmp,pow,neg,min,max,abs,serialize} from "./two-plaquettes.mjs";
import * as lat from "./lattice.mjs";
import {qmul,qconj,basisQuat} from "./vacuum-renormalization.mjs";
import {spatialGeometry,curl,curlAdjoint} from "./spatial-flow.mjs";
import {faceJet} from "./flow-curvature.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive required");return x}

export function unit(x){x=nn(x);if(cmp(x,Q(1n))>0)throw Error("unit interval required");return x}

export function count(n,lo=1n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt count");return n}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function localAction(L,r,h){
 count(L,2n);r=unit(r);h=nn(h);const u=mul(Q(L),r),hardHessianError=add(mul(Q(6n),u),mul(Q(13n),pow(u,2))),taylorError=mul(Q(4n*L*L,3n),h),eta=add(hardHessianError,taylorError);
 return {L,r,h,freeTransverseHessianLower:Q(16n,L*L),hardHessianError,taylorError,relativeErrorUpper:eta,positiveHardFormCertified:cmp(eta,Q(1n))<0,relativeLower:max(Q(0n),sub(Q(1n),eta)),relativeUpper:add(Q(1n),eta),scope:"actual action at homogeneous links with chord <=r, and mean-zero ordinary divergence-free Y, max|Y|<=h; no nonlinear gauge slice or quantum operator comparison"}
}

export function verifyLocal(L,r,h,c){try{return serialize(c)===serialize(localAction(L,r,h))}catch{return false}}

export function bornHuang(m,derivativeHS2){m=pos(m);derivativeHS2=nn(derivativeHS2);return {m,derivativeHS2,fastExcitationGapLower:mul(Q(2n),m),gaussianGradientSquaredUpper:div(derivativeHS2,mul(Q(32n),pow(m,4))),scope:"normalized fast operator -Delta_y+y^T K(x)y-tr sqrt(K(x)), K>=m^2 I; sum of squared Hilbert-Schmidt norms of derivatives of K"}}

export function fiberGap(A,m,D,e0,g,epsilon){
 A=pos(A);m=pos(m);D=nn(D);e0=nn(e0);g=pos(g);epsilon=pos(epsilon);if(cmp(epsilon,Q(1n))>=0)throw Error("0<epsilon<1");
 const AD=mul(A,D),slow=sub(sub(mul(sub(Q(1n),epsilon),g),mul(epsilon,e0)),AD),fast=sub(sub(mul(Q(2n),m),e0),div(AD,epsilon)),raw=min(slow,fast);
 return {A,m,D,e0,g,epsilon,bornHuangCostUpper:AD,slowBranchGapLower:slow,fastBranchGapLower:fast,gapLower:max(Q(0n),raw),certified:raw[0]>0n,conditionalOnActualFiberModel:true,fullYangMillsGapCertified:false,scope:"auxiliary coupled oscillator model with nonnegative slow potential and EXACT pointwise fast vacuum subtraction; e0 upper and g lower for slow operator"}
}

export function verifyFiber(A,m,D,e0,g,e,c){try{return serialize(c)===serialize(fiberGap(A,m,D,e0,g,e))}catch{return false}}

export function fiberFromDerivative(A,m,Dk,e0,g,e){const b=bornHuang(m,Dk);return {bornHuang:b,...fiberGap(A,m,b.gaussianGradientSquaredUpper,e0,g,e)}}

export function parity(n){let p=0;while(n){p^=n&1;n>>=1}return p}

export function centerBand(hops,localGap,error=Q(0n)){
 if(!Array.isArray(hops)||hops.length!==7)throw Error("seven nonzero Z2^3 displacement weights required");hops=hops.map(nn);localGap=pos(localGap);error=nn(error);
 const sectors=Array.from({length:8},(_,mask)=>({mask,energy:mul(Q(2n),sum(hops.filter((_,i)=>parity(mask&(i+1)))))})),centerGap=sectors.slice(1).map(s=>s.energy).reduce(min),raw=min(centerGap,localGap),lower=max(Q(0n),sub(raw,mul(Q(2n),error)));
 return {hops,localGap,error,sectors,centerGap,referenceFullGap:raw,gapLowerAfterNormError:lower,certified:lower[0]>0n,conditionalOnActualChartCoupling:true,fullYangMillsGapCertified:false,scope:"auxiliary translation-invariant eight-chart Hamiltonian; seven hopping weights are supplied, not derived"}
}

export function relativeBridge(e0,g,eta,delta){
 e0=nn(e0);g=pos(g);eta=unit(eta);delta=nn(delta);
 const lower=sub(sub(mul(sub(Q(1n),eta),g),mul(Q(2n),mul(eta,e0))),mul(Q(2n),delta));
 return {e0,g,eta,delta,gapLower:max(Q(0n),lower),certified:lower[0]>0n,conditionalOnActualFullFormComparison:true,fullYangMillsGapCertified:false,scope:"same Hilbert space, common form domain, compact resolvent reference, |q_H-q_ref-c||<=eta q_ref+delta||f||^2; c cancels"}
}

export function norm2(x){return sum(x.map(y=>pow(y,2)))}

export function qprod(xs){return xs.reduce(qmul,basisQuat(0))}

export function ad(u,v){return qmul(qmul(u,v),qconj(u))}

export function rationalAxis(t,axis){t=nn(t);if(!Number.isSafeInteger(axis)||axis<0||axis>2)throw Error("axis");const d=add(Q(1n),pow(t,2)),u=[div(sub(Q(1n),pow(t,2)),d),Q(0n),Q(0n),Q(0n)];u[axis+1]=div(mul(Q(2n),t),d);return u}

export function hardAudit(shape,t=Q(1n,128n)){
 t=nn(t);if(cmp(t,Q(1n,2n))>0)throw Error("small stereographic coordinate required");const r=mul(Q(2n),t),G=spatialGeometry(shape),L=G.L;
 if(L.sites>128)throw Error("finite audit budget");
 const U=Array.from({length:L.edges},(_,i)=>rationalAxis(t,i%3)),z=Array.from({length:3},(_,k)=>curlAdjoint(G,G.faces.map((_,i)=>(i*(k+3)+2*k)%7-3))),left=U.map((_,i)=>[Q(0n),...z.map(f=>Q(BigInt(f[i]),32n))]),right=U.map((u,i)=>ad(qconj(u),left[i]).slice(1)),jets=G.faces.map(p=>faceJet(p.ids,U,right)),H=sum(jets.map(j=>j.direct)),K=Q(BigInt(z.reduce((s,f)=>s+curl(G,f).reduce((a,b)=>a+b*b,0),0)),1024n),N=sum(left.map(norm2)),C=localAction(BigInt(Math.max(...shape)),r,Q(0n));
 const mean=Array.from({length:3},(_,mu)=>Array.from({length:3},(_,k)=>z[k].reduce((s,w,i)=>s+(i%3===mu?w:0),0)));
 const divergence=z.map(f=>Array.from({length:L.sites},(_,x)=>[0,1,2].reduce((s,mu)=>s+f[3*lat.shift(L,x,mu,-1)+mu]-f[3*x+mu],0)));
 let first=Q(0n);for(let i=0;i<jets.length;i++)first=add(first,neg(qmul(jets[i].hol,jets[i].B)[0]));
 if(mean.flat().some(Boolean)||divergence.flat().some(Boolean)||first[0]||cmp(K,mul(C.freeTransverseHessianLower,N))<0||cmp(abs(sub(H,K)),mul(C.hardHessianError,K))>0)throw Error("hard-mode form audit");
 return {shape,r,meanZero:true,divergenceFree:true,firstVariation:first,flatCurlSquared:K,exactHessian:H,tangentSquaredNorm:N,relativeHessianErrorUpper:C.hardHessianError,verified:true,scope:"exact rational quaternion Hessian, not an integration or spectral calculation"}
}

export function scalarGaussianAudit(omega,omegaPrime){
 omega=pos(omega);omegaPrime=rat(omegaPrime);
 // Scalar Gaussian density exp(-omega y^2) has E y^2=1/(2omega), E y^4=3/(4omega^2).
 const m2=div(Q(1n),mul(Q(2n),omega)),m4=mul(Q(3n),pow(m2,2)),a=div(omegaPrime,mul(Q(4n),omega)),b=div(omegaPrime,Q(2n)),mean=sub(a,mul(b,m2)),D=add(sub(pow(a,2),mul(Q(2n),mul(mul(a,b),m2))),mul(pow(b,2),m4)),dK=mul(Q(2n),mul(omega,omegaPrime)),bound=bornHuang(omega,pow(dK,2)).gaussianGradientSquaredUpper;
 if(mean[0]||cmp(D,bound))throw Error("Gaussian derivative moment identity");
 return {omega,omegaPrime,mean,D,bound,verified:true}
}

export function centerAudit(hops){const c=centerBand(hops,Q(1n)),mat=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>i===j?sum(hops):neg(hops[(i^j)-1])));for(const {mask,energy} of c.sectors){const v=Array.from({length:8},(_,i)=>Q(parity(i&mask)?-1n:1n));for(let i=0;i<8;i++)if(cmp(sum(mat[i].map((x,j)=>mul(x,v[j]))),mul(energy,v[i])))throw Error("center character identity")}return {...c,verified:true}}
