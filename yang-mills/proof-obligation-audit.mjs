import {Q,add,sub,mul,div,cmp,pow,neg,min,max,sqrtUpper,serialize} from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive required");return x}

export function unit(x){x=nn(x);if(cmp(x,Q(1n))>0)throw Error("unit interval");return x}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function bitsCheck(bits){if(!Number.isSafeInteger(bits)||bits<8||bits>128)throw Error("sqrt precision 8..128");return bits}

export function sqrtLower(x,bits=64){x=nn(x);bitsCheck(bits);return x[0]?div(x,sqrtUpper(x,bits)):Q(0n)}

export function spectralBound(p,T,bits=64,K=24){
 p=unit(p);T=pos(T);bitsCheck(bits);if(!Number.isSafeInteger(K)||K<4||K>64)throw Error("log precision 4..64");
 const informative=cmp(p,Q(1n,2n))>0;
 const r=informative?div(sub(Q(1n),p),add(p,sqrtLower(sub(mul(Q(2n),p),Q(1n)),bits))):Q(1n);
 const gap=r[0]?div(max(Q(0n),logBounds(div(Q(1n),r),K)[0]),T):null;
 return {p,T,bits,K,blockedExcitedRatioUpper:r,linearPhysicalGapLower:div(sub(Q(1n),r),T),logPhysicalGapLower:gap,zeroExcitedUpper:!r[0],informative,conditionalOnActualFullTracePurity:true,fullYangMillsGapCertified:false,scope:"actual finite physical transfer if p is certified LOWER for trace(T^2n)/trace(T^n)^2; T denotes physical block time in this output"};
}

export function fromIntervals(Z1,Z2,T,bits=64,K=24){
 if(!Array.isArray(Z1)||!Array.isArray(Z2)||Z1.length!==2||Z2.length!==2)throw Error("two ordered positive trace intervals");
 const a=Z1.map(pos),b=Z2.map(pos);if(cmp(a[0],a[1])>0||cmp(b[0],b[1])>0)throw Error("ordered intervals");
 const p=div(b[0],pow(a[1],2)),hi=min(Q(1n),div(b[1],pow(a[0],2)));
 if(cmp(p,hi)>0)throw Error("inconsistent trace intervals");
 return {Z1:a,Z2:b,purityLower:p,purityUpper:hi,...spectralBound(p,T,bits,K)};
}

export function sectorBound(p0,R,S,T,bits=64,K=24){
 p0=pos(p0);unit(p0);T=pos(T);bitsCheck(bits);
 if(!Array.isArray(R)||!Array.isArray(S)||R.length!==7||S.length!==7)throw Error("seven odd sector trace bounds required");
 R=R.map(nn);S=S.map(nn);const ev=spectralBound(p0,T,bits,K),odd=R.map((r,i)=>min(Q(1n),min(div(r,p0),div(sqrtUpper(S[i],bits),p0)))),full=max(ev.blockedExcitedRatioUpper,odd.reduce(max,Q(0n))),lg=full[0]?div(max(Q(0n),logBounds(div(Q(1n),full),K)[0]),T):null;
 return {p0,R,S,T,bits,K,evenRatioUpper:ev.blockedExcitedRatioUpper,oddRatioUppers:odd,fullRatioUpper:full,logPhysicalGapLower:lg,conditionalOnActualSectorTraceBounds:true,fullYangMillsGapCertified:false,scope:"p0=even purity lower, R=upper Tr_odd(T^n)/Tr_even(T^n), S=upper Tr_odd(T^2n)/Tr_even(T^n)^2; no computed Wilson data"};
}

export function verify(p,T,c){try{return serialize(c)===serialize(spectralBound(p,T,c.bits,c.K))}catch{return false}}

export function traceData(values){
 if(!Array.isArray(values)||values.length<1||values.length>4096)throw Error("eigenvalue list");values=values.map(nn).sort((a,b)=>-cmp(a,b));if(!values[0][0])throw Error("nonzero operator");
 const a=sum(values),b=sum(values.map(x=>pow(x,2))),r=values.length>1?div(values[1],values[0]):Q(0n),p=div(b,pow(a,2)),bound=spectralBound(p,Q(1n));if(cmp(r,bound.blockedExcitedRatioUpper)>0)throw Error("purity bound");return {values,trace:a,traceSquaredOperator:b,purity:p,actualExcitedRatio:r,bound:bound.blockedExcitedRatioUpper,verified:true};
}

export function parity(x){let z=0;while(x){z^=1;x&=x-1n}return z}

export function twistAudit(eps){
 eps=pos(eps);if(cmp(eps,Q(1n,2n))>0)throw Error("epsilon <=1/2");
 const even=[Q(1n),sub(Q(1n),eps),eps],odd=Array.from({length:7},()=>[Q(2n,9n)]),sector=[even,...odd],z=sector.map(sum),total=sum(z);
 const twists=Array.from({length:7},(_,i)=>div(sum(z.map((x,j)=>parity(BigInt(i+1)&BigInt(j))?neg(x):x)),total));
 if(twists.some(x=>cmp(x,Q(1n,2n))))throw Error("matching counterexample");
 return {eps,sectorTraces:z,twistRatios:twists,fullExcitedRatio:sub(Q(1n),eps),evenPurity:traceData(even).purity,fullPurity:traceData(sector.flat()).purity,verified:true,scope:"positive finite abstract center-symmetric spectral model; not SU(2) Wilson theory"};
}

export function thermodynamicAudit(r,M){r=pos(r);if(cmp(r,Q(1n))>=0||typeof M!=="bigint"||M<1n||M>4096n)throw Error("r<1; M=1..4096");const p=div(add(Q(1n),pow(r,2)),pow(add(Q(1n),r),2));return {r,M,fullExcitedRatio:r,oneFactorPurity:p,productPurity:pow(p,Number(M)),scope:"tensor product positive transfer: constant spectral gap despite purity tending to zero at fixed blocked time"}}

export function auditMap(){return [
 {name:"physical finite-cutoff transfer",stages:"01,27",status:"paper-derived",gate:"positive trace-class, actual gauge projection"},
 {name:"strong-coupling uniform gap",stages:"42,43",status:"paper-derived",gate:"small-beta interval only"},
 {name:"weak-coupling UV scale",stages:"17,89-91",status:"open",gate:"prove actual beta_L -> infinity and controlled scale matching or independent scale"},
 {name:"full collective gap",stages:"68-80,81-88",status:"open",gate:"uniform actual blocked transfer bound at physical time, every sector"},
 {name:"continuum reconstruction",stages:"17,51",status:"open",gate:"renormalized OS correlations, time continuity, nontriviality, relativistic covariance, thermodynamic limit"},
 {name:"all compact simple groups",stages:"17",status:"open",gate:"extension beyond SU(2)"}
 ]}
