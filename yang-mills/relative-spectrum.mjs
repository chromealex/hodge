import { Q, add, sub, mul, div, cmp, pow, neg, min, max, abs, isqrt, sqrtUpper, serialize } from "./two-plaquettes.mjs";
import {uvCertificate,logBounds,piBounds} from "./uv-bridge.mjs";
import {psd,inverse} from "./physical-spectrum.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function positive(x){const r=rat(x);if(r[0]<=0n)throw Error("positive rational required");return r}

export function nonnegative(x){const r=rat(x);if(r[0]<0n)throw Error("nonnegative rational required");return r}

export function unit(x,zero=false){const r=zero?nonnegative(x):positive(x);if(cmp(r,Q(1n))>0)throw Error("unit interval required");return r}

export function integer(n,lo=0n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt integer");return n}

export function precision(K,bits=64){if(!Number.isSafeInteger(K)||K<4||K>64||!Number.isSafeInteger(bits)||bits<16||bits>256)throw Error("K in 4..64, bits in 16..256 required")}

export function floorQ(x){return x[0]>=0n?x[0]/x[1]:-((-x[0]+x[1]-1n)/x[1])}

export function ceilQ(x){return -floorQ(neg(x))}

export function round(x,bits,upper=false){const D=1n<<BigInt(bits),v=mul(x,Q(D));return Q(upper?ceilQ(v):floorQ(v),D)}

export function sqrtBound(x,bits=64){precision(16,bits);x=nonnegative(x);const a=isqrt(x[0]),b=isqrt(x[1]);return a*a===x[0]&&b*b===x[1]?Q(a,b):sqrtUpper(x,bits)}

export function dyadic(k){integer(k);return k<=4096n?Q(1n,1n<<k):null}

export function probabilityLog(hi,bits=64){precision(16,bits);const k=hi[0]<0n?floorQ(neg(hi)):0n;return {logUpper:hi,dyadicExponent:k,upper:Q(1n,1n<<(k>BigInt(bits)?BigInt(bits):k))}}

export function fiberCertificate(beta,m=1n,K=24,bits=64){
 beta=positive(beta);integer(m,1n);precision(K,bits);
 const t=mul(beta,Q(m)),log2=logBounds(Q(2n),K),k=ceilQ(div(mul(Q(2n),t),log2[0])),p=dyadic(k);
 return {beta,m,K,bits,log2,fieldBudget:t,logCrossOddsUpper:mul(Q(4n),t),localCoefficientDyadicExponent:k,localCoefficientLower:p,fiberGapLower:p,formGapCoefficientLower:p===null?null:div(p,Q(2n)),formGapCoefficientDyadicExponent:k+1n,automaticRelativeMemoryUpper:p===null?null:sub(Q(1n),div(p,Q(2n))),volumeUniformLocalFiberCertified:true,volumeUniformLatticeGapCertified:false,continuumCertified:false,scope:"actual physical ground-state transfer; condition on all retained raw links, optionally additional equivariant fiber coordinates; only m raw links may vary"};
}

export function verifyFiber(beta,m,c){try{return serialize(c)===serialize(fiberCertificate(beta,m,c.K,c.bits))}catch{return false}}

export function bandCertificate(beta,m,a,E,K=24,bits=64){
 a=positive(a);E=nonnegative(E);const f=fiberCertificate(beta,m,K,bits),base={fiber:f,a,E,physicalGapCertified:false,continuumCertified:false};
 if(E[0]===0n)return {...base,bandResidualSquaredUpper:Q(0n),zeroEnergy:true};
 const logUpper=add(mul(Q(2n*m),f.beta),logBounds(mul(Q(2n),mul(a,E)),K)[1]),symbolic=probabilityLog(round(logUpper,bits,true),bits),p=f.localCoefficientLower;
 return {...base,zeroEnergy:false,analyticUpper:symbolic,bandResidualSquaredUpper:p===null?symbolic.upper:min(symbolic.upper,min(Q(1n),div(mul(Q(2n),mul(a,E)),p))),scope:"all unit vectors of actual physical energy <=E at fine spacing a, including arbitrary superpositions; one specified retained-link fiber"};
}

export function uvBand(beta0,beta,D,m,E,a0=Q(1n),K=24,bits=64){
 E=positive(E);a0=positive(a0);const fiber=fiberCertificate(beta,m,K,bits),u=uvCertificate(beta0,beta,D,K),base={fiber,beta0,D,E,a0,K,bits,conditionalOnUV:true,actualTrajectoryCertified:false,continuumCertified:false};
 const slope=piBounds(K).map(x=>mul(Q(3n,11n),pow(x,2))),decay=sub(slope[0],Q(2n*m));
 if(!u.certified)return {...base,certified:false,reason:u.reason,asymptoticDecaySlopeLower:decay};
 const t=u.logInverseSpacingRatio.map((x,i)=>round(x,bits,i===1)),hi=round(sub(add(logBounds(mul(Q(2n),mul(E,a0)),K)[1],mul(Q(2n*m),fiber.beta)),t[0]),bits,true);
 return {...base,certified:true,logInverseSpacing:t,asymptoticDecaySlopeLower:round(decay,bits),asymptoticVanishingOfAvailableBound:decay[0]>0n,bandResidualSquared:probabilityLog(hi,bits),scope:"conditional Stage 17 H_UV; fixed physical energy; only this specified local fiber, not simultaneous extensive removal"};
}

export function verifyUV(beta0,beta,D,m,E,a0,c){try{return serialize(c)===serialize(uvBand(beta0,beta,D,m,E,a0,c.K,c.bits))}catch{return false}}

export function relativeBridge(gamma,eta,rho,L=Q(1n),bits=64){
 gamma=unit(gamma);eta=unit(eta);rho=unit(rho,true);L=positive(L);precision(16,bits);
 const base={gamma,eta,rho,L,bits,conditional:true,volumeUniformLatticeGapCertified:false,continuumCertified:false};
 if(cmp(rho,Q(1n))>=0)return {...base,certified:false,reason:"relative memory budget must be strictly below one"};
 const disc=add(pow(sub(gamma,eta),2),mul(Q(4n),mul(rho,mul(gamma,eta)))),root=sqrtBound(disc,bits),product=mul(sub(Q(1n),rho),mul(gamma,eta)),simple=div(product,add(gamma,eta)),sharp=rho[0]===0n?min(gamma,eta):div(mul(Q(2n),product),add(add(gamma,eta),root)),gap=max(simple,sharp);
 return {...base,certified:true,discriminant:disc,sqrtUpper:root,simpleDimensionlessGapLower:simple,dimensionlessGapLower:gap,excitedRatioUpper:sub(Q(1n),gap),physicalGapLower:div(gap,L),scope:"requires actual coarse deficit >=gamma, fiber deficit >=eta, and full zero-energy memory <=rho times coarse deficit; common vacuum fixed by coarse projection"};
}

export function verifyBridge(gamma,eta,rho,L,c){try{return serialize(c)===serialize(relativeBridge(gamma,eta,rho,L,c.bits))}catch{return false}}

export function memoryBudget(eta,kappa,sigma,n,bits=64){
 eta=unit(eta);kappa=nonnegative(kappa);sigma=nonnegative(sigma);integer(n);precision(16,bits);
 if(n===0n&&sigma[0]!==0n)throw Error("zero retained memory terms require sigma=0");
 const tau=sub(Q(1n),eta),exact=n<=256n&&BigInt(tau[1].toString(2).length)*n<=65536n;
 const e=floorQ(mul(Q(n),eta)),factor=tau[0]===0n&&n>0n?Q(0n):exact?pow(tau,n):Q(1n,1n<<(e>BigInt(bits)?BigInt(bits):e)),tail=mul(div(kappa,eta),factor),rho=add(sigma,tail);
 return {eta,kappa,sigma,n,bits,exactScalarPower:exact||tau[0]===0n,tailPowerUpper:factor,tailPowerDyadicExponent:e,relativeTailUpper:tail,relativeMemoryUpper:rho,certified:cmp(rho,Q(1n))<0,conditional:true,scope:"given K0<=kappa A, partial sum of n memory matrices <=sigma A, and fiber transfer R<=1-eta"};
}

export function eye(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Q(i===j?1n:0n)))}

export function plus(A,B){return A.map((r,i)=>r.map((v,j)=>add(v,B[i][j])))}

export function minus(A,B){return A.map((r,i)=>r.map((v,j)=>sub(v,B[i][j])))}

export function times(A,s){return A.map(r=>r.map(v=>mul(v,s)))}

export function transpose(A){return A[0].map((_,j)=>A.map(r=>r[j]))}

export function mm(A,B){return A.map(row=>B[0].map((_,j)=>row.reduce((s,v,i)=>add(s,mul(v,B[i][j])),Q(0n))))}

export function submatrix(A,I,J){return I.map(i=>J.map(j=>A[i][j]))}

export function equalMatrix(A,B){return A.length===B.length&&A.every((r,i)=>r.length===B[i].length&&r.every((v,j)=>cmp(v,B[i][j])===0))}

export function finiteMemoryAudit(P,coarse,gamma,eta,rho,steps=6,bits=64){
 const c=relativeBridge(gamma,eta,rho,Q(1n),bits);if(!c.certified)throw Error("relative memory criterion failed");
 if(!Array.isArray(P)||P.length<3||P.length>16||P.some(row=>!Array.isArray(row)||row.length!==P.length)||!Number.isSafeInteger(coarse)||coarse<2||coarse>=P.length||!Number.isSafeInteger(steps)||steps<2||steps>16)throw Error("matrix/step budget");
 P=P.map(row=>row.map(rat));const n=P.length,I=eye(n);
 if(P[0].some((v,j)=>cmp(v,I[0][j])!==0)||!psd(P)||!psd(minus(I,P)))throw Error("need positive contraction with first basis vector fixed");
 const X=Array.from({length:coarse},(_,i)=>i),Fidx=Array.from({length:n-coarse},(_,i)=>i+coarse),X0=X.slice(1),C=submatrix(P,X,X),R=submatrix(P,Fidx,Fidx),L=submatrix(P,Fidx,X),Lt=transpose(L),A=minus(eye(coarse),C),F=minus(eye(R.length),R),M=mm(Lt,mm(inverse(F),L));
 if(!psd(minus(submatrix(A,X0,X0),times(eye(X0.length),c.gamma)))||!psd(minus(F,times(eye(R.length),c.eta)))||!psd(minus(times(A,c.rho),M)))throw Error("coarse/fiber/memory hypothesis failed");
 const excited=Array.from({length:n-1},(_,i)=>i+1),fullVerified=psd(minus(submatrix(minus(I,P),excited,excited),times(eye(n-1),c.dimensionlessGapLower)));
 if(!fullVerified)throw Error("full spectral inequality failed");
 const memories=[];let Rp=eye(R.length);for(let j=0;j<steps;j++){memories.push(mm(Lt,mm(Rp,L)));Rp=mm(Rp,R)}
 let rec=[eye(coarse),C],direct=P,recurrenceVerified=true,partial=times(A,Q(0n));
 for(let j=0;j<steps;j++)partial=plus(partial,memories[j]);
 for(let k=1;k<steps;k++){let next=mm(C,rec[k]);for(let j=0;j<k;j++)next=plus(next,mm(memories[j],rec[k-1-j]));rec.push(next);direct=mm(direct,P);if(!equalMatrix(next,submatrix(direct,X,X)))recurrenceVerified=false}
 const tail=minus(M,partial),tailVerified=psd(tail)&&psd(minus(times(memories[0],div(pow(sub(Q(1n),c.eta),steps),c.eta)),tail));
 if(!recurrenceVerified||!tailVerified)throw Error("memory recurrence or tail failed");
 return {P,coarse,C,R,L,coarseDeficit:A,fiberDeficit:F,memories,zeroEnergyMemory:M,effectiveDeficit:minus(A,M),partialMemory:partial,tail,recurrenceVerified,tailVerified,fullVerified,bridge:c,firstCompressedPowers:rec.slice(0,3),scope:"exact rational symmetric positive contraction diagnostic in an orthonormal basis; not computed Wilson spectrum"};
}

export function centeredDirichlet(A,mu,g){
 const n=A.length;return A.map((row,i)=>row.map((v,j)=>mul(mu[i],sub(sub(Q(i===j?1n:0n),v),mul(g,sub(Q(i===j?1n:0n),mu[j]))))));
}

export function tv(a,b){return div(a.reduce((s,v,i)=>add(s,abs(sub(v,b[i]))),Q(0n)),Q(2n))}

export function oddsAudit(table,bits=64){
 precision(16,bits);
 if(!Array.isArray(table)||!table.length||table.length>12||!Array.isArray(table[0])||!table[0].length||table[0].length>12||table.some(row=>!Array.isArray(row)||row.length!==table[0].length))throw Error("positive rectangular joint table <=12x12 required");
 const A=table.map(r=>r.map(positive)),nr=A.length,nc=A[0].length,rows=A.map(r=>r.reduce(add,Q(0n))),cols=A[0].map((_,j)=>A.reduce((s,r)=>add(s,r[j]),Q(0n))),sum=rows.reduce(add,Q(0n)),mu=cols.map(x=>div(x,sum));
 let R=Q(1n);for(let i=0;i<nr;i++)for(let j=0;j<nr;j++)for(let k=0;k<nc;k++)for(let h=0;h<nc;h++)R=max(R,div(mul(A[i][k],A[j][h]),mul(A[i][h],A[j][k])));
 const root=sqrtBound(R,bits),theta=div(sub(root,Q(1n)),add(root,Q(1n))),gap=sub(Q(1n),pow(theta,2)),forward=A.map((row,i)=>row.map(v=>div(v,rows[i]))),backward=transpose(A).map((row,i)=>row.map(v=>div(v,cols[i]))),diameter=M=>M.reduce((s,r)=>M.reduce((t,v)=>max(t,tv(r,v)),s),Q(0n)),d1=diameter(forward),d2=diameter(backward),K=mm(backward,forward),verified=cmp(d1,theta)<=0&&cmp(d2,theta)<=0&&psd(K.map((row,i)=>row.map(v=>mul(mu[i],v))))&&psd(centeredDirichlet(K,mu,gap));
 if(!verified)throw Error("joint cross-odds diagnostic failed");
 return {crossOddsUpper:R,theta,forwardTVDiameter:d1,backwardTVDiameter:d2,centeredSquaredCorrelationUpper:pow(theta,2),conditionalVarianceFactorLower:gap,mu,twoStepKernel:K,verified,scope:"exact rational finite joint-law diagnostic; not SU(2) quadrature"};
}
