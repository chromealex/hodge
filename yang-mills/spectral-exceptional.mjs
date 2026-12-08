import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
import {entropy,momentParameters} from "./flow-probability.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive required");return x}

export function unit(x){x=nn(x);if(cmp(x,Q(1n))>0)throw Error("unit interval required");return x}

export function count(x){if(typeof x!=="bigint"||x<1n)throw Error("positive BigInt required");return x}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function tail(rate){rate=max(Q(0n),rat(rate));const k=rate[0]/rate[1];return {rateLower:rate,dyadicExponent:k,upper:min(div(Q(1n),add(Q(1n),rate)),Q(1n,1n<<(k>4096n?4096n:k)))}}

export function energyBand(a,E,B=1n){return mul(mul(pos(a),nn(E)),Q(count(B)))}

export function fromRate(R,a,E,B=1n){R=nn(R);const timeEnergy=energyBand(a,E,B),rate=sub(R,timeEnergy);return {R,a,E,B,timeEnergy,...tail(rate),actualBandMassUpper:tail(rate).upper,nontrivial:rate[0]>0n,scope:"given repeated stationary path event upper exp(-n R), actual energy band of P; compression uses P^B, not power of a compression"}}

export function weightedBand(beta,shape,W,x,a,E,B=1n,K=24){
 W=nn(W);x=nn(x);const en=entropy(beta,shape,K),p=momentParameters(en.beta,en.entropyUpper),charge=mul(p.mgfParameter,x),cost=mul(p.mgfCostPerUnitWeight,W),R=max(Q(0n),sub(charge,cost)),b=fromRate(R,a,E,B);
 return {entropy:en,W,x,charge,cost,rawRate:sub(charge,cost),...b,actualWilsonBound:true,physicalGapCertified:false,continuumCertified:false,scope:"spectral band probability of weighted slice defect >=x, deterministic weights in [0,1] with sum <=W; all extents divisible by four; stationary physical transfer"};
}

export function mixedBand(beta,shape,thresholds,a,E,B=1n,K=24){
 if(!Array.isArray(thresholds)||thresholds.length<1||thresholds.length>100000)throw Error("threshold list budget");
 thresholds=thresholds.map(nn);if(thresholds.some(x=>cmp(x,Q(2n))>0))throw Error("defect <=2 required");
 const en=entropy(beta,shape,K),p=momentParameters(en.beta,en.entropyUpper);if(BigInt(thresholds.length)>3n*en.V)throw Error("too many distinct spatial faces");
 const R=mul(p.jointRateCoefficient,sum(thresholds.map(x=>max(Q(0n),sub(x,p.defectThreshold)))));
 return {entropy:en,thresholds,...fromRate(R,a,E,B),actualWilsonBound:true,physicalGapCertified:false,continuumCertified:false,scope:"prescribed distinct spatial plaquettes, thresholds for defect 1-s_p"};
}

export function clusterBand(beta,shape,delta,j,a,E,anywhere=false,B=1n,K=24){
 delta=pos(delta);if(cmp(delta,Q(2n))>0||typeof anywhere!=="boolean")throw Error("chord <=2 and Boolean anywhere");count(j);
 const en=entropy(beta,shape,K),p=momentParameters(en.beta,en.entropyUpper),M=3n*en.V;if(j>M)throw Error("cluster size exceeds face count");
 const single=mul(p.jointRateCoefficient,max(Q(0n),sub(div(pow(delta,2),Q(2n)),p.defectThreshold))),animal=logBounds(Q(48n),K)[1],root=anywhere?logBounds(Q(M),K)[1]:Q(0n),raw=sub(sub(mul(Q(j),single),mul(Q(j-1n),animal)),root),band=fromRate(max(Q(0n),raw),a,E,B);
 return {entropy:en,delta,j,anywhere,rawRate:raw,perFaceRate:single,animalLogUpper:animal,rootLogUpper:root,...band,actualWilsonBound:true,physicalGapCertified:false,continuumCertified:false,scope:"rooted or anywhere spatial connected component of large initial plaquette chords in an arbitrary normalized low-energy physical band vector"};
}

export function rowBridge(q0,m,r){q0=unit(q0);m=unit(m);r=unit(r);const u=add(q0,mul(sub(Q(1n),q0),m));return {q0,m,r,ratioUpper:u,excludesBand:cmp(u,r)<0,conditionalOnActualRowBound:true,continuumCertified:false}}

export function verifyWeighted(beta,shape,W,x,a,E,B,c){try{return serialize(c)===serialize(weightedBand(beta,shape,W,x,a,E,B,c.entropy.K))}catch{return false}}

export function twoState(mu,lambda,n){
 mu=unit(mu);lambda=unit(lambda);if(mu[0]===0n||cmp(mu,Q(1n))===0||!Number.isSafeInteger(n)||n<1||n>512)throw Error("two-state budget");
 const stay=add(mu,mul(sub(Q(1n),mu),lambda)),history=mul(mu,pow(stay,n-1)),centeredMass=sub(Q(1n),mu),bound=lambda[0]?min(Q(1n),div(stay,lambda)):Q(1n);
 if(cmp(centeredMass,bound)>0)throw Error("compression mass inequality");
 return {mu,lambda,n,stay,history,centeredMass,compressionMassUpper:bound,verified:true,scope:"two-state reversible positive Markov toy; not Wilson spectrum"}
}

export function tiltedTwoState(mu,lambda,z){
 mu=unit(mu);lambda=unit(lambda);z=pos(z);if(mu[0]===0n||cmp(mu,Q(1n))===0||cmp(z,Q(1n))<0)throw Error("two-state budget");
 // e^(alpha X)=z on exceptional state; exact symmetric tilted operator's
 // trace bounds its norm; on a unit centered eigenfunction the tilted norm is
 // z*(1-mu)+mu.  P>=lambda E gives the lower on the tilted operator.
 const p00=add(sub(Q(1n),mu),mul(mu,lambda)),p11=add(mu,mul(sub(Q(1n),mu),lambda)),trace=add(p00,mul(z,p11)),weighted=add(mu,mul(z,sub(Q(1n),mu)));
 if(cmp(mul(lambda,weighted),trace)>0)throw Error("tilt spectral comparison");
 return {traceUpper:trace,weightedBandMoment:weighted,verified:true};
}
