import {Q,add,sub,mul,div,cmp,pow,neg,min,max,sqrtUpper,serialize} from "./two-plaquettes.mjs";
import {eye,zeros,plus,minus,scale,mm,tr,eqM,psd,inv,block} from "./accelerated-schur.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive required");return x}

export function unit(x){x=nn(x);if(cmp(x,Q(1n))>0)throw Error("unit interval required");return x}

export function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("integer budget");return x}

export function ceilQ(x){x=nn(x);return (x[0]+x[1]-1n)/x[1]}

export function sum(x){return x.reduce(add,Q(0n))}

export function shapeCheck(s){if(!Array.isArray(s)||s.length!==3||s.some(n=>typeof n!=="bigint"||n<2n))throw Error("three BigInt extents >=2 required");return [...s]}

export function rejectionBudget(beta,j,bits=64){
 beta=nn(beta);count(j);if(!Number.isSafeInteger(bits)||bits<8||bits>128)throw Error("sqrt precision 8..128");
 const H=mul(Q(6n),beta),p=beta[0]===0n?Q(1n):div(Q(1n),mul(Q(16n),sqrtUpper(pow(add(Q(1n),H),3),bits))),N=beta[0]===0n?1n:ceilQ(div(Q(j),p));
 return {beta,j,bits,conditionalFieldNormUpper:H,acceptanceLower:p,expectedTrialsPerLinkUpper:div(Q(1n),p),trialLimitPerLink:N,failureUpper:j<=4096n?Q(1n,1n<<j):null,failureExponent:j,uniformParallelComparisonLower:j<=4096n?sub(Q(1n),Q(1n,1n<<j)):null,actualConditionalWilsonLaw:true,fullYangMillsGapCertified:false,scope:"Haar rejection for a fixed exterior, per link; on failure retain old coordinate; independent proposals within a color; no need for every link to accept"};
}

export function verifyRejection(beta,j,c){try{return serialize(c)===serialize(rejectionBudget(beta,j,c.bits))}catch{return false}}

export function physicalBridge(b,a,E=Q(0n)){
 b=unit(b);a=pos(a);E=nn(E);return {referenceGapLower:b,a,E,fullDeficitLower:div(b,Q(2n)),physicalGapLower:div(b,mul(Q(2n),a)),bandReferenceEnergyUpper:min(Q(1n),mul(Q(2n),mul(a,E))),conditionalOnActualFullReferenceGap:true,fullYangMillsGapCertified:false,scope:"reference averaged parallel conditional resampling deficit Bhat, 0<=Bhat<=I-P^2"};
}

export function schurBridge(c,g,a,bits=64){
 c=unit(c);if(!c[0])throw Error("positive relative fiber lower");g=unit(g);a=pos(a);if(!Number.isSafeInteger(bits)||bits<8||bits>128)throw Error("sqrt precision 8..128");
 const root=sqrtUpper(mul(Q(2n),c),bits),triangle=div(c,pow(add(Q(1n),root),2)),auto=div(c,Q(2n)),factor=max(triangle,auto),s=mul(factor,g),d=div(s,add(Q(1n),div(s,c)));
 return {c,g,a,bits,triangleCoefficient:triangle,automaticCoefficient:auto,compressionCoefficientLower:factor,exactSchurLower:s,fullDeficitLower:d,physicalGapLower:div(d,a),conditionalOnActualCompressedReferenceGap:true,fullYangMillsGapCertified:false,scope:"full L>=cQ, Bhat<=I-P^2<=2L; compressed retained reference gap supplied, not derived"};
}

export function packing(shape){shape=shapeCheck(shape);const V=shape.reduce((x,y)=>x*y,1n),m=(shape[0]/2n)*(shape[1]/2n)*shape[2];return {shape,V,linkDisjointPlaquettes:m,affectedLinks:4n*m,necessaryUnnormalizedSumCoefficientUpper:Q(1n,4n*m),scope:"actual finite stationary Wilson measure; fixed-volume high-character limit, no volume-uniform coefficient for unnormalized local projection sum on full physical space"}}

export function colorAudit(shape){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<2)||shape.reduce((a,b)=>a*b,1)>4096)throw Error("finite geometry budget");
 const V=shape.reduce((a,b)=>a*b,1),N=3*V,S=[1,shape[0],shape[0]*shape[1]],shift=(x,i)=>Math.floor(x/S[i])%shape[i]===shape[i]-1?x-(shape[i]-1)*S[i]:x+S[i],adj=Array.from({length:N},()=>new Set()),faces=[];
 for(let x=0;x<V;x++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){const es=[3*x+i,3*shift(x,i)+j,3*shift(x,j)+i,3*x+j];faces.push(es);for(const a of es)for(const b of es)if(a!==b)adj[a].add(b)}
 const colors=Array(N).fill(-1);for(let e=0;e<N;e++){const used=new Set([...adj[e]].map(f=>colors[f]));let c=0;while(used.has(c))c++;colors[e]=c}
 const hist=Array(Math.max(...colors)+1).fill(0);colors.forEach(c=>hist[c]++);
 const maxDegree=Math.max(...adj.map(x=>x.size));if(maxDegree>12||hist.length>13||faces.some(es=>new Set(es.map(e=>colors[e])).size!==4))throw Error("color geometry");
 return {shape,links:N,faces:faces.length,colors:hist.length,colorSizes:hist,maxDegree,verified:true};
}

export function diag(xs){return xs.map((x,i)=>xs.map((_,j)=>i===j?x:Q(0n)))}

export function outer(v,w){return v.map(x=>w.map(y=>mul(x,y)))}

export function product(xs){return xs.reduce(mul,Q(1n))}

export function tensorAudit(probabilities,success){
 if(!Array.isArray(probabilities)||!Array.isArray(success)||probabilities.length!==success.length||probabilities.length<1||probabilities.length>5)throw Error("finite product diagnostic budget");
 const m=probabilities.length,prob=probabilities.map(unit),p=success.map(unit);if(prob.some(x=>!x[0]||cmp(x,Q(1n))===0))throw Error("strict binary marginal");
 const N=1<<m,mu=Array.from({length:N},(_,x)=>product(prob.map((a,i)=>x&(1<<i)?a:sub(Q(1n),a)))),R=Array.from({length:N},(_,x)=>Array.from({length:N},(_,y)=>product(p.map((a,i)=>add(mul(a,y&(1<<i)?prob[i]:sub(Q(1n),prob[i])),((x^y)&(1<<i))?Q(0n):sub(Q(1n),a))))));
 const M=diag(mu),D=minus(M,outer(mu,mu)),K=mm(M,R),Dr=minus(M,K),pmin=p.reduce(min),fail=sub(Q(1n),pmin);
 if(R.some(row=>cmp(sum(row),Q(1n)))||!eqM(K,tr(K))||!psd(K)||!psd(minus(Dr,scale(D,pmin)))||!psd(minus(D,Dr)))throw Error("parallel resampling form");
 return {m,probabilities:prob,success:p,minSuccess:pmin,maxFailure:fail,allAcceptProbability:product(p),relativeLower:pmin,relativeUpper:Q(1n),verified:true,scope:"exact rational product conditional diagnostic; not Wilson spectrum"};
}

export function bridgeAudit(){
 // Four states with two binary coordinates, exact stationary uniform law.
 const N=4,I=eye(N),U=Array.from({length:N},()=>Array(N).fill(Q(1n,4n))),R=Array.from({length:N},(_,x)=>Array.from({length:N},(_,y)=>((x^y)&2)?Q(0n):Q(1n,2n))),P=plus(plus(scale(I,Q(1n,2n)),scale(R,Q(1n,4n))),scale(U,Q(1n,4n))),L=minus(I,P),D=minus(I,mm(P,P)),Bs=[];
 // Conditional variance in X_0 given X_-1,X_1 and the other central coordinate.
 for(const bit of [1,2]){let B=zeros(N);for(let u=0;u<N;u++)for(let w=0;w<N;w++)for(const z of [0,1]){
 const mass=Array.from({length:N},(_,x)=>Boolean(x&(bit^3))===Boolean(z)?mul(P[u][x],P[x][w]):Q(0n)),Z=sum(mass);
 if(Z[0])B=plus(B,minus(diag(mass),scale(outer(mass,mass),div(Q(1n),Z))));
 } if(!psd(B)||!psd(minus(D,B))||B.some(row=>sum(row)[0]))throw Error("local conditional variance");Bs.push(B)}
 const B=scale(plus(Bs[0],Bs[1]),Q(1n,2n)),Bh=scale(plus(scale(Bs[0],Q(3n,4n)),scale(Bs[1],Q(7n,8n))),Q(1n,2n));
 if(!psd(P)||!psd(minus(D,Bh))||!psd(minus(B,Bh))||!psd(minus(Bh,scale(B,Q(3n,4n)))))throw Error("bridge comparison");
 const W=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>Q(((i&j)===1||(i&j)===2)?-1n:1n,2n))),transform=A=>mm(tr(W),mm(A,W)),l=transform(L),b=transform(Bh),c=Q(1n,4n),Qom=diag([Q(0n),Q(0n),Q(1n),Q(1n)]);
 if(!eqM(mm(tr(W),W),I)||!psd(minus(l,scale(Qom,c))))throw Error("fiber coefficient");
 const schur=A=>minus(block(A,0,0,2,2),mm(block(A,0,2,2,2),mm(inv(block(A,2,2,2,2)),block(A,2,0,2,2)))),Sl=schur(l),Sb=schur(b),compressed=block(b,0,0,2,2),factor=schurBridge(c,Q(0n),Q(1n)).compressionCoefficientLower;
 if(!psd(minus(Sl,scale(Sb,Q(1n,2n))))||!psd(minus(Sl,scale(compressed,factor))))throw Error("shorted form comparison");
 return {P,Bs,B,Bhat:Bh,L,Schur:Sl,referenceSchur:Sb,compressionCoefficient:factor,verified:true,scope:"finite reversible positive Markov toy; exact neighbor conditioning and form comparisons"};
}
