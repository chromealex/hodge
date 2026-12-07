import {Q,add,sub,mul,div,cmp,pow,neg,min,max,abs,serialize} from "./two-plaquettes.mjs";
import {qmul,qconj,basisQuat,unitQuaternion} from "./vacuum-renormalization.mjs";
import {spatialGeometry,force,spatialAction,curl,curlAdjoint} from "./spatial-flow.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative rational required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive rational required");return x}

export function integer(n,lo=0n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt integer");return n}

export function ceilQ(x){x=nn(x);return (x[0]+x[1]-1n)/x[1]}

export function floorQ(x){x=nn(x);return x[0]/x[1]}

export function sum(x){return x.reduce(add,Q(0n))}

export function dyadic(k){integer(k);return Q(1n,1n<<(k>256n?256n:k))}

export function expNegUpper(x){x=nn(x);return min(div(Q(1n),add(Q(1n),x)),dyadic(floorQ(x)))}

export function diffusionExponent(s,R,c){
 s=nn(s);integer(R,1n);c=pos(c);
 return s[0]===0n?null:min(div(Q(R*R),mul(Q(4n),mul(c,s))),Q(R,2n))
}

export function energyTail(s,R,initialEnergy=Q(1n)){
 s=nn(s);integer(R,1n);initialEnergy=nn(initialEnergy);
 const exponent=diffusionExponent(s,R,Q(64n)),fraction=exponent===null?Q(0n):expNegUpper(exponent);
 return {s,R,initialEnergy,exponent,tailFractionUpper:fraction,farEnergyUpper:mul(initialEnergy,fraction),unconditionalNonlinearEnergyTransport:true,nonlinearSmoothingCertified:false,physicalGapCertified:false,continuumCertified:false,scope:"initial defect supported in A; far faces at shared-link graph distance >=R; not a bound for difference of two flows or for equilibrium field regularity"}
}

export function weightedEnergyBudget(s,R,near,far){
 s=nn(s);integer(R,1n);near=nn(near);far=nn(far);
 if(!s[0])return {s,R,near,far,localEnergyUpper:near,exactZeroTime:true};
 const theta=min(Q(1n),div(Q(R),mul(Q(128n),s))),growth=mul(Q(64n),mul(s,pow(theta,2))),net=sub(mul(theta,Q(R)),growth),g=ceilQ(mul(Q(2n),growth)),nearUpper=g<=4096n?mul(near,Q(1n<<g)):near[0]===0n?Q(0n):null,farUpper=mul(far,expNegUpper(net));
 return {s,R,near,far,theta,logNearGrowthUpper:growth,farDecayExponent:net,nearContributionUpper:nearUpper,farContributionUpper:farUpper,localEnergyUpper:nearUpper===null?null:min(add(near,far),add(nearUpper,farUpper)),scope:"near/far split of initial action, no assumption of compact support; distance measured from target face set"}
}

export function curvatureBudget(delta){
 delta=nn(delta);if(cmp(delta,Q(2n))>0)throw Error("chord <=2 required");
 const negScalar=max(Q(0n),sub(div(pow(delta,2),Q(2n)),Q(1n))),sharper=add(mul(Q(12n),delta),mul(Q(16n),negScalar)),linear=mul(Q(28n),delta);
 return {delta,negativeScalarUpper:negScalar,negativeHessianMagnitudeUpper:min(sharper,linear),linearCurvatureCostUpper:linear,scope:"all-field lower Hessian bound at supplied maximum plaquette chord; round spatial metric"}
}

export function sensitivity(s,R,J){
 s=nn(s);integer(R,1n);J=nn(J);
 const exponent=diffusionExponent(s,R,Q(12n)),curvatureCost=mul(Q(28n),J),logUpper=exponent===null?null:sub(curvatureCost,exponent),gain=logUpper===null?Q(0n):logUpper[0]<=0n?expNegUpper(neg(logUpper)):ceilQ(mul(Q(2n),logUpper))<=4096n?Q(1n<<ceilQ(mul(Q(2n),logUpper))):null;
 return {s,R,J,curvatureCost,exponent,logOperatorNormUpper:logUpper,operatorNormUpper:gain,strictDecayCertified:logUpper===null||logUpper[0]<0n,conditionalOnIntegratedMaximumCurvature:true,physicalGapCertified:false,continuumCertified:false,scope:"actual tangent propagator from input link set Y to output X at graph distance >=R; J upper bounds integral of maximum chord along the actual flow trajectory"}
}

export function physicalBudget(a,tau,r,K){
 a=pos(a);tau=pos(tau);r=pos(r);K=nn(K);
 const s=div(tau,pow(a,2)),R=ceilQ(div(r,a)),J=mul(K,tau);
 return {a,tau,r,K,s,R,energy:energyTail(s,R),sensitivity:sensitivity(s,R,J),conditionalOnCurvatureScale:"max chord <= K a^2 along smoothing trajectory",physicalEnergyExponentLower:min(div(pow(r,2),mul(Q(256n),tau)),div(r,mul(Q(2n),a))),physicalSensitivityExponentLower:min(div(pow(r,2),mul(Q(48n),tau)),div(r,mul(Q(2n),a))),actualQuantumCurvatureControlCertified:false,continuumCertified:false}
}

export function verifyEnergy(s,R,E,c){try{return serialize(c)===serialize(energyTail(s,R,E))}catch{return false}}

export function verifySensitivity(s,R,J,c){try{return serialize(c)===serialize(sensitivity(s,R,J))}catch{return false}}

export function verifyPhysical(a,t,r,K,c){try{return serialize(c)===serialize(physicalBudget(a,t,r,K))}catch{return false}}

export function zero4(){return Array(4).fill(Q(0n))}

export function qadd(a,b){return a.map((v,i)=>add(v,b[i]))}

export function qscale(a,s){return a.map(v=>mul(v,s))}

export function norm2(a){return sum(a.map(v=>pow(v,2)))}

export function dot(a,b){return sum(a.map((v,i)=>mul(v,b[i])))}

export function product(xs){return xs.reduce(qmul,basisQuat(0))}

export function rationalField(G,U){if(!Array.isArray(U)||U.length!==G.L.edges||U.some(v=>!unitQuaternion(v)))throw Error("rational unit quaternion field required")}

export function faceJet(ids,U,v){
 const F=[],D=[],DD=[],W=[];
 for(let j=0;j<4;j++){const e=ids[j],u=U[e],x=[Q(0n),...v[e]],d=qmul(u,x),dd=qscale(u,neg(norm2(x)));
  F.push(j<2?u:qconj(u));D.push(j<2?d:qconj(d));DD.push(j<2?dd:qconj(dd));
  W.push(j<2?x:qscale(qmul(qmul(u,x),qconj(u)),Q(-1n)));
 }
 const hol=product(F),transport=W.map((x,j)=>{const suffix=product(F.slice(j+1));return qmul(qmul(qconj(suffix),x),suffix)}),B=transport.reduce(qadd,zero4());
 let second=zero4(),comm=zero4();
 for(let j=0;j<4;j++){
  const a=[...F];a[j]=DD[j];second=qadd(second,product(a));
  for(let k=j+1;k<4;k++){const b=[...F];b[j]=D[j];b[k]=D[k];second=qadd(second,qscale(product(b),Q(2n)));comm=qadd(comm,qadd(qmul(transport[j],transport[k]),qscale(qmul(transport[k],transport[j]),Q(-1n))))}
 }
 const direct=neg(second[0]),formula=sub(mul(hol[0],norm2(B)),qmul(hol,comm)[0]);
 if(cmp(direct,formula))throw Error("exact Hessian identity failed");
 const cost=sub(mul(hol[0],norm2(B)),direct),p=ids.reduce((s,e)=>add(s,norm2(v[e])),Q(0n)),imag=norm2(hol.slice(1)),bound=mul(Q(9n),mul(imag,pow(p,2)));
 if(cmp(pow(cost,2),bound)>0)throw Error("curvature commutator bound failed");
 return {hol,B,comm,direct,formula,commutatorCost:cost,commutatorSquaredUpper:bound,localTangentEnergy:p,verified:true}
}

export function hessianAudit(shape,U,v){
 const G=spatialGeometry(shape);rationalField(G,U);
 if(!Array.isArray(v)||v.length!==G.L.edges||v.some(x=>!Array.isArray(x)||x.length!==3))throw Error("three rational tangent components per link");v=v.map(x=>x.map(rat));
 const jets=G.faces.map(p=>faceJet(p.ids,U,v)),H=sum(jets.map(j=>j.direct)),C=sum(jets.map(j=>norm2(j.B))),maxChord2=jets.map(j=>mul(Q(2n),sub(Q(1n),j.hol[0]))).reduce(max),V=sum(v.map(norm2));
 const delta=Q(2n),c=curvatureBudget(delta),lower=neg(mul(c.negativeHessianMagnitudeUpper,V));
 if(cmp(H,lower)<0)throw Error("global curvature Hessian lower failed");
 return {faces:jets.length,H,transportedCurlEnergy:C,maxChord2,V,coarseHessianLower:lower,verified:true}
}

export function weightedAudit(shape,U,weights,h){
 const G=spatialGeometry(shape);rationalField(G,U);h=nn(h);
 if(!Array.isArray(weights)||weights.length!==G.faces.length)throw Error("one positive rational weight per face");weights=weights.map(pos);
 const inc=Array.from({length:G.L.edges},()=>[]),F=Array.from({length:G.L.edges},()=>Array(3).fill(Q(0n))),W=F.map(v=>[...v]);let E=Q(0n);
 for(let i=0;i<G.faces.length;i++){
  const ids=G.faces[i].ids,f=ids.map((e,j)=>j<2?U[e]:qconj(U[e])),hol=product(f);E=add(E,mul(weights[i],sub(Q(1n),hol[0])));
  for(let j=0;j<4;j++){const e=ids[j],g=[];inc[e].push(weights[i]);for(let k=1;k<=3;k++){const d=qmul(U[e],basisQuat(k)),f1=[...f];f1[j]=j<2?d:qconj(d);g.push(neg(product(f1)[0]))}
   if(cmp(norm2(g),sub(Q(1n),pow(hol[0],2))))throw Error("exact face force identity failed");
   F[e]=qadd(F[e],g);W[e]=qadd(W[e],qscale(g,weights[i]));
  }
 }
 const mins=inc.map(r=>r.reduce(min));
 if(inc.some((r,i)=>cmp(r.reduce(max),mul(add(Q(1n),h),mins[i]))>0))throw Error("weight ratio hypothesis failed");
 const derivative=neg(sum(F.map((v,i)=>dot(v,W[i])))),dissipation=sum(F.map((v,i)=>mul(mins[i],norm2(v)))),rhs=sub(mul(Q(16n),mul(pow(h,2),E)),div(dissipation,Q(2n)));
 if(cmp(derivative,rhs)>0)throw Error("weighted action inequality failed");
 return {E,derivative,dissipation,rhs,verified:true,scope:"exact rational quaternion instantaneous weighted energy check, not an ODE integration"}
}

export function centerAudit(shape){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<2||n%2))throw Error("even spatial extents required");
 const G=spatialGeometry(shape),L=G.L;
 const coords=x=>shape.map((n,j)=>Math.floor(x/L.strides[j])%n),U=Array.from({length:L.edges},(_,e)=>{const x=coords(Math.floor(e/3)),mu=e%3;return [x.slice(0,mu).reduce((a,b)=>a+b,0)%2?-1:1,0,0,0]}),v=Array.from({length:L.edges},(_,e)=>{const x=coords(Math.floor(e/3)),a=x.reduce((s,v)=>s+v,0)%2?-1:1;return a*[1,-1,0][e%3]});
 const stationary=force(G,U).every(v=>v.every(w=>w===0)),allNegative=spatialAction(G,U)===2*G.faces.length,Lv=curlAdjoint(G,curl(G,v));
 if(!stationary||!allNegative||Lv.some((w,i)=>w!==12*v[i]))throw Error("center instability witness failed");
 return {shape,stationary,allNegative,linearizedGrowthRate:12,linearizedAmplification:"exp(12*s)",gaugeCurvatureVariationNonzero:curl(G,v).some(x=>x!==0),verified:true,scope:"exact central stationary configuration, not typical Wilson equilibrium"}
}
