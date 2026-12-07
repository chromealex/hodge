import {Q,add,sub,mul,div,cmp,pow,neg,min,max,sqrtUpper,serialize} from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
import {lattice,shift,plaquetteEdges} from "./lattice.mjs";
import {qmul,qconj,basisQuat,diagnosticField} from "./vacuum-renormalization.mjs";
import {spatialGeometry} from "./spatial-flow.mjs";
import {faceJet} from "./flow-curvature.mjs";
import {entropy,weightedTail,probability} from "./flow-probability.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative rational required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive rational required");return x}

export function count(n,lo=1n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt count");return n}

export function unit(x){x=nn(x);if(cmp(x,Q(1n))>0)throw Error("unit interval required");return x}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function ceilQ(x){x=nn(x);return (x[0]+x[1]-1n)/x[1]}

export function params(){return {faceCurvaturePotential:Q(25n),weightedHessianRow:Q(22n),weightedResolventConstant:Q(40n),weightedPotentialConstant:Q(150n),katoConstant:Q(6000n),initialEnergyDenominator:Q(144000000n),windowDurationCoefficient:Q(1n,16n)}}

export function weightSum(ell){
 count(ell);const h=Q(1n,2n*ell),W=mul(Q(3n),add(add(Q(1n),div(mul(Q(24n),mul(add(Q(1n),h),add(Q(2n),h))),pow(h,3))),div(Q(2n),h)));
 if(cmp(W,Q(2200n*ell**3n))>0)throw Error("weight shell bound");
 return {ell,decay:h,weightSumUpper:W,simpleUpper:Q(2200n*ell**3n)};
}

export function window(ell,eta,energy){
 count(ell);eta=unit(eta);energy=nn(energy);const p=params(),mu=Q(1n,ell*ell),duration=Q(ell*ell,16n),budget=div(pow(eta,2),mul(p.initialEnergyDenominator,Q(ell))),ok=cmp(energy,budget)<=0;
 return {ell,eta,energy,mu,duration,initialWeightedEnergyUpperRequired:budget,certified:ok,katoSquaredUpper:mul(p.initialEnergyDenominator,mul(Q(ell),energy)),growthCostUpper:div(eta,Q(16n)),conditionalOnActualInitialEnergy:true,physicalGapCertified:false,continuumCertified:false,scope:"window on a torus with all extents >=ell; initial weighted action at every base must obey the supplied bound; cumulative flow time <=ell^2/12"};
}

export function locality(totalTime,cost,R){
 totalTime=nn(totalTime);cost=nn(cost);count(R);
 const exponent=totalTime[0]===0n?null:min(div(Q(R*R),mul(Q(88n),totalTime)),Q(R,2n)),logUpper=exponent===null?null:sub(cost,exponent);
 return {totalTime,cost,R,exponent,logNormUpper:logUpper,strictDecay:logUpper===null||logUpper[0]<0n,scope:"gauge-damped tangent propagator, and gauge-invariant output derivatives, conditional on actual Kato form budgets"};
}

export function schedule(ells,etas,energies,R){
 if(!Array.isArray(ells)||ells.length<1||ells.length>128||!Array.isArray(etas)||!Array.isArray(energies)||etas.length!==ells.length||energies.length!==ells.length)throw Error("1..128 scale budgets required");
 count(R);let t=Q(0n),cost=Q(0n);const rows=[];
 for(let j=0;j<ells.length;j++){const ell=count(ells[j]);if(j&&ell!==2n*ells[j-1])throw Error("dyadic schedule required");const c=window(ell,etas[j],energies[j]);t=add(t,c.duration);cost=add(cost,c.growthCostUpper);if(cmp(t,Q(ell*ell,12n))>0)throw Error("cumulative time invariant");rows.push({...c,cumulativeTime:t,cumulativeCost:cost})}
 const ok=rows.every(r=>r.certified);
 return {rows,certified:ok,totalTime:t,totalCostUpper:cost,locality:ok?locality(t,cost,R):null,conditionalOnActualInitialEnergy:true,fullPhysicalFlowCertified:false,continuumCertified:false};
}

export function verifySchedule(ells,etas,energies,R,c){try{return serialize(c)===serialize(schedule(ells,etas,energies,R))}catch{return false}}

export function probabilitySchedule(N,shape,K=24){
 count(N,4n);if((N&(N-1n))!==0n)throw Error("N must be dyadic");const levels=N.toString(2).length;if(levels>128)throw Error("scale count <=128");
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>typeof n!=="bigint"||n<N||n%4n))throw Error("three periodic extents >=N divisible by four");
 const beta=Q(N**5n),e=entropy(beta,shape,K),V=shape.reduce((a,b)=>a*b,1n),ells=Array.from({length:levels},(_,j)=>1n<<BigInt(j)),etas=ells.map(ell=>Q(ell,2n*N)),energies=ells.map((ell,i)=>window(ell,etas[i],Q(0n)).initialWeightedEnergyUpperRequired),s=schedule(ells,etas,energies,N),rows=ells.map((ell,i)=>({ell,eta:etas[i],initialEnergyUpper:energies[i],weight:weightSum(ell),tail:weightedTail(beta,e.entropyUpper,min(Q(3n*V),weightSum(ell).weightSumUpper),energies[i])})),minRate=rows.map(r=>r.tail.rateLower).reduce(min),logCount=logBounds(Q(V*BigInt(levels)),K)[1],failure=probability(sub(minRate,logCount));
 return {N,shape,K,beta,entropyUpper:e.entropyUpper,levels,V,rows,minimumRateLower:minRate,unionLogUpper:logCount,failure,schedule:s,highProbabilityNontrivial:failure.rateLower[0]>0n,conditionalOnActualUV:false,fullPhysicalFlowCertified:false,continuumCertified:false,scope:"actual stationary Wilson initial law, mesoscopic dyadic schedule; simultaneous all-base event only with explicit finite-volume union"};
}

export function verifyProbability(N,shape,c){try{return serialize(c)===serialize(probabilitySchedule(N,shape,c.K))}catch{return false}}

export function fluxWitness(n){
 count(n,4n);return {n,a:Q(1n,n),plaquetteChordInterval:[Q(4n,n),min(Q(2n),Q(7n,n))],flowTime:n*n,integratedChordLower:Q(4n*n),katoPotentialLower:Q(200n*n),stationary:true,scope:"exact abelian-subgroup central-axis uniform magnetic flux, no probability assertion"};
}

export function fluxAudit(n){
 if(!Number.isSafeInteger(n)||n<4||n>16)throw Error("flux geometry audit budget");
 const L=lattice([n,n,n]),phase=Array.from({length:L.edges},(_,e)=>e%3===0?-Math.floor(Math.floor(e/3)/L.strides[1])%n:0),grad=Array(L.edges).fill(0),counts=[0,0,0],mod=x=>((x%n)+n)%n;
 for(let x=0;x<L.sites;x++)for(let mu=0;mu<3;mu++)for(let nu=mu+1;nu<3;nu++){const ids=plaquetteEdges(L,x,mu,nu),h=mod(phase[ids[0]]+phase[ids[1]]-phase[ids[2]]-phase[ids[3]]),want=mu===0&&nu===1?1:0;if(h!==want)throw Error("uniform flux identity");if(h){for(let j=0;j<4;j++)grad[ids[j]]+=j<2?1:-1;counts[0]++}else counts[1]++}
 if(grad.some(x=>x!==0)||counts[0]!==L.sites)throw Error("flux stationarity incidence");
 return {n,faces:3*L.sites,nonzeroFluxFaces:counts[0],signedSineCoefficientsCancel:true,verified:true};
}

export function qa(a,b){return a.map((v,i)=>add(v,b[i]))}

export function qs(a,b){return a.map((v,i)=>sub(v,b[i]))}

export function n2(a){return sum(a.map(x=>pow(x,2)))}

export function ad(u,x){return qmul(qmul(u,x),qconj(u))}

export function dot(a,b){return sum(a.map((x,i)=>mul(x,b[i])))}

export function z4(){return Array(4).fill(Q(0n))}

export function hodgeAudit(shape,flat=false){
 const G=spatialGeometry(shape),L=G.L,U=flat?Array.from({length:L.edges},()=>basisQuat(0)):diagnosticField(L.edges),v=Array.from({length:L.edges},(_,i)=>[Q(0n),Q(BigInt(i%5-2),3n),Q(BigInt(i%3-1),2n),Q(BigInt(i%7-3),5n)]),right=v.map((w,i)=>ad(qconj(U[i]),w).slice(1)),fields=Array.from({length:3},(_,nu)=>Array.from({length:L.sites},(_,x)=>v[3*x+nu]));
 const D=(f,mu)=>f.map((w,x)=>qs(ad(U[3*x+mu],f[shift(L,x,mu)]),w)),Ds=(f,mu)=>f.map((w,x)=>{const y=shift(L,x,mu,-1);return qs(ad(qconj(U[3*y+mu]),f[y]),w)}),full=sum(fields.flatMap(f=>[0,1,2].flatMap(mu=>D(f,mu).map(n2)))),scalar=sum(fields.flatMap(f=>[0,1,2].flatMap(mu=>f.map((w,x)=>{const a=n2(w),b=n2(f[shift(L,x,mu)]);return cmp(a,b)===0?Q(0n):null}))).filter(x=>x!==null)),divs=Array.from({length:L.sites},()=>z4());
 for(let mu=0;mu<3;mu++){const d=Ds(fields[mu],mu);for(let x=0;x<L.sites;x++)divs[x]=qa(divs[x],d[x])}
 let curl=Q(0n),cross=Q(0n),H=Q(0n),potential=Q(0n),faceDiff=Q(0n),commCost=Q(0n);
 for(let mu=0;mu<3;mu++)for(let nu=mu+1;nu<3;nu++){
  const a=D(fields[nu],mu),b=D(fields[mu],nu),c=D(Ds(fields[nu],nu),mu),d=Ds(D(fields[nu],mu),nu);
  for(let x=0;x<L.sites;x++){curl=add(curl,n2(qs(a[x],b[x])));cross=add(cross,mul(Q(2n),dot(fields[mu][x],qs(c[x],d[x]))))}
 }
 for(const p of G.faces){
  const {x,mu,nu,ids}=p,j=faceJet(ids,U,right),d=sqrtUpper(mul(Q(2n),sub(Q(1n),j.hol[0]))),A=qs(D(fields[nu],mu)[x],D(fields[mu],nu)[x]),pEnergy=sum(ids.map(e=>n2(v[e]))),leftB=ad(j.hol,j.B),op=qa(ad(U[3*x+nu],fields[mu][shift(L,x,nu)]),fields[nu][x]),formula=qa(A,qs(op,ad(j.hol,op)));
  if(leftB.some((w,i)=>cmp(w,formula[i])))throw Error("left curl identity");
  if(cmp(j.direct,sub(n2(A),mul(Q(19n),mul(d,pEnergy))))<0)throw Error("face Hessian lower");
  H=add(H,j.direct);faceDiff=add(faceDiff,sub(j.direct,n2(A)));potential=add(potential,mul(Q(25n),mul(d,pEnergy)));commCost=add(commCost,mul(Q(2n),mul(d,add(n2(v[ids[2]]),n2(v[ids[1]])))));
 }
 const divergence=sum(divs.map(n2)),damped=add(H,divergence);
 if(cmp(add(curl,divergence),add(full,cross))||cmp(cross,neg(commCost))<0||cmp(damped,sub(full,potential))<0)throw Error("covariant Hodge lower");
 return {shape,flat,fullCovariantEnergy:full,curlEnergy:curl,divergenceEnergy:divergence,commutator:cross,hessian:H,dampedHessian:damped,potentialUpper:potential,verified:true};
}

export function resolventAudit(n,mu,A,B){
 if(!Number.isSafeInteger(n)||n<4||n%2||n>32)throw Error("even scalar torus budget");mu=pos(mu);A=nn(A);B=nn(B);if(cmp(B,A)>0)throw Error("nonnegative potential required");
 const L=lattice([n,4,4]),sign=x=>x%2?-1n:1n,V=Array.from({length:L.sites},(_,x)=>add(A,mul(Q(sign(x)),B))),w=Array.from({length:L.sites},(_,x)=>add(div(A,mu),div(mul(Q(sign(x)),B),add(mu,Q(4n))))),apply=(f,x)=>{let r=mul(add(mu,Q(6n)),f[x]);for(let k=0;k<3;k++)r=sub(r,add(f[shift(L,x,k)],f[shift(L,x,k,-1)]));return r};
 if(w.some((r,x)=>r[0]<0n||cmp(apply(w,x),V[x])))throw Error("resolvent identity");
 const eta=w.reduce(max);
 // Positive resolvent Schur bound checked on a deterministic rational trial.
 const u=V.map((_,x)=>Q(BigInt(x%11-5),3n)),form=sum(u.map((r,x)=>mul(r,apply(u,x)))),pot=sum(u.map((r,x)=>mul(V[x],pow(r,2))));
 if(cmp(pot,mul(eta,form))>0)throw Error("Kato form bound");
 return {mu,A,B,eta,trialForm:form,trialPotential:pot,verified:true,scope:"exact scalar torus resolvent for constant plus alternating mode"};
}
