import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
import {parity,solve,lattice} from "./winding-surface-sectors.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative");return x}

export function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("integer budget");return x}

export function floorQ(x){x=nn(x);return x[0]/x[1]}

export function sum(x){return x.reduce(add,Q(0n))}

export function shapeCheck(s){if(!Array.isArray(s)||s.length!==4||s.some(x=>typeof x!=="bigint"||x<4n||x%4n))throw Error("four extents divisible by four required");return [...s]}

export function vacancy(beta,shape,K=24){
 beta=nn(beta);shape=shapeCheck(shape);if(cmp(beta,Q(8n))<0)throw Error("Stage53 requires beta>=8");if(!Number.isSafeInteger(K)||K<4||K>64)throw Error("log precision 4..64");
 const V=shape.reduce((x,y)=>x*y,1n),log2=logBounds(Q(2n),K)[1],lb=logBounds(div(beta,Q(8n)),K)[1],B=add(Q(1n),add(mul(add(Q(6n),Q(2n,V)),log2),mul(Q(1n,4n),mul(lb,sum(shape.map(L=>Q(1n,L))))))),R=max(Q(0n),sub(mul(Q(7n,64n),beta),mul(Q(24n),B))),k=floorQ(div(R,log2)),p=k<=4096n?min(Q(1n),Q(2n,1n<<k)):Q(1n,1n<<4095n);
 return {beta,shape,V,K,entropyUpper:B,badFaceRateLower:R,decayBits:k,vacancyOrthantUpper:p,actualUntwistedWilsonBound:true,scope:"conditional independent occupation given actual untwisted links; Stage53 joint upper orthant, not independent vacancy domination"};
}

export function homologyBudget(beta,shape,K=24){
 const v=vacancy(beta,shape,K),V=v.V,minArea=shape.slice(0,3).map(L=>V/(L*shape[3])).reduce((a,b)=>a<b?a:b),w=mul(Q(80n),v.vacancyOrthantUpper),subcritical=cmp(w,Q(1n))<0;
 // Use exact powers for small areas; for large areas weaken via dyadic bound on 80p.
 let error=Q(1n),bits=0n,symbolic=null;
 if(subcritical){
  if(minArea<=4096n)error=min(Q(1n),div(mul(Q(6n*V),mul(v.vacancyOrthantUpper,pow(w,Number(minArea-1n)))),sub(Q(1n),w)));
  else {
   const d=sub(Q(1n),w);
   // w^n <= exp[-d*n] <= 2^-floor(d*n); cap exponent to keep rational materialization bounded.
   bits=floorQ(mul(d,Q(minArea-1n)));const k=bits>4096n?4096n:bits;
   error=min(Q(1n),div(mul(Q(6n*V,1n<<k),v.vacancyOrthantUpper),d));symbolic=`min(1, 6*${V}*p/(1-80p)*2^(-${bits}))`;
  }
 }
 const full=sub(Q(1n),error);return {...v,minimumDualArea:minArea,connectedGrowth:80,subcriticalVacancies:subcritical,untwistedFailureUpper:error,untwistedFullHomologyLower:full,evenAuxFullHomologyLower:div(full,Q(8n)),largeAreaDampingBits:bits,symbolic,fullYangMillsGapCertified:false,scope:"lower bound on unsigned winding presence, not a sector energy lower; finite four-torus, no N->infinity estimate"};
}

export function verifyBudget(beta,shape,c){try{return serialize(c)===serialize(homologyBudget(beta,shape,c.K))}catch{return false}}

export function qmul(a,b){return [a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]]}

export function conj(a){return [a[0],-a[1],-a[2],-a[3]]}

export function flatTwist(shape,t){
 const g=lattice(shape);if(g.d!==4||typeof t!=="bigint"||t<0n||t>7n)throw Error("4D shape and twist");const I=[1,0,0,0],A=[0,1,0,0],B=[0,0,1,0],S=shape.map((_,i)=>shape.slice(0,i).reduce((a,b)=>a*b,1)),links=Array.from({length:g.edgeCount},(_,e)=>{const x=Math.floor(e/4),i=e%4,c=Math.floor(x/S[i])%shape[i];return c!==shape[i]-1?I:i===3?B:(t&(1n<<BigInt(i)))?A:I});
 let negative=0;for(const f of g.faces){const [a,b,c,d]=f.edges.map(e=>links[e]),u=qmul(qmul(qmul(a,b),conj(c)),conj(d)),sign=parity(f.twist&t)?-1:1;if(u[0]!==sign||u.slice(1).some(Boolean))throw Error("flat twisted configuration");negative+=Number(sign<0)}
 return {shape,t,faces:g.faces.length,negativeUntwistedFaces:negative,correctedAction:0,verified:true,scope:"exact classical configuration, no integration weight or free energy comparison"};
}

export function dualAudit(shape=[2,2,2,2]){
 const g=lattice(shape);if(g.d!==4)throw Error("4D only");const areas=[],all=g.faces.map(f=>({...f,rhs:0})),full=solve(all,g.edgeCount,3);if(full.homology.length!==8)throw Error("full surface homology");
 for(let i=0;i<3;i++){
 const mask=1n<<BigInt(i),vac=g.faces.filter(f=>f.twist===mask),F=all.filter(f=>f.twist!==mask),h=solve(F,g.edgeCount,3);
 if(h.homology.some(v=>v&mask)||h.homology.length!==4)throw Error("dual deletion");
 // eta_i is a cocycle: each coordinate cube contains zero or two selected plaquettes.
 let cubeChecks=0;const faceAt=new Map(g.faces.map(f=>[`${f.x},${f.i},${f.j}`,f])),S=shape.map((_,j)=>shape.slice(0,j).reduce((a,b)=>a*b,1)),step=(x,j)=>Math.floor(x/S[j])%shape[j]===shape[j]-1?x-(shape[j]-1)*S[j]:x+S[j];
 for(let x=0;x<g.V;x++)for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)for(let c=b+1;c<4;c++){
 const boundary=[[x,a,b],[step(x,c),a,b],[x,a,c],[step(x,b),a,c],[x,b,c],[step(x,a),b,c]];
 const z=boundary.reduce((r,k)=>r^faceAt.get(k.join(",")).twist,0n);
 if(z)throw Error("twist cocycle not closed");cubeChecks++}
 const A=g.V/(shape[i]*shape[3]);if(vac.length!==A)throw Error("dual minimal sheet");
 areas.push({direction:i,removedFaces:vac.length,dualMinimumArea:A,remainingHomology:h.homology,cubeChecks});
 }
 return {shape,areas,fullHomology:full.homology,verified:true};
}

export function algebraAudit(){
 const g=lattice([2,2]);const n=g.faces.length;let checked=0,ambiguous=0;
 for(let m=0;m<1<<n;m++){
 const F=g.faces.filter((_,i)=>m&(1<<i)),h=solve(F.map(f=>({...f,rhs:0})),g.edgeCount,1),t=1n;
 const restriction=solve(F.map(f=>({edge:f.edge,twist:0n,rhs:parity(f.twist&t)})),g.edgeCount,1).compatible;
 if(restriction===h.homology.includes(1n))throw Error("annihilator identity");if(restriction)ambiguous++;checked++;
 }
 return {checked,ambiguous,verified:true,scope:"exact finite F2 dual obstruction audit"};
}

export function posteriorAudit(weights,eta){
 if(!Array.isArray(weights)||weights.length!==8)throw Error("eight twist weights required");weights=weights.map(nn);if(!weights[0][0]||weights.some(x=>cmp(x,weights[0])>0))throw Error("untwisted weight must dominate");eta=rat(eta);if(cmp(eta,Q(0n))<0||cmp(eta,Q(1n))>0)throw Error("probability");
 const w0=div(weights[0],sum(weights));return {untwistedMixtureWeight:w0,fullHomologyLower:mul(w0,sub(Q(1n),eta)),universalLower:div(sub(Q(1n),eta),Q(8n)),scope:"actual even twist mixture inequality; unsigned event lower is not a signed Fourier coefficient lower"};
}
