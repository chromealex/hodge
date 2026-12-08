import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {eye,zeros,plus,minus,scale,mm,tr,eqM,psd} from "./accelerated-schur.mjs";
import {weights,flatWeights,diag,projection} from "./weighted-finite-size.mjs";
import {profile} from "./local-gap-obstruction.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function unit(x){x=nn(x);if(cmp(x,Q(1n))>0)throw Error("unit interval");return x}

export function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("integer budget");return x}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function tapered(l,h=1n){
 count(l,2n);count(h);const w=weights(l,h),V=l**4n,loss=12n*w.D1+3n*w.D2;
 return {...w,V,aggregateTransferFactor:Q(w.S1*w.S1,V*w.S2),aggregateThresholdAtUnitAngle:Q(loss*V,w.S1*w.S1),pairPenalty:Q(loss,w.S2),universalScalarWeightThresholdLowerAtUnitAngle:Q(72n,(l+1n)*(l+2n)),asymptoticForHOne:{transfer:Q(3n,5n),scaledThreshold:225,scaledPenalty:135},scope:"exact translated-box Cauchy-Schwarz criterion, not an actual local gap"};
}

export function criterion(l,gamma,rho,h=1n){
 gamma=nn(gamma);rho=unit(rho);const w=tapered(l,h),raw=sub(mul(gamma,w.aggregateTransferFactor),mul(rho,w.pairPenalty)),flatRaw=sub(gamma,mul(rho,flatWeights(l).pairPenalty)),oldRaw=sub(mul(gamma,w.transferFactor),mul(rho,w.pairPenalty));
 return {...w,gamma,rho,rawLower:raw,oldSameWeightsRawLower:oldRaw,flatRawLower:flatRaw,globalGapLower:max(Q(0n),max(raw,flatRaw)),conditionalOnActualAllExteriorLocalLower:true,fullYangMillsGapCertified:false};
}

export function pairLower(beta){
 beta=nn(beta);const lower=beta[0]?max(Q(0n),sub(Q(1n),div(Q(3n),mul(Q(2n),beta)))):Q(0n);
 return {beta,rawUniformPairAngleLower:lower,actualWilsonConditionalPairWitness:true,limitingRawAngle:Q(1n),invariantAngleLowerCertified:false,scope:"parallel adjacent raw links, all other incident staple sums zero; extents >=4"};
}

export function obstruction(l,beta,h=1n){
 count(l,3n);const p=profile(l),w=tapered(l,h),r=pairLower(beta),u=p.limsupInvariantLocalGapUpper,th=mul(r.rawUniformPairAngleLower,w.aggregateThresholdAtUnitAngle),all=mul(r.rawUniformPairAngleLower,w.universalScalarWeightThresholdLowerAtUnitAngle);
 return {l,beta:r.beta,h,limitingLocalUpper:u,requiredThresholdAtUnitAngle:w.aggregateThresholdAtUnitAngle,requiredThresholdUsingRawAngleLower:th,universalScalarWeightThresholdLower:all,taperedComparisonStrict:cmp(th,u)>0,universalComparisonStrict:cmp(all,u)>0,finiteBetaLocalUpperCertified:false,fixedBoxLimitOnly:true,fullYangMillsGapCertified:false,scope:"threshold compared with fixed-box LIMIT upper only; does not certify local gap at the supplied beta"};
}

export function geometryAudit(L,l,h=1){
 if(!Number.isSafeInteger(L)||!Number.isSafeInteger(l)||!Number.isSafeInteger(h)||l<2||L<=l||L>8||h<1)throw Error("geometry budget");
 const V=L**4,S=[1,L,L*L,L**3],coord=x=>S.map(s=>Math.floor(x/s)%L),step=(x,i)=>coord(x)[i]===L-1?x-(L-1)*S[i]:x+S[i],w=x=>{const c=coord(x);return c.some(z=>z>=l)?0n:BigInt(h+Math.min(...c.map(z=>Math.min(z,l-1-z))))};
 let s1=0n,s2=0n,d1=0n,d2=0n;for(let x=0;x<V;x++){const a=w(x);s1+=a;s2+=a*a;d1+=(a-w(step(x,0)))**2n;d2+=(a-w(step(step(x,0),1)))**2n}
 const c=tapered(BigInt(l),BigInt(h));if(s1!==c.S1||s2!==c.S2||d1!==2n*c.D1||d2!==2n*c.D2)throw Error("weight geometry");
 if(s1*s1*6n>d1/2n*BigInt(l)**4n*BigInt(l+1)*BigInt(l+2))throw Error("torsion bound");
 return {L,l,h,verified:true,scope:"exact finite geometry"};
}

export function pairGeometry(L=4){
 if(!Number.isSafeInteger(L)||L<4||L>8)throw Error("pair geometry L=4..8");
 const S=[1,L,L*L,L**3],V=L**4,coord=x=>S.map(s=>Math.floor(x/s)%L),step=(x,i,d=1)=>x+(((coord(x)[i]+d+L)%L)-coord(x)[i])*S[i],e=0,f=4*L,faces=[];
 for(let x=0;x<V;x++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)faces.push([4*x+i,4*step(x,i)+j,4*step(x,j)+i,4*x+j]);
 const ep=faces.filter(p=>p.includes(e)),fp=faces.filter(p=>p.includes(f)),shared=ep.filter(p=>p.includes(f));
 const other=(ps,a,b)=>ps.filter(p=>!p.includes(b)).map(p=>p.find(x=>x%4===0&&x!==a));
 const E=other(ep,e,f),F=other(fp,f,e);
 if(ep.length!==6||fp.length!==6||shared.length!==1||E.length!==5||F.length!==5||new Set([...E,...F,e,f]).size!==12)throw Error("disjoint staples");
 // Quaternion coordinates scaled by two: all five unit, sum zero.
 const A=[[2,0,0,0],[-1,1,1,1],[-1,-1,-1,-1],[0,2,0,0],[0,-2,0,0]];
 if(A.some(v=>v.reduce((s,x)=>s+x*x,0)!==4)||[0,1,2,3].some(i=>A.reduce((s,v)=>s+v[i],0)!==0))throw Error("cancellation");
 const field=new Map([...E.map((x,i)=>[x,A[i]]),...F.map((x,i)=>[x,A[i]])]),I=[2,0,0,0],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 for(const a of A)for(const b of A){const w=new Map(field);w.set(e,a);w.set(f,b);let actual=0;for(const p of [...new Set([...ep,...fp])]){const parallel=p.filter(x=>x%4===0);if(parallel.length!==2||p.some(x=>x%4!==0&&w.has(x)))throw Error("parallel face");actual+=dot(w.get(parallel[0])||I,w.get(parallel[1])||I)}
 if(actual!==dot(a,b))throw Error("conditional reduction")}
 return {L,sharedFaces:shared.length,otherStaplesEach:5,cancellationVectorsTimesTwo:A,verified:true,scope:"exact raw Wilson pair geometry and conditional trace cancellation"};
}

export function operatorAudit(){
 const M=4,N=16,I=eye(N),raw=Array.from({length:N},(_,x)=>Q(Array.from({length:M},(_,i)=>((x>>i)&1)===((x>>((i+1)%M))&1)?17n:16n).reduce((a,b)=>a*b,1n))),Z=sum(raw),mu=raw.map(x=>div(x,Z)),metric=diag(mu),P=Array.from({length:M},(_,i)=>minus(I,projection(mu,1<<i))),H=P.reduce(plus,zeros(N)),rho=Q(1n,16n),gamma=Q(1n,2n),w=[1n,2n,1n],S1=w.reduce((a,b)=>a+b,0n),S2=w.reduce((a,b)=>a+b*b,0n),D=S2-w[0]*w[1]-w[1]*w[2];
 for(let i=0;i<M;i++)for(let j=i+1;j<M;j++){const A=plus(mm(P[i],P[j]),mm(P[j],P[i])),near=j-i===1||j-i===M-1;if(!psd(mm(metric,near?plus(A,scale(plus(P[i],P[j]),rho)):A)))throw Error("pair inequality")}
 let B=zeros(N),G=zeros(N);
 for(let t=0;t<M;t++){const mask=[0,1,2].reduce((a,b)=>a|(1<<((t+b)%M)),0),E=projection(mu,mask),Hb=[0,1,2].map(i=>P[(t+i)%M]).reduce(plus,zeros(N)),Hw=[0,1,2].map(i=>scale(P[(t+i)%M],Q(w[i]))).reduce(plus,zeros(N)),Qb=minus(I,E);
 if(!psd(mm(metric,minus(Hb,scale(Qb,gamma)))))throw Error("local gap");
 B=plus(B,scale(mm(Hw,Hw),Q(1n,S2)));G=plus(G,Qb)}
 const factor=Q(S1*S1,3n*S2),correction=mul(rho,Q(2n*D,S2)),g=sub(mul(gamma,factor),correction);
 if(!psd(mm(metric,minus(scale(H,Q(3n)),scale(G,gamma))))||!psd(mm(metric,minus(B,scale(H,mul(gamma,factor)))))||!psd(mm(metric,plus(minus(mm(H,H),B),scale(H,correction))))||!psd(mm(metric,minus(mm(H,H),scale(H,g)))))throw Error("aggregate comparison");
 return {gamma,rho,weights:w,aggregateFactor:factor,oldFactor:Q(S1,S2),globalLower:g,verified:true,scope:"exact rational four-site binary Gibbs model, not Wilson spectrum"};
}

export function verify(l,g,r,h,c){try{return serialize(c)===serialize(criterion(l,g,r,h))}catch{return false}}
