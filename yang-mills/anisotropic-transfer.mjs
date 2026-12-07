import { Q, add, sub, mul, div, cmp, pow, neg, min, max, abs, serialize } from "./two-plaquettes.mjs";
import {sqrtLo} from "./collective-tensorization.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function positive(x){const r=rat(x);if(r[0]<=0n)throw Error("positive rational required");return r}

export function nonnegative(x){const r=rat(x);if(r[0]<0n)throw Error("nonnegative rational required");return r}

export function integer(n,lo=0n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt integer");return n}

export function ceilQ(x){x=nonnegative(x);return (x[0]+x[1]-1n)/x[1]}

export function precision(bits){if(!Number.isSafeInteger(bits)||bits<16||bits>256)throw Error("precision 16..256 required")}

export function weightedRow(bs,bt,r,bits=64){
 bs=nonnegative(bs);bt=positive(bt);r=positive(r);precision(bits);
 if(cmp(r,Q(1n))>0)throw Error("ratio <=1 required");
 const root=sqrtLo(Q(12n),bits),space=div(mul(Q(12n),bs),root),time=div(bt,root);
 return {bs,bt,r,bits,sqrt12Lower:root,spatialRowUpper:space,temporalIncidenceUpper:time,tiltedRowUpper:add(space,mul(time,add(r,div(Q(1n),r))))};
}

export function weightedCertificate(bs,bt,a=Q(1n),bits=64){
 bs=nonnegative(bs);bt=positive(bt);a=positive(a);precision(bits);
 const initial=weightedRow(bs,bt,Q(1n),bits),budget=add(mul(Q(12n),bs),mul(Q(2n),bt)),base={bs,bt,a,bits,exactStrictCondition:cmp(pow(budget,2),Q(12n))<0,initial,continuumCertified:false,weakSpatialCouplingGapCertified:false};
 if(cmp(initial.tiltedRowUpper,Q(1n))>=0)return {...base,certified:false,reason:"weighted Lipschitz row is not strictly below one"};
 const D=1n<<BigInt(bits),good=i=>i>0n&&cmp(weightedRow(bs,bt,Q(i,D),bits).tiltedRowUpper,Q(1n))<0;let lo=0n,hi=D;
 // Avoid recomputing the root in each bisection step.
 const root=initial.sqrt12Lower,ok=i=>i>0n&&cmp(add(mul(Q(12n),bs),mul(bt,add(Q(i,D),Q(D,i)))),root)<0;
 while(hi-lo>1n){const mid=(hi+lo)/2n;if(ok(mid))hi=mid;else lo=mid}
 const r=Q(hi,D),w=weightedRow(bs,bt,r,bits),gap=sub(Q(1n),r);
 if(!good(hi)||ok(lo))throw Error("weighted grid invariant");
 return {...base,certified:true,volumeUniformLatticeGapCertified:gap[0]>0n,index:hi,ratioUpper:r,dimensionlessGapLower:gap,physicalGapLower:div(gap,a),witness:w,analyticArgument:div(sub(root,mul(Q(12n),bs)),mul(Q(2n),bt)),scope:"actual anisotropic Wilson temporal-gauge transfer; strict weighted Lipschitz comparison, spatial extents >=2, periodic time limit first"};
}

export function verifyWeighted(bs,bt,a,c){try{return serialize(c)===serialize(weightedCertificate(bs,bt,a,c.bits))}catch{return false}}

export function damping(beta,n){
 beta=positive(beta);integer(n);return Q(n*(n+2n)*beta[1],2n*beta[0]+(2n*n+1n)*beta[1])
}

export function kineticBlock(bt){
 bt=positive(bt);if(cmp(bt,Q(1n))<0)throw Error("temporal beta >=1 required");
 const ell=ceilQ(mul(Q(12n),bt)),q=Q(1n,64n),tail=sub(div(add(Q(1n),q),pow(sub(Q(1n),q),3)),Q(1n));
 if(cmp(tail,Q(1n,8n))>=0)throw Error("kinetic character tail invariant");
 return {bt,ell,perLabelExponentLower:6n,geometricRatioUpper:q,characterTailUpper:tail,kernelLower:Q(7n,8n),kernelUpper:Q(9n,8n),scope:"actual normalized one-link SU(2) convolution at ell bonds, uniform pointwise Haar-density comparison"};
}

export function anisotropic(bs,bt,a=Q(1n)){
 bs=nonnegative(bs);bt=positive(bt);a=positive(a);const k=kineticBlock(bt),ell=k.ell,m=16n*ell-1n,budget=mul(bs,Q(ell)),product=mul(bs,bt),base={bs,bt,a,kinetic:k,ell,blockLength:m,spatialTimesTemporal:product,universalProductCondition:cmp(product,Q(1n,13312n))<=0,localBudget:budget,continuumCertified:false,weakSpatialCouplingGapCertified:false};
 if(cmp(budget,Q(1n,1024n))>0)return {...base,certified:false,reason:"spatial beta times kinetic block length exceeds 1/1024"};
 const tilt=mul(Q(4n*(ell-1n)),bs),minorant=mul(Q(7n,9n),sub(Q(1n),mul(Q(2n),tilt))),temporal=Q(4n*ell,m),spatial=mul(Q(12n*m),bs),row=add(temporal,spatial),weighted=mul(Q(2n),row),dim=Q(1n,2n*m),universal=div(Q(1n),mul(Q(416n),mul(a,bt)));
 if(cmp(minorant,Q(1n,2n))<0||cmp(weighted,Q(1n))>=0||cmp(div(dim,a),universal)<0)throw Error("block comparison invariant");
 return {...base,certified:true,volumeUniformLatticeGapCertified:true,blockLogTiltUpper:tilt,coarseConditionalMinorantLower:minorant,skeletonMismatchRatioUpper:Q(1n,2n),temporalRowUpper:temporal,spatialRowUpper:spatial,unweightedRowUpper:row,weightedRowUpper:weighted,ratioExpression:"2^(-1/blockLength)",dimensionlessGapLower:dim,physicalGapLower:div(dim,a),universalPhysicalGapLower:universal,scope:"actual anisotropic transfer at finite temporal spacing; strong spatial coupling, any temporal beta >=1; constants independent of spatial volume"};
}

export function verifyAnisotropic(bs,bt,a,c){try{return serialize(c)===serialize(anisotropic(bs,bt,a))}catch{return false}}

export function hamiltonianCertificate(kappa,lambda){
 kappa=positive(kappa);lambda=nonnegative(lambda);const product=mul(kappa,lambda),ok=cmp(product,Q(1n,13312n))<=0;
 return {kappa,lambda,product,certified:ok,physicalHamiltonian:"sum_e(-Delta_S3)/(2*kappa) - lambda*sum_p s(U_p)",spatialVolumeUniformGapLower:ok?div(Q(1n),mul(Q(416n),kappa)):null,timeContinuumAtFixedSpatialVolume:true,fullSpacetimeContinuumCertified:false,scope:"Hamiltonian time limit at fixed finite spatial lattice; gap lower for every spatial torus when the sufficient strong-spatial-coupling condition holds"};
}

export function verifyHamiltonian(kappa,lambda,c){try{return serialize(c)===serialize(hamiltonianCertificate(kappa,lambda))}catch{return false}}

export function resolventTail(bt,kappa,n,z=Q(1n)){
 bt=positive(bt);kappa=positive(kappa);integer(n,1n);z=positive(z);
 const D=damping(bt,n),energy=mul(div(bt,kappa),div(D,add(Q(1n),D))),limit=div(Q(n*(n+2n)),mul(Q(2n),kappa));
 return {bt,kappa,n,z,damping:D,freeOmittedEnergyLower:energy,freeResolventTailUpper:div(Q(1n),add(z,energy)),limitOfEnergyLower:limit,limitOfTailUpper:div(Q(1n),add(z,limit)),scope:"any free tensor-product representation with at least one link label >=n; fixed-volume norm-resolvent proof, no interacting trace truncation"};
}

export function coverAudit(ell,N){
 if(!Number.isSafeInteger(ell)||ell<1||ell>128||!Number.isSafeInteger(N)||N<=2*(16*ell-1)||N>16384)throw Error("time cover audit budget");
 const m=16*ell-1,counts=Array(N).fill(0);
 for(let start=0;start<N;start++)for(let j=1;j<=m;j++)counts[(start+j)%N]++;
 const left=Array.from({length:m},(_,j)=>Q(1n,1n<<BigInt(Math.floor((j+1)/ell)))),sum=left.reduce(add,Q(0n)),actual=mul(Q(2n,BigInt(m)),sum),upper=Q(BigInt(4*ell),BigInt(m));
 if(counts.some(x=>x!==m)||cmp(actual,upper)>0)throw Error("overlap coverage invariant");
 return {ell,N,m,coverage:m,temporalResponseRow:actual,temporalResponseUpper:upper,verified:true};
}

export function sum(v){return v.reduce(add,Q(0n))}

export function mm(A,B){return A.map(row=>B[0].map((_,j)=>sum(row.map((v,i)=>mul(v,B[i][j])))))}

export function binaryBridgeAudit(r,site,ell,right=0){
 r=nonnegative(r);if(cmp(r,Q(1n))>=0||!Array.isArray(site)||site.length<3||site.length>65||site.some(v=>!Array.isArray(v)||v.length!==2)||!Number.isSafeInteger(ell)||ell<1||(site.length-1)%ell||![0,1].includes(right))throw Error("binary bridge diagnostic budget");
 const W=site.map(v=>v.map(positive)),N=W.length-1,K=[0,1].map(i=>[0,1].map(j=>div(i===j?add(Q(1n),r):sub(Q(1n),r),Q(2n))));
 const segment=(i,j)=>{if(i>=j)throw Error("positive segment");let A=K;for(let t=i+1;t<j;t++)A=mm(A.map(row=>row.map((v,k)=>mul(v,W[t][k]))),K);return A};
 let epsilon=Q(1n);
 for(let i=0;i<N;i+=ell){const H=segment(i,i+ell).flat();epsilon=min(epsilon,div(H.reduce(min),H.reduce(max)))}
 const q=sub(Q(1n),epsilon),full=segment(0,N),times=[];
 for(let t=1;t<N;t++){const A=segment(0,t),B=segment(t,N),p=[0,1].map(x=>div(mul(mul(A[x][0],W[t][0]),B[0][right]),full[x][right])),tv=abs(sub(p[0],p[1])),bound=pow(q,Math.floor(t/ell));if(cmp(tv,bound)>0)throw Error("binary bridge marginal exceeds response upper");times.push({t,tv,bound})}
 return {r,ell,N,right,epsilon,q,times,verified:true,scope:"exact rational two-state bridge with arbitrary positive site weights; verifies a consequence of skeleton coupling, not an SU(2) integration"};
}

export function kineticDiagnostic(beta,n,points=16384){
 if(!Number.isFinite(beta)||beta<1||beta>1e7||!Number.isSafeInteger(n)||n<1||n>16||!Number.isSafeInteger(points)||points<1024||points>65536)throw Error("quadrature budget");
 let r=1,scaledDeficit=0;const ratios=[];
 for(let nu=1;nu<=n;nu++){const end=Math.min(2*beta,80+2*n);let Z=0,M=0;for(let j=0;j<points;j++){const y=end*(j+.5)/points,w=Math.exp(-y)*y**(nu-.5)*(2-y/beta)**(nu-.5);Z+=w;M+=y*w}const m=M/Z,R=1-m/beta;scaledDeficit+=r*m;r*=R;ratios.push(R)}
 return {beta,n,ratios,scaledDeficit,limit:n*(n+2)/2,scope:"floating point Laplace-integral diagnostic at fixed representation, not an analytic certificate"};
}
