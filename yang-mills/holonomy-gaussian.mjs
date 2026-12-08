import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {piBounds} from "./uv-bridge.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive required");return x}

export function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("positive count required");return x}

export function lengths(r){if(!Array.isArray(r)||r.length!==3)throw Error("three lengths");return r.map(pos)}

export function maskCheck(m){if(!Number.isSafeInteger(m)||m<0||m>7)throw Error("mask 0..7");return m}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function tailBound(r,J){r=lengths(r);count(J);const vol=r.reduce(mul,Q(1n)),m=r.reduce(min);return {r,J,volume:vol,minLength:m,tailUpper:div(mul(Q(13n),vol),mul(Q(J),pow(m,4))),scope:"absolute positive continuum winding series tail for sup-norm |n|_infty>J"}}

export function halfTwist(r,mask,J=6,K=16){
 r=lengths(r);maskCheck(mask);if(!Number.isSafeInteger(J)||J<1||J>16)throw Error("exact summation radius 1..16");
 const vol=r.reduce(mul,Q(1n)),p=piBounds(K),a=div(mul(Q(2n),vol),pow(p[1],2)),b=div(mul(Q(2n),vol),pow(p[0],2));let s=Q(0n),terms=0;
 for(let i=-J;i<=J;i++)for(let j=-J;j<=J;j++)for(let k=-J;k<=J;k++){
 const n=[i,j,k];if(!n.some(Boolean)||!(n.reduce((z,x,d)=>z+((mask&(1<<d))?x:0),0)&1))continue;
 const len=sum(n.map((x,d)=>mul(Q(BigInt(x*x)),pow(r[d],2))));s=add(s,div(Q(2n),pow(len,2)));terms++;
 }
 const t=mask===0?Q(0n):tailBound(r,BigInt(J)).tailUpper;
 return {r,mask,J,K,terms,lower:mul(a,s),upper:add(mul(b,s),t),tailUpper:t,exactRationalEnclosure:true,quantumGapCertified:false,scope:"continuum Gaussian potential at theta_i=pi/2 for mask bits, zero otherwise; no interacting quantum claim"};
}

export function verifyHalf(r,m,J,c){try{return serialize(c)===serialize(halfTwist(r,m,J,c.K))}catch{return false}}

export function rotorTrial(R,epsilon,h,mask){
 R=pos(R);epsilon=pos(epsilon);h=pos(h);maskCheck(mask);if(cmp(h,Q(1n,2n))>0)throw Error("support half-width <=1/2");
 const kinetic=div(mul(Q(8n),epsilon),pow(h,2)),potential=mul(Q(1000n),h);
 return {R,epsilon,h,mask,kineticUpper:div(kinetic,R),potentialUpper:div(potential,R),sectorBottomUpper:div(add(kinetic,potential),R),gapAboveVacuumUpper:div(add(kinetic,potential),R),actualQuantumBound:false,continuumCertified:false,scope:"auxiliary uniform Weyl-even angle rotor only; epsilon dimensionless kinetic coefficient"};
}

export function smallRotor(R,N,mask){count(N,2n);return rotorTrial(R,Q(1n,N*N*N),Q(1n,N),mask)}

export function softModeBudget(shape){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>typeof n!=="bigint"||n<2n))throw Error("three extents >=2");
 const L=shape.reduce((a,b)=>a>b?a:b);return {shape,nonzeroMomentumHessianLower:Q(4n,L*L),chargedZeroMomentumRetained:true,scope:"central chart |theta_i|<=pi/2, after translating central point to zero; nonzero spatial momenta only; no quantum bound"};
}

export function thetaCheck(t){if(!Array.isArray(t)||t.length!==3||t.some(x=>!Number.isFinite(x)))throw Error("three finite angles");return t}

export function latticePotential(shape,t){
 thetaCheck(t);if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<2)||shape.reduce((a,b)=>a*b,1)>2097152)throw Error("finite numerical lattice budget");
 let s=0,c=0;for(let i=0;i<shape[0];i++)for(let j=0;j<shape[1];j++)for(let k=0;k<shape[2];k++){
 const n=[i,j,k],lam=(u)=>n.reduce((a,x,d)=>a+4*Math.sin((Math.PI*x+u[d])/shape[d])**2,0),v=Math.sqrt(lam(t))-Math.sqrt(lam([0,0,0])),y=v-c,z=s+y;c=(z-s)-y;s=z;
 }
 return {shape,theta:t,unitFrequencyPotential:2*s,scope:"floating point evaluation of exact Gaussian zero-point difference; not interval certified"};
}

export function continuumPartial(r,t,J){
 thetaCheck(t);if(!Array.isArray(r)||r.length!==3||r.some(x=>!Number.isFinite(x)||x<=0)||!Number.isSafeInteger(J)||J<1||J>64)throw Error("numerical winding budget");
 const vol=r.reduce((a,b)=>a*b,1),p=2*vol/(Math.PI*Math.PI);let s=0,c=0;
 for(let i=-J;i<=J;i++)for(let j=-J;j<=J;j++)for(let k=-J;k<=J;k++){
 if(!i&&!j&&!k)continue;const d=(i*r[0])**2+(j*r[1])**2+(k*r[2])**2,v=2*Math.sin(i*t[0]+j*t[1]+k*t[2])**2/(d*d),y=v-c,z=s+y;c=(z-s)-y;s=z;
 }
 return {r,theta:t,J,partial:p*s,analyticTailUpper:13*vol/(Math.min(...r)**4*J),scope:"numerical finite partial sum plus mathematical tail bound; floating point rounding not certified"};
}

export function walkAudit(shape,steps,mask){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<2)||shape.reduce((a,b)=>a*b,1)>512||!Number.isSafeInteger(steps)||steps<0||steps>10)throw Error("walk diagnostic budget");maskCheck(mask);
 const moves=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],key=x=>x.join(","),parse=s=>s.split(",").map(Number),mod=(x,n)=>(x%n+n)%n;
 let lifted=new Map([["0,0,0",1n]]),periodic=new Map(lifted),rows=[];
 for(let k=0;k<=steps;k++){
 let even=0n,signed=0n;for(const [id,n] of lifted){const x=parse(id);if(x.some((v,i)=>v%shape[i]))continue;even+=n;const p=x.reduce((s,v,i)=>s+((mask&(1<<i))?v/shape[i]:0),0);signed+=(p&1)?-n:n}
 if(signed!==(periodic.get("0,0,0")??0n)||even<signed||(even-signed)%2n)throw Error("winding walk identity");
 rows.push({k,returnCount:even,signedReturnCount:signed,nonnegativeDifference:even-signed});
 if(k===steps)break;
 const a=new Map(),b=new Map();for(const [id,n] of lifted){const x=parse(id);for(const d of moves){const z=key(x.map((v,i)=>v+d[i]));a.set(z,(a.get(z)??0n)+n)}}
 for(const [id,n] of periodic){const x=parse(id);for(const d of moves){const y=x.map((v,i)=>v+d[i]),wrap=y.some((v,i)=>(mask&(1<<i))&&(v<0||v>=shape[i])),z=key(y.map((v,i)=>mod(v,shape[i])));b.set(z,(b.get(z)??0n)+(wrap?-n:n))}}
 lifted=a;periodic=b;
 }
 return {shape,steps,mask,rows,verified:true,scope:"exact integer path coefficient identity, including parallel bonds at extent two"};
}
