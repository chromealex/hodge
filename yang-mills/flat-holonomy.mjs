import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
import {lattice,shift,plaquetteEdges,qMul,qConj,qDot,rng,haar,gaugeTransform} from "./lattice.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

export function positive(x){x=rat(x);if(x[0]<=0n)throw Error("positive rational");return x}

export function shapeCheck(s){if(!Array.isArray(s)||s.length!==3||s.some(n=>typeof n!=="bigint"||n<2n))throw Error("three BigInt extents >=2");return [...s]}

export function maskCheck(m){if(!Number.isSafeInteger(m)||m<1||m>7)throw Error("nonzero mask 1..7");return m}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function parity(n){let p=0;while(n){p^=n&1;n>>=1}return p}

export function floorQ(x){return x[0]/x[1]}

export function expNegUpper(x){if(x[0]<=0n)return Q(1n);const k=floorQ(x);return min(div(Q(1n),add(Q(1n),x)),Q(1n,1n<<(k>4096n?4096n:k)))}

export function twistCost(shape,mask){
 shape=shapeCheck(shape);maskCheck(mask);const V=shape.reduce((a,b)=>a*b,1n),factor=sum(shape.flatMap((n,i)=>mask&(1<<i)?[Q(V,n*n)]:[]));
 return {shape,mask,V,minimumCostLower:mul(Q(2n),factor),minimumCostUpper:mul(Q(5n),factor),exactFormula:"V sum_i with twist bit (1-cos(pi/L_i))",scope:"minimum temporal defect at identical identity slices, physical vertex gauge integral"};
}

export function flatKernelBudget(beta,shape,chi,K=24){
 beta=positive(beta);shape=shapeCheck(shape);maskCheck(chi);if(cmp(beta,Q(1n))<0)throw Error("beta>=1");const V=shape.reduce((a,b)=>a*b,1n),l2=logBounds(Q(2n),K)[1],lb=logBounds(beta,K)[1],cost=add(mul(Q(6n*V),Q(1n)),mul(Q(V-1n),add(mul(Q(3n),l2),mul(Q(3n,2n),lb)))),rows=[];
 for(let t=1;t<8;t++)if(parity(t&chi)){const w=twistCost(shape,t),rate=sub(mul(beta,w.minimumCostLower),cost);rows.push({twist:t,rateLower:rate,ratioUpper:expNegUpper(rate)})}
 const deficit=min(Q(2n),mul(Q(2n),sum(rows.map(r=>r.ratioUpper)))),lower=max(Q(-1n),sub(Q(1n),deficit));
 return {beta,shape,chi,K,V,entropyCostUpper:cost,rows,pointwiseCharacterRatioLower:lower,pointwiseDeficitUpper:deficit,nontrivial:cmp(lower,Q(0n))>0,physicalSectorGapCertified:false,continuumCertified:false,scope:"K_chi(I,I)/K_even(I,I) only; not a row average or spectral lower bound"};
}

export function verify(beta,shape,chi,c){try{return serialize(c)===serialize(flatKernelBudget(beta,shape,chi,c.K))}catch{return false}}

export function rotor(shape,kappa,chi){
 shape=shapeCheck(shape);kappa=positive(kappa);maskCheck(chi);const V=shape.reduce((a,b)=>a*b,1n),metric=shape.map(n=>Q(V,n*n)),gap=div(sum(shape.flatMap((n,i)=>chi&(1<<i)?[Q(n*n,V)]:[])),mul(Q(2n),kappa));
 return {shape,kappa,chi,V,metric,exactAuxiliaryRotorGap:gap,quantumYangMillsGapCertified:false,scope:"flat moduli rotor with constant metric and uniform torus measure, Weyl-even functions; NOT induced interacting transfer"};
}

export function anglesCheck(t){if(!Array.isArray(t)||t.length!==3||t.some(x=>!Number.isFinite(x)||Math.abs(x)>Math.PI+1e-12))throw Error("three angles in [-pi,pi]");return t}

export function fluctuation(shape,theta){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<2)||shape.reduce((a,b)=>a*b,1)>65536)throw Error("finite spectrum budget");
 anglesCheck(theta);let zero=0,positive=0,minPositive=Infinity,maxPositive=0;const modes=[];
 for(let i=0;i<shape[0];i++)for(let j=0;j<shape[1];j++)for(let k=0;k<shape[2];k++)for(const c of [-1,0,1]){
 const m=[i,j,k],lambda=m.reduce((s,n,mu)=>s+4*Math.sin((Math.PI*n+c*theta[mu])/shape[mu])**2,0),isZero=lambda<1e-24;
 if(isZero)zero++;else {positive+=2;minPositive=Math.min(minPositive,lambda);maxPositive=Math.max(maxPositive,lambda)}
 modes.push({m,c,lambda,transverseMultiplicity:isZero?3:2,gaugeMultiplicity:isZero?0:1});
 }
 return {shape,theta,complexZeroColorModes:zero,harmonicTangentDimension:3*zero,positiveTransverseDimension:positive,minPositive,maxPositive,modes,scope:"numerical evaluation of exact flat-background Hessian formula, not interacting quantum energy"};
}

export function hol(L,U,x,mu,nu){const [a,b,c,d]=plaquetteEdges(L,x,mu,nu);return qMul(qMul(qMul(U[a],U[b]),qConj(U[c])),qConj(U[d]))}

export function winding(L,U,x,mu){let v=[1,0,0,0];for(let j=0;j<L.shape[mu];j++){v=qMul(v,U[3*x+mu]);x=shift(L,x,mu)}return v}

export function flatAudit(shape,theta,seed=19){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<2)||shape.reduce((a,b)=>a*b,1)>512)throw Error("finite geometry budget");anglesCheck(theta);
 const L=lattice(shape),U=Array.from({length:L.edges},(_,i)=>{const a=theta[i%3]/shape[i%3];return [Math.cos(a),Math.sin(a),0,0]}),r=rng(seed),gauges=Array.from({length:L.sites},()=>haar(r)),W=gaugeTransform(L,U,gauges);let maxDefect=0,holonomyError=0;
 for(let x=0;x<L.sites;x++)for(let mu=0;mu<3;mu++){holonomyError=Math.max(holonomyError,Math.abs(winding(L,W,x,mu)[0]-Math.cos(theta[mu])));for(let nu=mu+1;nu<3;nu++)maxDefect=Math.max(maxDefect,Math.abs(1-hol(L,W,x,mu,nu)[0]))}
 if(maxDefect>1e-10||holonomyError>1e-10)throw Error("flat holonomy diagnostic");
 return {shape,theta,maxDefect,holonomyError,verified:true,scope:"floating point gauge covariance diagnostic"};
}

export function twistAudit(shape,mask){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<2)||shape.reduce((a,b)=>a*b,1)>512)throw Error("finite geometry budget");maskCheck(mask);const L=lattice(shape),angles=x=>shape.reduce((s,n,mu)=>s+((mask&(1<<mu))?Math.PI*(Math.floor(x/L.strides[mu])%n)/n:0),0),g=Array.from({length:L.sites},(_,x)=>[Math.cos(angles(x)),Math.sin(angles(x)),0,0]);let defect=0,err=0;
 for(let x=0;x<L.sites;x++)for(let mu=0;mu<3;mu++){const y=shift(L,x,mu),wrap=Math.floor(x/L.strides[mu])%shape[mu]===shape[mu]-1,sign=wrap&&(mask&(1<<mu))?-1:1,scalar=sign*qDot(g[x],g[y]),want=(mask&(1<<mu))?Math.cos(Math.PI/shape[mu]):1;err=Math.max(err,Math.abs(scalar-want));defect+=1-scalar}
 const exact=L.sites*shape.reduce((s,n,i)=>s+((mask&(1<<i))?1-Math.cos(Math.PI/n):0),0);if(err>1e-10||Math.abs(defect-exact)>1e-8)throw Error("twist minimizer diagnostic");
 return {shape,mask,defect,exact,maxLinkError:err,verified:true};
}
