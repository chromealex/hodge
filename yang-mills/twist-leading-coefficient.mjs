import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative");return x}

export function geometry(L,t){if(typeof L!=="bigint"||L<3n||typeof t!=="bigint"||t<1n||t>7n)throw Error("L>=3 and nonzero electric twist");const h=BigInt(t.toString(2).replace(/0/g,"").length),A=L*L,P=6n*L**4n;return {L,t,h,A,P,minimalSheets:h*A,firstDifferentDegree:A,leadingCoefficientExpression:`${2n*h*A} / 4^${A}`,fixedVolume:true,fullYangMillsGapCertified:false}}

export function factorial(n){if(typeof n!=="bigint"||n<0n||n>4097n)throw Error("factorial budget");let x=1n;for(let i=2n;i<=n;i++)x*=i;return x}

export function coefficient(L,t){const g=geometry(L,t);return {...g,leadingCoefficient:g.A<=4096n?Q(2n*g.minimalSheets,4n**g.A):null,scope:"first coefficient of 1-Z_t/Z_0 at beta=0; exact finite-lattice expansion"}}

export function enclosure(L,t,beta){const g=coefficient(L,t);beta=nn(beta);if(g.leadingCoefficient===null)throw Error("materialized degree <=4096");const x=mul(beta,Q(g.P));if(cmp(x,Q(1n,2n))>0)throw Error("requires beta*P<=1/2");
 const a=Number(g.A),D=mul(g.leadingCoefficient,pow(beta,a)),R=div(mul(Q(4n),pow(x,a+1)),Q(factorial(g.A+1n))),Zmax=add(Q(1n),pow(x,2)),lower=div(max(Q(0n),sub(D,R)),Zmax),upper=min(Q(1n),add(D,R));
 const Dp=mul(mul(g.leadingCoefficient,Q(g.A)),pow(beta,a-1)),Rp=div(mul(Q(4n*g.P),pow(x,a)),Q(factorial(g.A))),zprime=mul(Q(2n*g.P),x),raw=sub(Dp,Rp),derivativeLower=sub(cmp(raw,Q(0n))>=0?div(raw,Zmax):raw,mul(add(D,R),zprime));
 return {...g,beta,x,leadingDeficit:D,remainderUpper:R,untwistedNormalizerUpper:Zmax,deficitLower:lower,deficitUpper:upper,ratioLower:sub(Q(1n),upper),ratioUpper:sub(Q(1n),lower),deficitDerivativeLower:derivativeLower,strictlyIncreasingCertified:derivativeLower[0]>0n,actualFiniteWilsonEnclosure:true,scope:"finite-volume strong-coupling Taylor enclosure; extremely small beta may be required for nontrivial lower"};
}

export function localInterval(L,t){const g=coefficient(L,t);if(g.leadingCoefficient===null)throw Error("materialized degree <=4096");const C=g.leadingCoefficient,F=Q(factorial(g.A+1n)),P=Q(g.P),Ppow=pow(P,Number(g.A+1n));
 // R <= D/4, R' <= D'/2 (the latter follows for A>=1 from R'/D'=(A+1)/A*R/D).
 const b=min(Q(1n,2n*g.P),div(mul(C,F),mul(Q(16n),Ppow))),e=enclosure(L,t,b);
 if(!e.strictlyIncreasingCertified||cmp(e.remainderUpper,div(e.leadingDeficit,Q(4n)))>0)throw Error("local crossing interval");
 return {...g,betaMax:b,deficitAtEndpointLower:e.deficitLower,deficitAtEndpointUpper:e.deficitUpper,strictMonotonicityOnOpenInterval:true,scope:"for every beta in (0,betaMax], same relative remainder bounds and derivative sign; not a weak-coupling root bound"};
}

export function nearOne(L,t,eta){eta=rat(eta);if(eta[0]<=0n||cmp(eta,Q(1n))>=0)throw Error("eta in (0,1)");const c=localInterval(L,t),d=sub(Q(1n),eta),ok=cmp(d,c.deficitAtEndpointLower)<0;return {...c,eta,deficitTarget:d,uniqueLocalRootCertified:ok,globalUniquenessCertified:false,betaPowerLower:ok?div(mul(Q(4n,5n),d),c.leadingCoefficient):null,betaPowerUpper:ok?div(mul(Q(5n,3n),d),c.leadingCoefficient):null,scope:"bounds on beta_L^L^2 for first crossing near eta=1 at fixed L; no scaling prediction for fixed eta and L->infinity"}}

export function mulQuat(a,b){return [a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]]}

export function conj(a){return [a[0],-a[1],-a[2],-a[3]]}

export function sheetAudit(){
 // Four basis quaternions give EXACT second moments of Haar. Each link enters twice.
 const B=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]],faces=[];
 for(let y=0;y<2;y++)for(let x=0;x<2;x++){const v=2*y+x,rx=2*y+(1-x),uy=2*(1-y)+x;faces.push([2*v,2*rx+1,2*uy,2*v+1])}
 let total=0n;for(let m=0;m<65536;m++){const U=Array.from({length:8},(_,i)=>B[(m>>(2*i))&3]);let s=1;for(const f of faces){const [a,b,c,d]=f.map(i=>U[i]);s*=mulQuat(mulQuat(mulQuat(a,b),conj(c)),conj(d))[0];if(!s)break}total+=BigInt(s)}
 const expectation=Q(total,65536n);if(cmp(expectation,Q(1n,256n)))throw Error("minimal sheet integral");return {shape:[2,2],assignments:65536,integral:expectation,twistedIntegral:neg(expectation),verified:true,scope:"exact Haar second-moment integration of a four-plaquette oriented torus sheet, not a four-dimensional partition evaluation"};
}

export function verify(L,t,beta,c){try{return serialize(c)===serialize(enclosure(L,t,beta))}catch{return false}}
