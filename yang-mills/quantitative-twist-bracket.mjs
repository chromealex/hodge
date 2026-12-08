import {Q,cmp,div,serialize} from "./two-plaquettes.mjs";
import {strong} from "./twist-scale-setting.mjs";
export function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("invalid integer");return x}

export function ceilLog2(n){count(n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

export function ceilDiv(n,d){count(n,0n);count(d);return (n+d-1n)/d}

export function ratio(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<=0n||x[0]>=x[1])throw Error("target in (0,1)");return Q(...x)}

export function geometry(L){count(L,3n);const V=L**4n,P=6n*V,D=3n*V+1n,K=128n*L*L,r=9n*V,n=ceilDiv(r,2n),q2=r-3n;
 const upperBits=r*ceilLog2(128n*K)+1n+n*ceilLog2(n),lowerBits=8n+3n*(D-4n)+ceilDiv(q2,2n)*ceilLog2(8n*P),B=upperBits+lowerBits;
 return {L,V,P,D,K,twistedCodimension:r,untwistedTubeCodimension:q2,gammaCeiling:n,twistedPrefactorBits:upperBits,untwistedInversePrefactorBits:lowerBits,ratioPrefactorBits:B,actualFiniteVolumeBound:true,uniformInVolume:false,fullYangMillsGapCertified:false}}

export function upperCrossing(L,eta){eta=ratio(eta);const c=geometry(L),j=ceilLog2(ceilDiv(eta[1],eta[0]))+1n,k=ceilDiv(2n*(c.ratioPrefactorBits+j),3n);return {...c,eta,targetDecayBits:j,upperBetaExponent:k,upperBeta:k<=4096n?1n<<k:null,upperBetaExpression:`2^${k}`,strictBelowTarget:true,scope:"explicit sufficient upper endpoint; not computed matching root or logarithmic running"}}

export function bracket(L,eta){eta=ratio(eta);const upper=upperCrossing(L,eta);let low=Q(1n,1000n),lower=strong(low,L).twistedToUntwistedRatioLower; // halve until certified
 let tries=0;while(cmp(lower,eta)<=0&&tries<128){low=div(low,Q(2n));lower=strong(low,L).twistedToUntwistedRatioLower;tries++}
 return {lowerBeta:cmp(lower,eta)>0?low:null,ratioLowerAtLowerBeta:lower,upperBeta:upper.upperBeta,upperBetaExpression:upper.upperBetaExpression,upperBetaExponent:upper.upperBetaExponent,existenceCertified:true,positiveLowerCertified:cmp(lower,eta)>0,uniqueRootCertified:false,asymptoticFreedomCertified:false,scope:"all roots below upper endpoint; no uniqueness. If lower side unresolved, beta=0 is exact above target."}}

export function verify(L,eta,c){try{return serialize(c)===serialize(upperCrossing(L,eta))}catch{return false}}

export function qmul(a,b){return [a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]]}

export function pairAudit(){const I=[1,0,0,0],A=[0,1,0,0],B=[0,0,1,0],C=[0,0,0,1],xs=[I,A,B,C];const norm2=x=>x.reduce((s,v)=>s+v*v,0),subv=(x,y)=>x.map((v,i)=>v-y[i]),addv=(x,y)=>x.map((v,i)=>v+y[i]);for(const x of xs){const comm=norm2(subv(qmul(x,A),qmul(A,x))),anti=norm2(addv(qmul(x,B),qmul(B,x)));if(comm!==4*(x[2]**2+x[3]**2)||anti!==4*(x[0]**2+x[2]**2))throw Error("component identity")}return {verified:true,scope:"exact quaternion identities at basis vectors"}}
