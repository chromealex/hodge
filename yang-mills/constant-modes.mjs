import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {qmul,qconj,basisQuat,unitQuaternion,diagnosticField} from "./vacuum-renormalization.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function pos(x){x=rat(x);if(x[0]<=0n)throw Error("positive rational required");return x}

export function count(n){if(typeof n!=="bigint"||n<1n)throw Error("positive integer required");return n}

export function ceilQ(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative ceiling");return (x[0]+x[1]-1n)/x[1]}

export function sum(x){return x.reduce(add,Q(0n))}

export function confiningForm(){return {kineticFraction:Q(1n,2n),linearPotentialCoefficientSquared:Q(2n),orderedPairCount:6,pairKinetic:Q(1n,4n),pairPotential:Q(1n,2n),compactResolvent:true,scope:"dimensionless reduced operator on R^9; paper form proof"}}

export function gaussianTrials(){return {vacuumTrial:Q(9n),oddLinearTrial:Q(12n),fullSecondEigenvalueUpper:Q(12n),singletRadialTrial:Q(17n),singletOffDiagonalSquared:Q(9n,2n),singletSecondEigenvalueUpper:Q(20n),scope:"normalized Gaussian polynomial trial form values, not eigenvalues"}}

export function gapCertificate(){
 const R=12n,buffer=1n,t=Q(1n,24n),E=Q(12n),V=27n*(R+buffer)**4n,dist=9n*(2n*R)**2n,heatCost=add(mul(t,Q(V)),div(Q(dist),mul(Q(4n),t))),k=7n+ceilQ(mul(Q(2n),heatCost));
 return {R,buffer,t,lowBandEnergyUpper:E,exteriorFormLower:Q(16n),insideSquaredNormLower:Q(1n,4n),supNormUpper:Q(2n),balancedSignL1Lower:Q(1n,16n),potentialUpperOnBridge:V,endpointDistanceSquaredUpper:dist,heatExponent:heatCost,kernelLowerExpression:"(1/2) exp(-heatExponent)",gapDyadicExponent:k,gapLowerExpression:"2^(-"+k+")",singletGapLowerAlso:true,fullYangMillsGapCertified:false,scope:"analytic lower for reduced H0, deliberately conservative; symbolic dyadic, not numerical eigenvalue"};
}

export function verifyGap(c){try{return serialize(c)===serialize(gapCertificate())}catch{return false}}

export function scaling(kappa,lambda,V){
 kappa=pos(kappa);lambda=pos(lambda);count(V);const A=div(Q(1n),mul(Q(2n*V),kappa)),B=mul(Q(2n*V),lambda),scaleCube=mul(pow(A,2),B),widthSixth=div(A,B),g=gapCertificate();
 return {kappa,lambda,V,A,B,energyScaleCubed:scaleCube,coordinateScaleSixth:widthSixth,gapLowerExpression:"cbrt(A^2 B) * "+g.gapLowerExpression,singletGapUpperExpression:"20 * cbrt(A^2 B)",fullYangMillsGapCertified:false,scope:"exact dilation of polynomial reduced Hamiltonian, not an operator comparison to full lattice"};
}

export function chartBound(r){r=rat(r);if(r[0]<0n||cmp(r,Q(1n))>0)throw Error("0<=r<=1");const sincLower=sub(Q(1n),div(pow(r,2),Q(6n)));return {r,sincLower,quarticRelativeLower:pow(sincLower,4),quarticRelativeUpper:Q(1n),scope:"actual spatial action on homogeneous exponential links only, not kinetic or measure reduction"}}

export function dot(a,b){return sum(a.map((x,i)=>mul(x,b[i])))}

export function norm2(a){return dot(a,a)}

export function cross(a,b){return [sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))]}

export function commutatorAudit(U,V){
 if(!unitQuaternion(U)||!unitQuaternion(V))throw Error("unit rational quaternions");
 const W=qmul(qmul(qmul(U,V),qconj(U)),qconj(V)),e=sub(Q(1n),W[0]),rhs=mul(Q(2n),norm2(cross(U.slice(1),V.slice(1))));
 if(cmp(e,rhs))throw Error("commutator defect identity");
 return {e,rhs,verified:true}
}

export function homogeneousAudit(n=12){if(!Number.isSafeInteger(n)||n<2||n>32)throw Error("diagnostic budget");const U=diagnosticField(n),rows=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)rows.push(commutatorAudit(U[i],U[j]));return {pairs:rows.length,verified:true}}

export function momentAudit(){
 // Gaussian density proportional to exp(-|x|^2). Each scalar variance 1/2.
 const m=Q(1n,2n),crossMean=mul(Q(6n),pow(m,2)),V=mul(Q(3n),crossMean),K=Q(9n,2n),linearV=add(V,Q(2n)),linearK=add(K,Q(1n)),alpha=Q(9n,2n),radialV=mul(V,div(add(alpha,Q(6n)),alpha)),radialK=add(K,Q(2n)),off2=alpha,det= sub(mul(sub(Q(20n),add(K,V)),sub(Q(20n),add(radialK,radialV))),off2);
 if(cmp(add(K,V),Q(9n))||cmp(add(linearV,linearK),Q(12n))||cmp(add(radialV,radialK),Q(17n))||det[0]<0n)throw Error("Gaussian moments");
 return {crossMean,V,K,linearV,linearK,radialV,radialK,off2,upperMatrixDeterminant:det,verified:true}
}
