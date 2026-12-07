import { Q, add, sub, mul, div, cmp, pow, neg, min, max, serialize } from "./two-plaquettes.mjs";
import { shift,plaquette,field } from "./lattice.mjs";
import { geometryCounts,makeGraph,dot,norm,dStar,fpApply,helmert,logDet,numeric } from "./gauge-chart.mjs";
import { modeTerm,openCertificate } from "./fluctuations.mjs";

export function rational(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(x[0],x[1])}

export function positive(x){const r=rational(x);if(cmp(r,Q(0n))<=0)throw Error("positive rational required");return r}

export function nonnegative(x){const r=rational(x);if(cmp(r,Q(0n))<0)throw Error("nonnegative rational required");return r}

export function derivativeCertificate(shape,t){
 t=nonnegative(t);if(cmp(t,Q(1n,2n))>0)throw Error("imaginary chart radius <=1/2 required");
 const G=geometryCounts(shape),L=Q(G.longestExtent),t2=pow(t,2),one=Q(1n),eta=add(t2,mul(Q(2n),mul(L,t)));
 const actionError=mul(Q(240n),t),haar=div(add(one,t2),pow(sub(one,t2),2)),base={geometry:G,t,eta,bareHessianError:actionError,haarHessianUpper:haar,physicalGapCertified:false,continuumCertified:false};
 if(cmp(eta,one)>=0)return {...base,certified:false,reason:"relative FP positivity not certified"};
 const margin=sub(one,eta),fpSecondTraceUpper=Q(9n),fpFirstHSquaredUpper=add(mul(Q(24n),t2),mul(Q(16n),pow(L,2))),fp=add(div(fpSecondTraceUpper,margin),div(fpFirstHSquaredUpper,pow(margin,2)));
 return {...base,certified:true,fpSecondTraceUpper,fpFirstHSquaredUpper,minusLogFPHessianInterval:[Q(0n),fp],fpHessianUpper:fp,minusLogJacobianHessianInterval:[neg(haar),fp],scope:"imaginary coordinates, bare open action, linear divergence-free slice; not full-volume Gibbs measure"};
}

export function verifyDerivative(shape,t,c){try{return serialize(c)===serialize(derivativeCertificate(shape,t))}catch{return false}}

export function spectrumSplit(shape,mu,K=16,bits=64){
 mu=positive(mu);const G=geometryCounts(shape);
 if(G.vertices>4096n||cmp(mu,Q(16n))>0)throw Error("mode diagnostic budget 4096 vertices and threshold <=16");
 const n=shape.map(Number),axes=n.map(N=>Array.from({length:N},(_,k)=>modeTerm(BigInt(N),BigInt(k),false,K,bits)));
 let low=0n,high=0n,ambiguous=0n,lowMax=Q(0n),highMin=null,highMax=Q(0n);
 const ks=Array(4).fill(0);
 function visit(i){
  if(i<4){for(let k=0;k<n[i];k++){ks[i]=k;visit(i+1)}return}
  const r=ks.filter(k=>k!==0).length;if(r<2)return;
  const mult=BigInt(3*(r-1));let a=Q(0n),b=Q(0n);
  for(let j=0;j<4;j++){a=add(a,axes[j][ks[j]][0]);b=add(b,axes[j][ks[j]][1])}
  if(cmp(a,mu)>=0){high+=mult;highMin=highMin===null?a:min(highMin,a);highMax=max(highMax,b)}
  else{low+=mult;lowMax=max(lowMax,b);if(cmp(b,mu)>=0)ambiguous+=mult}
 }
 visit(0);
 if(low+high!==G.sliceDimension)throw Error("spectral dimension invariant failed");
 return {shape:[...shape],mu,K,bits,lowDimension:low,highDimension:high,ambiguousAssignedLow:ambiguous,lowSpectralUpper:lowMax,highSpectralLower:highMin,highSpectralUpper:highMax,certified:high>0n,scope:"full color eigenspaces; uncertain intervals conservatively assigned to low sector"};
}

export function certificate(shape,beta,t,mu,rLow,rHigh,K=16,bits=64){
 beta=positive(beta);t=nonnegative(t);mu=positive(mu);rLow=nonnegative(rLow);rHigh=positive(rHigh);
 if(cmp(mu,Q(16n))>0||cmp(add(pow(rLow,2),pow(rHigh,2)),pow(t,2))>0)throw Error("threshold <=16 and orthogonal product balls must fit imaginary chart radius");
 const d=derivativeCertificate(shape,t),free=openCertificate(shape,K,bits),base={shape:[...shape],beta,t,mu,rLow,rHigh,K,bits,derivative:d,free,physicalGapCertified:false,continuumCertified:false,scope:"restricted local slice; fixed high ball in an orthogonal H0-invariant spectral splitting; high eigenvalues >= mu"};
 if(!d.certified)return {...base,certified:false,reason:"local FP positivity failed"};
 const bare=mul(beta,d.bareHessianError),down=add(bare,d.haarHessianUpper),up=add(bare,d.fpHessianUpper),D=max(down,up),mh=sub(mul(beta,mu),down),boundedCov=mul(pow(D,2),pow(rHigh,2)),referenceLow=mul(beta,free.smallestPositiveInterval[0]);
 if(cmp(mh,Q(0n))<=0)return {...base,certified:false,bareError:bare,downwardError:down,upwardError:up,mixedHessianNormUpper:D,highConvexityLower:mh,boundedDomainCovarianceUpper:boundedCov,reason:"high-sector strong convexity not certified"};
 const blCov=div(pow(D,2),mh),cov=min(boundedCov,blCov),lowDown=add(down,cov),lowMin=sub(referenceLow,lowDown);
 return {...base,certified:true,bareError:bare,downwardError:down,upwardError:up,mixedHessianNormUpper:D,highConvexityLower:mh,highPoincareConstantUpper:div(Q(1n),mh),boundedDomainCovarianceUpper:boundedCov,brascampLiebCovarianceUpper:blCov,covarianceUpper:cov,effectiveHessianErrorInterval:[neg(lowDown),up],effectiveLowEigenvalueLower:lowMin,strictLowConvexity:cmp(lowMin,Q(0n))>0,reason:"conditional high-sector variance and exact differentiated marginal on fixed local product domain"};
}

export function verify(shape,beta,t,mu,rLow,rHigh,c){try{return serialize(c)===serialize(certificate(shape,beta,t,mu,rLow,rHigh,c.K,c.bits))}catch{return false}}

export function zeroField(G){return Array.from({length:G.L.edges},()=>[0,0,0])}

export function fieldDot(G,A,B){return G.open.reduce((s,e)=>s+dot(A[e],B[e]),0)}

export function maxImag(G,X){return G.open.reduce((s,e)=>Math.max(s,norm(X[e])),0)}

export function imaginaryLinks(G,X){
 if(!Array.isArray(X)||X.length!==G.L.edges||X.some(a=>!Array.isArray(a)||a.length!==3||a.some(v=>!Number.isFinite(v))))throw Error("invalid algebra field");
 return X.map((a,e)=>{if(!G.openSet.has(e))return [1,0,0,0];const r2=dot(a,a);if(r2>=1)throw Error("outside positive chart");return [Math.sqrt(1-r2),...a]})
}

export function makeDiagnostic(shape){
 const G=makeGraph(shape);if(G.V>81)throw Error("dense FP diagnostic budget 81 vertices");G.openSet=new Set(G.open);
 const basis=helmert(G.V),matrix=apply=>{const cols=basis.map(apply);return basis.map(a=>cols.map(b=>dot(a,b)))};
 const identity=field(G.L),ld0=logDet(matrix(v=>fpApply(G,identity,v)));
 if(ld0.sign!==1)throw Error("reference FP determinant failed");
 return {G,matrix,referenceLogDet:ld0.logAbs};
}

export function localPotential(D,X,beta){
 if(!Number.isFinite(beta)||beta<=0)throw Error("positive numeric beta required");
 const G=D.G,U=imaginaryLinks(G,X),t=maxImag(G,X);
 if(t>.5||norm(dStar(G,X))>1e-9)throw Error("diagnostic requires small divergence-free imaginary fields");
 const L=Math.max(...G.L.shape);if(t*t+2*L*t>=1)throw Error("FP chart not certified");
 const ld=logDet(D.matrix(v=>fpApply(G,U,v)));if(ld.sign!==1)throw Error("nonpositive FP determinant");
 let energy=0;for(const p of G.faces){const q=plaquette(G.L,U,...p);energy+=((q[0]-1)**2+q[1]**2+q[2]**2+q[3]**2)/2}
 const logFP=ld.logAbs-D.referenceLogDet,logHaar=G.open.reduce((s,e)=>s-.5*Math.log1p(-dot(X[e],X[e])),0),bare=beta*energy;
 return {energy,bare,logFP,logHaar,W:bare-logFP-logHaar};
}

export function twoModes(G){
 if(G.L.shape.some(n=>n!==2))throw Error("two-mode diagnostic uses 2^4 block");
 const low=zeroField(G),high=zeroField(G),coords=(x,i)=>Math.floor(x/G.L.strides[i])%2;
 for(const {e,x} of G.ends){const mu=e%4;if(mu>1)continue;const s=mu===0?(coords(x,1)===0?1:-1):(coords(x,0)===0?-1:1);low[e][0]=s/4;high[e][0]=s*(coords(x,2)===0?1:-1)/4}
 return {low,high};
}

export function combine(G,A,x,B,y){return A.map((a,e)=>a.map((v,k)=>x*v+y*B[e][k]))}

export function curlEnergy(G,A,B){
 let s=0;for(const p of G.faces){const ids=G.L.dim===4?plaquetteIds(G,p):[];const a=[0,0,0],b=[0,0,0];ids.forEach((e,i)=>{for(let k=0;k<3;k++){a[k]+=(i<2?1:-1)*A[e][k];b[k]+=(i<2?1:-1)*B[e][k]}});s+=dot(a,b)}return s;
}

export function plaquetteIds(G,p){const [x,mu,nu]=p,L=G.L;return [x*4+mu,shift(L,x,mu)*4+nu,shift(L,x,nu)*4+mu,x*4+nu]}

export function twoModeDiagnostic(beta,t,rHigh,points=32){
 if(!Number.isFinite(beta)||beta<=0||!Number.isFinite(t)||t<=0||!Number.isFinite(rHigh)||rHigh<=0||rHigh>t/2||!Number.isSafeInteger(points)||points<8||points>128)throw Error("diagnostic input outside budget");
 const D=makeDiagnostic([2,2,2,2]),G=D.G,{low,high}=twoModes(G),rLow=t/2,h=rLow/4;
 function integral(x){let sum=0;for(let i=0;i<points;i++){const y=rHigh*(2*(i+.5)/points-1);sum+=Math.exp(-localPotential(D,combine(G,low,x,high,y),beta).W)}return -Math.log(sum*2*rHigh/points)}
 const f0=integral(0),plus=integral(h),minus=integral(-h),second=(plus+minus-2*f0)/(h*h);
 return {beta,t,rHigh,points,lowNorm:fieldDot(G,low,low),highNorm:fieldDot(G,high,high),overlap:fieldDot(G,low,high),lowDivergence:norm(dStar(G,low)),highDivergence:norm(dStar(G,high)),lowH0:curlEnergy(G,low,low),highH0:curlEnergy(G,high,high),crossH0:curlEnergy(G,low,high),effectiveSecondDerivative:second,referenceSecondDerivative:4*beta,scope:"numerical midpoint integration of one selected high mode with other directions frozen; not full spectral integration"};
}

export function derivativeDiagnostic(beta,t){
 if(!Number.isFinite(beta)||beta<=0||!Number.isFinite(t)||t<=0||t>.1)throw Error("diagnostic bounds");
 const D=makeDiagnostic([2,2,2,2]),G=D.G,{low,high}=twoModes(G),h=t/16,X=combine(G,low,t/3,high,t/4);
 const p0=localPotential(D,X,beta),a=localPotential(D,combine(G,X,1,high,h),beta),b=localPotential(D,combine(G,X,1,high,-h),beta);
 const second=key=>(a[key]+b[key]-2*p0[key])/(h*h);
 return {beta,t,actionHessian:second("energy"),freeHessian:curlEnergy(G,high,high),minusLogFPHessian:-second("logFP"),logHaarHessian:second("logHaar"),totalHessian:second("W"),scope:"floating point finite difference in a divergence-free chart"};
}
