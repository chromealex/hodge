import {Q,add,sub,mul,div,cmp,pow,neg,min,max,sqrtUpper,serialize} from "./two-plaquettes.mjs";
import {eye,zeros,plus,minus,scale,mm,tr,eqM,psd} from "./accelerated-schur.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive required");return x}

export function unit(x){x=nn(x);if(cmp(x,Q(1n))>0)throw Error("unit interval");return x}

export function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("invalid count");return x}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function sqrtLower(x,bits=64){x=nn(x);return x[0]===0n?Q(0n):div(x,sqrtUpper(x,bits))}

export function collective(gamma,degree,k,a,bits=64){
 gamma=nn(gamma);count(degree);count(k);a=pos(a);if(!Number.isSafeInteger(bits)||bits<8||bits>128)throw Error("precision 8..128");
 const d2=Q(degree*degree),loss=div(gamma,add(d2,gamma)),b0=div(loss,Q(4n*k)),root=sqrtLower(b0,bits);
 return {gamma,degree,k,a,bits,sweepNormSquaredUpper:sub(Q(1n),loss),sweepLossLower:loss,parallelReferenceGapLower:b0,linearPhysicalLower:div(b0,mul(Q(2n),a)),susceptibilityDeficitLower:root,physicalGapLower:div(root,a),conditionalOnUniformCyclicHeatbathGap:true,fullYangMillsGapCertified:false,scope:"stationary physical Wilson transfer; auxiliary temporal-gauge cyclic heatbath gap uniform in sufficiently long even time circumferences; sqrt improvement uses time sums"};
}

export function strong(beta,a,k=13n,bits=64){
 beta=nn(beta);a=pos(a);count(k);if(k>13n)throw Error("at most 13 spatial colors");if(!Number.isSafeInteger(bits)||bits<8||bits>128)throw Error("precision");
 const s=sqrtLower(Q(12n),bits),gamma=max(Q(0n),sub(Q(1n),div(mul(Q(14n),beta),s))),analytic=cmp(mul(Q(196n),pow(beta,2)),Q(12n))<0;
 return {beta,analyticStrongInterval:analytic,gammaLower:gamma,...collective(gamma,14n,k,a,bits),actualStrongCouplingCertificate:gamma[0]>0n,scope:"Stage42 auxiliary strong-coupling tensorization input; not an improved strong-coupling physical threshold or weak-coupling result"};
}

export function target(E,a,k=13n,degree=14n){
 E=pos(E);a=pos(a);count(k);count(degree);const x=mul(Q(4n*k),pow(mul(a,E),2));
 return {E,a,k,degree,x,feasible:cmp(x,Q(1n))<0,requiredCyclicGapLower:cmp(x,Q(1n))<0?div(mul(Q(degree*degree),x),sub(Q(1n),x)):null,conditionalOnActualCyclicGap:true,fullYangMillsGapCertified:false,scope:"sufficient target gamma for this physical bound; no assertion that actual gamma achieves it"};
}

export function verifyStrong(beta,a,k,c){try{return serialize(c)===serialize(strong(beta,a,k,c.bits))}catch{return false}}

export function diag(v){return v.map((x,i)=>v.map((_,j)=>i===j?x:Q(0n)))}

export function outer(v,w){return v.map(x=>w.map(y=>mul(x,y)))}

export function projection(mu,mask){const N=mu.length;return mu.map((_,i)=>mu.map((p,j)=>((i^j)&~mask)!==0?Q(0n):div(p,sum(mu.filter((_,l)=>((i^l)&~mask)===0)))))}

export function chainAudit(){
 const N=8,I=eye(N),raw=Array.from({length:N},(_,s)=>Q(BigInt(1+Number((s&1)===((s>>1)&1)))*BigInt(1+Number(((s>>1)&1)===((s>>2)&1))))),z=sum(raw),mu=raw.map(x=>div(x,z)),M=diag(mu),J=mu.map(()=>mu.slice()),center=minus(M,outer(mu,mu)),Es=[1,2,4].map(mask=>projection(mu,mask)),Qs=Es.map(E=>minus(I,E)),H=Qs.reduce(plus,zeros(N)),gamma=Q(1n,4n);
 if(!psd(minus(mm(M,H),scale(center,gamma)))||!eqM(mm(Es[0],Es[2]),mm(Es[2],Es[0])))throw Error("toy gap or locality");
 for(const E of Es)if(!eqM(mm(E,E),E)||!eqM(mm(M,E),tr(mm(M,E))))throw Error("conditional projection");
 const E0=mm(Es[2],Es[0]),E1=Es[1],sweep=mm(E1,E0),loss=minus(M,mm(tr(sweep),mm(M,sweep))),D=mm(M,plus(minus(I,E0),minus(I,E1))),c=collective(gamma,2n,2n,Q(1n));
 if(!psd(minus(loss,scale(center,c.sweepLossLower)))||!psd(minus(scale(D,Q(4n)),loss))||!psd(minus(D,scale(center,mul(Q(2n),c.parallelReferenceGapLower)))))throw Error("parallel sweep bound");
 const f=Array.from({length:N},(_,i)=>Q(BigInt((i*5)%9-4))),vec=f.map(x=>[x]),energy=A=>mm(tr(vec),mm(A,vec))[0][0];let state=vec,lost=Q(0n);
 for(const E of [Es[0],Es[2],Es[1]]){const residual=minus(state,mm(E,state));lost=add(lost,mm(tr(residual),mm(M,residual))[0][0]);state=mm(E,state)}
 if(cmp(lost,energy(loss)))throw Error("telescoping squared loss");
 return {mu,gamma,sweepLossLower:c.sweepLossLower,parallelLower:c.parallelReferenceGapLower,exampleLoss:lost,exampleOriginalColorEnergy:energy(D),verified:true,scope:"exact rational three-bit Gibbs diagnostic; not an SU(2) spectrum"};
}

export function binaryTime(r,n){
 r=unit(r);if(cmp(r,Q(1n))===0||!Number.isSafeInteger(n)||n<1||n>512)throw Error("r<1; n=1..512");
 const P=[[div(add(Q(1n),r),Q(2n)),div(sub(Q(1n),r),Q(2n))],[div(sub(Q(1n),r),Q(2n)),div(add(Q(1n),r),Q(2n))]],f=[Q(1n),Q(-1n)];let b=Q(0n);
 for(let x=0;x<2;x++)for(let y=0;y<2;y++){const w=[0,1].map(s=>mul(Q(1n,2n),mul(P[x][s],P[s][y]))),p=sum(w);if(p[0])b=add(b,sub(p,div(pow(sum(w.map((v,i)=>mul(v,f[i]))),2),p)))}
 const susceptibility=div(add(Q(1n),r),sub(Q(1n),r));let finite=Q(1n);for(let l=1;l<n;l++)finite=add(finite,mul(Q(2n*BigInt(n-l),BigInt(n)),pow(r,l)));
 if(cmp(b,div(sub(Q(1n),pow(r,2)),add(Q(1n),pow(r,2))))||cmp(b,sub(Q(1n),pow(r,2)))>0||cmp(finite,susceptibility)>0)throw Error("binary bridge");
 return {r,n,conditionalBridgeEnergy:b,finiteSusceptibility:finite,infiniteSusceptibility:susceptibility,ratio:div(b,susceptibility),verified:true,scope:"exact stationary binary reversible positive chain diagnostic, not Wilson spectrum"};
}
