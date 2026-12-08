import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function positive(x){x=nn(x);if(!x[0])throw Error("positive required");return x}

export function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("invalid count");return x}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function goodAngle(beta,d){
 beta=nn(beta);d=positive(d);if(cmp(d,Q(2n))>0)throw Error("deficit threshold 0<d<=2");
 const lambda=max(Q(3n),sub(mul(beta,sub(Q(4n),d)),Q(3n)));
 return {beta,d,minimumSingleLinkField:mul(beta,sub(Q(4n),d)),tiltedPoincareLower:lambda,goodExteriorPairAngleUpper:min(Q(1n),div(beta,lambda)),uniformInvariantPairAngleLower:beta[0]?max(Q(0n),sub(Q(1n),div(Q(3n),mul(Q(2n),beta)))):Q(0n),actualWilsonGoodExteriorBound:true,fullYangMillsGapCertified:false,scope:"pair angle upper on good exterior, lower for full global invariant-space anticommutator constant; not a collective gap"};
}

export function probability(beta,d,shape,K=24){
 const a=goodAngle(beta,d);beta=a.beta;d=a.d;if(cmp(beta,Q(8n))<0||!Array.isArray(shape)||shape.length!==4||shape.some(x=>typeof x!=="bigint"||x<4n||x%4n))throw Error("Stage53 beta>=8 and extents divisible by 4");
 if(!Number.isSafeInteger(K)||K<4||K>64)throw Error("log precision 4..64");
 const V=shape.reduce((x,y)=>x*y,1n),l2=logBounds(Q(2n),K)[1],lb=logBounds(div(beta,Q(8n)),K)[1],B=add(Q(1n),add(mul(add(Q(6n),Q(2n,V)),l2),mul(Q(1n,4n),mul(lb,sum(shape.map(x=>Q(1n,x))))))),R=max(Q(0n),sub(mul(Q(7n,160n),mul(beta,d)),mul(Q(24n),B))),b=div(R,l2),bits=b[0]/b[1],cap=bits>4096n?4096n:bits,p=min(Q(1n),Q(10n,1n<<cap));
 return {...a,shape,V,K,entropyUpper:B,witnessFaceDefectThreshold:div(d,Q(5n)),witnessRateLower:R,decayBits:bits,badPairProbabilityUpper:p,scope:"actual untwisted Wilson exterior marginal; rare-event bound not a conditional-energy bound"};
}

export function jointBudget(beta,d,shape,k,K=24){
 count(k);const c=probability(beta,d,shape,K),m=(k+71n)/72n,exponent=c.decayBits*m,unionBits=4n*k,net=exponent-unionBits;
 return {...c,k,distinctWitnessFacesLower:m,witnessChoiceLog2Upper:unionBits,jointProbabilityUpper:net>0n?Q(1n,1n<<(net>4096n?4096n:net)):Q(1n),jointDecayBitsLower:net>0n?net:0n,scope:"distinct neighboring unordered pairs; product bound by Stage53 witness faces; no independence or energy-weighted estimate"};
}

export function energyBudget(beta,d,shape,totalPairWeight,osc,K=24){
 const c=probability(beta,d,shape,K);totalPairWeight=nn(totalPairWeight);osc=nn(osc);
 // each coordinate conditional variance <= osc^2/4; two such terms per pair
 const err=mul(mul(sub(Q(1n),c.goodExteriorPairAngleUpper),c.badPairProbabilityUpper),mul(totalPairWeight,div(pow(osc,2),Q(2n))));
 return {...c,totalPairWeight,osc,absoluteBadAnticommutatorPenaltyUpper:err,relativePenaltyCertified:false,scope:"absolute error for bounded f with stated global oscillation; not a spectral form lower uniformly in f"};
}

export function pairGeometry(L=4){
 if(!Number.isSafeInteger(L)||L<4||L>8)throw Error("geometry L=4..8");
 const S=[1,L,L*L,L**3],V=L**4,coord=x=>S.map(s=>Math.floor(x/s)%L),step=(x,i,d=1)=>x+(((coord(x)[i]+d+L)%L)-coord(x)[i])*S[i],e=0,f=4*L,faces=[];
 for(let x=0;x<V;x++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)faces.push([4*x+i,4*step(x,i)+j,4*step(x,j)+i,4*x+j]);
 const ep=faces.filter(p=>p.includes(e)),fp=faces.filter(p=>p.includes(f)),other=(ps,a,b)=>ps.filter(p=>!p.includes(b)).map(p=>p.find(x=>x%4===0&&x!==a)),E=other(ep,e,f),F=other(fp,f,e),assigned=new Set([...E,...F,e,f]);
 if(assigned.size!==12||E.length!==5||F.length!==5)throw Error("staple geometry");
 // A fixed return path from the target of each hidden link to its source, using only identity exterior edges.
 const path=a=>{const x=a/4,y=step(x,0),b=2*S[2],goal=step(b,0),p=[],walk=(u,i,d)=>{const v=step(u,i,d);p.push({edge:4*(d===1?u:v)+i,sign:d});return v};
 let z=y;while(coord(z)[1]!==0)z=walk(z,1,-1);while(coord(z)[2]!==2)z=walk(z,2,1);if(z!==goal)throw Error("return target");z=walk(z,0,-1);if(z!==b)throw Error("crossing");while(coord(z)[2]!==0)z=walk(z,2,-1);while(coord(z)[1]!==coord(x)[1])z=walk(z,1,1);if(z!==x||p.some(s=>assigned.has(s.edge)))throw Error("return path");return p};
 return {L,e,f,assigned:[...assigned],returnE:path(e),returnF:path(f),verified:true,scope:"two actual exterior-only identity return paths at frustrated witness; traced loop observables globally gauge invariant"};
}

export function fiberAudit(m){
 m=nn(m);if(cmp(m,Q(1n))>=0)throw Error("m<1");
 // Two coordinates have variance 1/4 and covariance m/4.
 const variance=div(add(Q(1n),m),Q(2n)),energy=mul(sub(Q(1n),m),variance),anti=neg(mul(m,energy));
 return {m,variance,energy,anticommutatorForm:anti,angleRequired:div(neg(anti),energy),verified:true,scope:"exact pair eigenfunction moment identity; m is tilted Haar mean, not computed numerically"};
}

export function localizationAudit(p,m){
 p=positive(p);if(cmp(p,Q(1n))>0)throw Error("probability <=1");const a=fiberAudit(m),v=mul(p,a.variance),e=mul(p,a.energy),cross=mul(p,a.anticommutatorForm);
 return {p,m,localizedVariance:v,localizedEnergy:e,localizedCross:cross,localizedRequiredAngle:div(neg(cross),e),verified:true,scope:"algebraic illustration of cancellation of rare exterior probability, no estimate on other-link update cost"};
}

export function verify(beta,d,shape,c){try{return serialize(c)===serialize(probability(beta,d,shape,c.K))}catch{return false}}
