import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive");return x}

export function targetRatio(x){x=pos(x);if(cmp(x,Q(1n))>=0)throw Error("ratio in (0,1)");return x}

export function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("invalid integer");return x}

export function ceilQ(x){x=nn(x);return (x[0]+x[1]-1n)/x[1]}

export function sum(x){return x.reduce(add,Q(0n))}

export function precision(K){if(!Number.isSafeInteger(K)||K<4||K>64)throw Error("log precision 4..64");return K}

export function twistCount(t){count(t);if(t>7n)throw Error("twist mask 1..7");return BigInt(t.toString(2).replace(/0/g,"").length)}

export function plan(beta,L,t,eps){
 beta=nn(beta);count(L,3n);eps=pos(eps);const A=twistCount(t)*L*L;
 const N=beta[0]?max(Q(1n),Q(ceilQ(div(mul(Q(8n*A),beta),eps))))[0]:1n,
 delta=beta[0]?min(Q(A),div(eps,mul(Q(8n),beta))):Q(0n);
 return {beta,L,t,A,eps,subintervals:N,nodeCount:N+1n,absoluteMeanErrorAtEachNode:delta,quadratureWidthUpper:div(mul(Q(4n*A),beta),Q(N)),meanUncertaintyWidthUpper:mul(mul(Q(4n),beta),delta),scope:"certified thermodynamic integration budget; requires actual mean enclosures at each node, not an actual Wilson free-energy evaluation"};
}

export function freeEnergy(beta,A,intervals){
 beta=nn(beta);count(A);if(!Array.isArray(intervals)||intervals.length<2||intervals.length>100001)throw Error("2..100001 nodes");
 const nodes=intervals.map(x=>{if(!Array.isArray(x)||x.length!==2)throw Error("interval pair");const lo=max(Q(-A),rat(x[0])),hi=min(Q(A),rat(x[1]));if(cmp(lo,hi)>0)throw Error("invalid mean interval");return [lo,hi]});
 let l=Q(-A);for(const x of nodes){l=max(l,x[0]);x[0]=l}let h=Q(A);for(let i=nodes.length-1;i>=0;i--){h=min(h,nodes[i][1]);nodes[i][1]=h;if(cmp(nodes[i][0],h)>0)throw Error("inconsistent monotone means")}
 const step=div(mul(Q(2n),beta),Q(BigInt(nodes.length-1))),lo=mul(step,sum(nodes.slice(0,-1).map(x=>x[0]))),hi=mul(step,sum(nodes.slice(1).map(x=>x[1])));
 const lower=max(Q(0n),lo),upper=min(mul(Q(2n*A),beta),hi);if(cmp(lower,upper)>0)throw Error("inconsistent physical twist bounds");
 return {beta,A,subintervals:BigInt(nodes.length-1),lower,upper,width:sub(upper,lower),tightenedNodes:nodes,conditionalOnActualCertifiedNodeMeans:true,fullYangMillsGapCertified:false};
}

export function strong(beta,L){
 beta=nn(beta);count(L,3n);const p=min(Q(1n),mul(Q(2n),beta)),w=mul(Q(80n),p),n=L*L-1n;let R=Q(1n);
 if(cmp(w,Q(1n))<0){let factor;if(n<=4096n)factor=pow(w,Number(n));else{const k=mul(sub(Q(1n),w),Q(n)),bits=k[0]/k[1];factor=Q(1n,1n<<(bits>4096n?4096n:bits))}R=min(Q(1n),div(mul(Q(L*L),mul(p,factor)),sub(Q(1n),w)))}
 const x=mul(Q(4n),R),lo=max(Q(0n),div(sub(Q(1n),x),add(Q(1n),x)));
 return {beta,L,sectorTraceRatioUpper:R,twistedToUntwistedRatioLower:lo,subcritical:cmp(w,Q(1n))<0,actualFiniteWilsonBound:true,scope:"Stage81 finite-circumference bound on isotropic L^4; no weak-coupling uniform extrapolation"};
}

export function classify(F,eta,K=24){
 eta=targetRatio(eta);precision(K);if(!F||!F.lower||!F.upper)throw Error("free-energy interval");const lo=nn(F.lower),hi=nn(F.upper);if(cmp(lo,hi)>0)throw Error("ordered interval required");
 const [cLo,cHi]=logBounds(div(Q(1n),eta),K);
 return {eta,thresholdLower:cLo,thresholdUpper:cHi,status:cmp(hi,cLo)<0?"ratio-above-target":cmp(lo,cHi)>0?"ratio-below-target":"unresolved"};
}

export function bracket(samples,eta,K=24){
 eta=targetRatio(eta);precision(K);if(!Array.isArray(samples)||samples.length<2||samples.length>100001)throw Error("sample budget");const list=samples.map(s=>({beta:nn(s.beta),...classify(s,eta,K)})).sort((a,b)=>cmp(a.beta,b.beta));let best=null,last=null;
 for(const x of list){if(x.status==="ratio-above-target")last=x.beta;else if(last&&x.status==="ratio-below-target"&&cmp(last,x.beta)<0){const width=sub(x.beta,last);if(!best||cmp(width,best.width)<0)best={lowerBeta:last,upperBeta:x.beta,width}}}
 return {eta,bracket:best,existenceCertified:best!==null,uniqueRootCertified:false,monotonicityAssumed:false,scope:"conditional on actual supplied certified free-energy intervals; continuity proves at least one root, not a unique or first root"};
}

export function stepMatching(L,R,small,big){
 count(L,3n);R=pos(R);const check=x=>{if(!x||!x.lowerBeta||!x.upperBeta)throw Error("certified root brackets required");const lo=nn(x.lowerBeta),hi=nn(x.upperBeta);if(cmp(lo,hi)>0)throw Error("ordered bracket");return {lo,hi}};const a=check(small),b=check(big);
 return {L,R,aL:div(R,Q(L)),a2L:div(R,Q(2n*L)),bareBetaIncrementLower:sub(b.lo,a.hi),bareBetaIncrementUpper:sub(b.hi,a.lo),conditionalOnSameChosenRootPrescription:true,asymptoticFreedomCertified:false,fullYangMillsGapCertified:false,scope:"matching a dimensionless twist ratio on two finite cubes; scale convention, not a proof of universal step scaling or unique branch"};
}

export function polynomialMeanBudget(beta,L,t,n){
 beta=nn(beta);count(L,3n);count(n,2n);const A=twistCount(t)*L*L,P=6n*L**4n;
 const k=BigInt((P*A-1n).toString(2).length)+n+1n,degree=[1n,ceilQ(mul(Q(16n),beta)),k].reduce((a,b)=>a>b?a:b);
 return {beta,L,t,A,P,targetMeanError:Q(1n,1n<<(n>4096n?4096n:n)),targetMeanErrorExponent:n,firstOmittedDegree:degree,perPlaquetteDegree:degree-1n,requiresExactPolynomialHaarIntegration:true,materializedTargetExact:n<=4096n,scope:"uniform in interpolation lambda in [-beta,beta]; positive Taylor approximation of full finite Wilson weight; not an implemented full polynomial expansion"};
}

export function binaryAudit(){
 const beta=logBounds(Q(2n),24),means=[Q(-1n,3n),Q(1n,3n),Q(7n,9n)],nodes=means.map(x=>[x,x]),A=1n;
 const c=freeEnergy(beta[0],A,nodes),exact=logBounds(Q(3n,2n),24);
 const widenedUpper=add(c.upper,mul(Q(2n),sub(beta[1],beta[0])));
 if(cmp(c.lower,exact[0])>0||cmp(widenedUpper,exact[1])<0)throw Error("convex quadrature audit");
 return {betaLower:beta[0],betaUpper:beta[1],means,freeEnergyLower:c.lower,freeEnergyUpper:widenedUpper,exactLower:exact[0],exactUpper:exact[1],verified:true,scope:"exact rational two-value interpolation diagnostic, not Wilson partition integration"};
}
