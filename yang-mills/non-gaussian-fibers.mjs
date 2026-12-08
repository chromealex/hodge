import {Q,add,sub,mul,div,cmp,pow,neg,min,max,abs,sqrtUpper,serialize} from "./two-plaquettes.mjs";
import {qmul,qconj,basisQuat} from "./vacuum-renormalization.mjs";
import {spatialGeometry,curlAdjoint} from "./spatial-flow.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive required");return x}

export function shapeCheck(s){if(!Array.isArray(s)||s.length!==3||s.some(n=>typeof n!=="bigint"||n<2n))throw Error("three BigInt extents >=2");return [...s]}

export function ceilQ(x){x=nn(x);return (x[0]+x[1]-1n)/x[1]}

export function sum(x){return x.reduce(add,Q(0n))}

export function hardConvexity(shape,r,h){
 shape=shapeCheck(shape);r=nn(r);h=pos(h);if(cmp(r,Q(1n))>0)throw Error("r<=1");
 const L=shape.reduce((a,b)=>a>b?a:b),V=shape.reduce((a,b)=>a*b,1n),u=mul(Q(L),r),eta=add(add(mul(Q(6n),u),mul(Q(13n),pow(u,2))),mul(Q(4n*L*L),h)),mu=mul(Q(16n,L*L),sub(Q(1n),eta));
 return {shape,r,h,L,V,dimension:6n*(V-1n),eta,hessianLower:mu,strictConvexity:mu[0]>0n,scope:"actual Wilson potential in fixed linear hard chart; Euclidean fast kinetic operator is auxiliary"};
}

export function fastBudget(shape,r,h,b,lambda,bits=64){
 b=pos(b);lambda=pos(lambda);if(!Number.isSafeInteger(bits)||bits<8||bits>128)throw Error("sqrt precision 8..128");
 const c=hardConvexity(shape,r,h),base={...c,b,lambda,bits,fullYangMillsGapCertified:false,continuumCertified:false};
 if(!c.strictConvexity)return {...base,certified:false,reason:"hard convexity lower is not positive"};
 const gamma2=mul(Q(2n),mul(mul(b,lambda),c.hessianLower)),gamma=div(gamma2,sqrtUpper(gamma2,bits)),M=min(mul(Q(3n*c.V),pow(h,2)),div(mul(Q(c.dimension),b),gamma)),m=div(M,Q(c.V)),varPrime=div(mul(Q(4096n),mul(mul(b,pow(lambda,2)),m)),gamma),D=div(mul(Q(9n),varPrime),pow(gamma,2)),curv=add(mul(Q(128n),mul(lambda,m)),div(mul(Q(2n),varPrime),gamma)),x2=mul(Q(3n*c.V),pow(r,2)),delta=mul(div(x2,Q(2n)),curv);
 return {...base,certified:true,gammaSquaredLower:gamma2,fastGapLower:gamma,hardSquaredNormMeanUpper:M,meanPerVertexUpper:m,slowDirectionalVarianceUpper:varPrime,groundDerivativeSquaredSumUpper:D,fastVacuumHessianNormUpper:curv,slowRadiusSquaredUpper:x2,vacuumVariationUpper:delta,scope:"non-Gaussian Dirichlet fiber with exact Wilson chart potential, auxiliary Euclidean kinetic; no actual full lattice measure or quantum comparison"};
}

export function verifyFast(shape,r,h,b,l,c){try{return serialize(c)===serialize(fastBudget(shape,r,h,b,l,c.bits))}catch{return false}}

export function coupledBudget(A,e0,g,eps,fast){
 A=pos(A);e0=nn(e0);g=pos(g);eps=pos(eps);if(cmp(eps,Q(1n))>=0)throw Error("epsilon <1");
 if(!fast?.certified)return {certified:false,reason:"no fast certificate",fullYangMillsGapCertified:false};
 const AD=mul(A,nn(fast.groundDerivativeSquaredSumUpper)),delta=nn(fast.vacuumVariationUpper),gamma=pos(fast.fastGapLower),twice=mul(Q(2n),delta),slow=sub(sub(sub(mul(sub(Q(1n),eps),g),mul(eps,e0)),twice),AD),hard=sub(sub(sub(gamma,e0),twice),div(AD,eps)),raw=min(slow,hard);
 return {A,e0,g,eps,AD,delta,gamma,slowBranchGapLower:slow,fastBranchGapLower:hard,gapLower:max(Q(0n),raw),certified:raw[0]>0n,conditionalOnActualAuxiliarySlowGap:true,fullYangMillsGapCertified:false,continuumCertified:false};
}

export function smallBallBand(beta,delta,a,E,power=1n){
 beta=pos(beta);delta=nn(delta);a=pos(a);E=nn(E);if(cmp(beta,Q(8n))<0||typeof power!=="bigint"||power<1n)throw Error("beta>=8 and positive power");
 const prob=cmp(delta,Q(1n))>0?Q(1n):min(Q(1n),mul(Q(16n),mul(pow(add(Q(1n),mul(Q(6n),beta)),2),pow(delta,3)))),timeEnergy=mul(Q(power),mul(a,E)),k=ceilQ(mul(Q(2n),timeEnergy)),upper=!prob[0]?Q(0n):k<=4096n?min(Q(1n),mul(prob,Q(1n<<k))):Q(1n);
 return {beta,delta,a,E,power,oneSliceConditionalCapUpper:prob,timeEnergy,energyAmplificationDyadicExponent:k,spectralMassUpper:upper,actualWilsonBound:true,physicalGapCertified:false,continuumCertified:false,scope:"specified raw spatial plaquette small-ball, all low-band states; not a bound for flowed plaquette"};
}

export function centralChartBand(beta,shape,r,h,a,E,power=1n){
 const c=hardConvexity(shape,r,h),delta=add(mul(Q(2n),pow(r,2)),mul(Q(4n),h)),mass=smallBallBand(beta,delta,a,E,power);
 return {chart:c,allPlaquetteChordUpper:delta,allEightCenterChartsMassUpper:mass.spectralMassUpper,band:mass,scope:"union of eight chart images and arbitrary vertex gauge transforms is contained in the SAME specified plaquette cap; no factor eight"};
}

export function chartScaling(N,beta,a,E){
 if(typeof N!=="bigint"||N<2n)throw Error("N>=2");
 return centralChartBand(beta,[N,N,N],Q(1n,64n*N),Q(1n,64n*N*N),a,E);
}

export function vacuumHessianAudit(m,b,lambda,s){
 m=pos(m);b=pos(b);lambda=pos(lambda);s=rat(s);
 // Exactly translated quadratic fiber: -b d^2 + b*m^2*(y-s*x)^2 + lambda*x^2.
 // At x=0: derivative expectation zero; variance of W' exactly 2 b^2 m^3 s^2;
 // resolvent denominator on the linear first excited mode 2 b m.
 const gamma=mul(Q(2n),mul(b,m)),variance=mul(Q(2n),mul(pow(b,2),mul(pow(m,3),pow(s,2)))),Wdd=add(mul(Q(2n),mul(b,mul(pow(m,2),pow(s,2)))),mul(Q(2n),lambda)),correction=div(mul(Q(2n),variance),gamma),eHess=sub(Wdd,correction),D=div(variance,pow(gamma,2));
 if(cmp(eHess,mul(Q(2n),lambda))||cmp(D,mul(m,pow(s,2)).map((x,i)=>i===1?2n*x:x)))throw Error("translated oscillator cancellation");
 return {gamma,variance,Wdd,correction,exactVacuumHessian:eHess,exactDerivativeSquared:D,verified:true,scope:"exact scalar quadratic diagnostic of vacuum derivative cancellation, not a Wilson integration"};
}

export function z4(){return Array(4).fill(Q(0n))}

export function qa(a,b){return a.map((v,i)=>add(v,b[i]))}

export function qs(a,s){return a.map(v=>mul(v,s))}

export function norm2(a){return sum(a.map(x=>pow(x,2)))}

export function qpoly(){return Array.from({length:9},z4)}

export function polyMul(a,b){
 const c=qpoly();for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k+i<3;k++)for(let l=0;l+j<3;l++){if(!a[3*i+j].some(x=>x[0])||!b[3*k+l].some(x=>x[0]))continue;const ix=3*(i+k)+j+l;c[ix]=qa(c[ix],qmul(a[3*i+j],b[3*k+l]));}return c
}

export function expPoly(v,axis){
 const p=qpoly(),idx=axis===0?3:1;p[0]=basisQuat(0);p[idx]=v;p[2*idx]=qs(qmul(v,v),Q(1n,2n));return p
}

export function derivativeAudit(shape){
 const G=spatialGeometry(shape),L=G.L;if(L.sites>32)throw Error("finite jet budget");
 const z=Array.from({length:3},(_,k)=>curlAdjoint(G,G.faces.map((_,i)=>(i*(k+3)+2*k)%7-3))),Y=Array.from({length:L.edges},(_,i)=>[Q(0n),...z.map(f=>Q(BigInt(f[i]),16n))]),A=Array.from({length:L.edges},(_,i)=>basisQuat(1+i%3)),U=Y.map((y,i)=>polyMul(expPoly(A[i],0),expPoly(y,1))),N=sum(Y.map(norm2));let total=qpoly();
 // U(t,s)=exp(s*Y) exp(t*A), use actual order. A is homogeneous of norm one per edge.
 const W=Y.map((y,i)=>polyMul(expPoly(y,1),expPoly(A[i],0)));
 for(const p of G.faces){let x=qpoly();x[0]=basisQuat(0);for(let j=0;j<4;j++){const f=W[p.ids[j]];x=polyMul(x,j<2?f:f.map(qconj));}total=total.map((v,i)=>qa(v,x[i]));}
 const first=neg(total[1][0]),mixed=neg(total[4][0]),mixedThird=mul(Q(-2n),total[5][0]),mixedFourth=mul(Q(-4n),total[8][0]);
 if(first[0]||mixed[0]||cmp(abs(mixedThird),mul(Q(64n),N))>0||cmp(abs(mixedFourth),mul(Q(256n),N))>0)throw Error("exact mixed jet bound");
 return {shape,N,firstHardDerivative:first,mixedSecond:mixed,mixedThird,mixedFourth,thirdUpper:mul(Q(64n),N),fourthUpper:mul(Q(256n),N),verified:true,scope:"exact rational Taylor jet at central homogeneous background; normalized slow direction has an additional 1/sqrt(V) per derivative"};
}
