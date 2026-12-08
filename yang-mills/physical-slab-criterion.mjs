import {Q,add,sub,mul,div,cmp,pow,neg,min,max,sqrtUpper,serialize} from "./two-plaquettes.mjs";
import {eye,zeros,plus,minus,scale,mm,tr,eqM,psd,inv} from "./accelerated-schur.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive required");return x}

export function unit(x){x=nn(x);if(cmp(x,Q(1n))>0)throw Error("unit interval");return x}

export function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("invalid count");return x}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function sqrtLower(x,bits=64){x=nn(x);if(!Number.isSafeInteger(bits)||bits<8||bits>128)throw Error("precision 8..128");return x[0]?div(x,sqrtUpper(x,bits)):Q(0n)}

export function gaugeSweep(gamma,a,k=19n,bits=64){
 gamma=nn(gamma);a=pos(a);count(k);if(k>19n)throw Error("4D coloring upper 19");const b=div(gamma,mul(Q(4n*k),add(Q(324n),gamma))),d=sqrtLower(b,bits);
 return {gamma,a,k,bits,conflictDegree:18,parallelDeficitLower:b,dimensionlessPhysicalGapLower:d,physicalGapLower:div(d,a),conditionalOnInvariantCyclicGap:true,fullYangMillsGapCertified:false,scope:"full unfixed Wilson measure; only gauge-invariant centered subspace gap required; not raw temporal-gauge heatbath gap"};
}

export function strong(beta,a,k=19n,bits=64){beta=nn(beta);const root=sqrtLower(Q(12n),bits),g=max(Q(0n),sub(Q(1n),div(mul(Q(18n),beta),root)));return {beta,...gaugeSweep(g,a,k,bits),actualStrongCouplingInput:g[0]>0n,scope:"Stage42 unfixed 4D tensorization input; no improved strong-coupling threshold"}}

export function slabWeight(m){count(m);return Q(m*(m+1n)*(m+2n),12n)}

export function blockUpper(r,m){r=unit(r);count(m);if(cmp(r,Q(1n))===0)throw Error("excited ratio <1");const d=sub(Q(1n),r),p=sub(Q(1n),pow(r,2)),base=mul(Q(m*m),Q(1n)),brown=r[0]?div(mul(p,slabWeight(m)),r):null,upper=brown===null?base:min(base,brown);return {r,m,brownianBridgeUpper:brown,varianceUpper:upper,conditionalEnergyPerSiteUpper:div(upper,Q(m)),susceptibility:div(add(Q(1n),r),d),scope:"actual stationary reversible Markov eigenfunction; conditional variance of additive sum on m interior times bounded by its best LINEAR endpoint predictor; no equality with full conditional law asserted"}}

export function slabGap(gamma,m,a,bits=64){
 gamma=nn(gamma);count(m);a=pos(a);const x=div(mul(Q(12n),gamma),Q((m+1n)*(m+2n))),root=sqrtLower(add(pow(x,2),mul(Q(4n),x)),bits),d=div(sub(root,x),Q(2n)),safe=max(Q(0n),d);
 return {gamma,m,a,bits,squaredRatioCriterion:x,dimensionlessDeficitLower:safe,physicalGapLower:div(safe,a),conditionalOnAdditiveSlabVarianceComparison:true,fullYangMillsGapCertified:false,scope:"sum of ALL translated m-interior-time slab conditional variances, rate 1/m; restricted additive invariant functions only"};
}

export function slabTarget(E,a,m){E=pos(E);a=pos(a);count(m);const d=mul(E,a);return {E,a,m,feasible:cmp(d,Q(1n))<0,requiredSlabGapLower:cmp(d,Q(1n))<0?div(mul(Q((m+1n)*(m+2n),12n),pow(d,2)),sub(Q(1n),d)):null,conditionalOnActualSlabComparison:true}}

export function verifySlab(g,m,a,c){try{return serialize(c)===serialize(slabGap(g,m,a,c.bits))}catch{return false}}

export function bridgeCov(r,m){r=unit(r);if(cmp(r,Q(1n))>=0||!Number.isSafeInteger(m)||m<1||m>64)throw Error("r<1; m=1..64");
 const p=sub(Q(1n),pow(r,2)),K=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>pow(r,Math.abs(i-j)))),R=Array.from({length:m},(_,i)=>[pow(r,i+1),pow(r,m-i)]),J=[[Q(1n),pow(r,m+1)],[pow(r,m+1),Q(1n)]],C=minus(K,mm(R,mm(inv(J),tr(R)))),A=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>i===j?add(Q(1n),pow(r,2)):Math.abs(i-j)===1?neg(r):Q(0n))),D=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>i===j?Q(2n):Math.abs(i-j)===1?Q(-1n):Q(0n)));
 const variance=sum(C.flat()),dweight=sum(inv(D).flat()),b=blockUpper(r,BigInt(m));
 if(!eqM(C,scale(inv(A),p))||cmp(dweight,slabWeight(BigInt(m)))||!psd(C)||cmp(variance,b.varianceUpper)>0)throw Error("endpoint covariance identity");
 if(r[0]&&!psd(minus(scale(inv(D),div(p,r)),C)))throw Error("Dirichlet bridge upper");
 return {r,m,linearResidualVariance:variance,dirichletInverseSum:dweight,upper:b,verified:true,scope:"exact rational covariance identity for arbitrary normalized stationary eigenfunction with correlations r^distance; not a computation of Wilson eigenfunctions"};
}

export function binaryAudit(r,m){r=unit(r);if(cmp(r,Q(1n))>=0||!Number.isSafeInteger(m)||m<1||m>10)throw Error("binary enumeration m=1..10");
 const P=[[div(add(Q(1n),r),Q(2n)),div(sub(Q(1n),r),Q(2n))],[div(sub(Q(1n),r),Q(2n)),div(add(Q(1n),r),Q(2n))]],groups=Array.from({length:4},()=>[Q(0n),Q(0n),Q(0n)]);
 for(let x=0;x<1<<(m+2);x++){const bit=i=>(x>>i)&1;let p=Q(1n,2n),v=0;for(let i=0;i<=m;i++)p=mul(p,P[bit(i)][bit(i+1)]);for(let i=1;i<=m;i++)v+=bit(i)?-1:1;const g=groups[2*bit(0)+bit(m+1)];g[0]=add(g[0],p);g[1]=add(g[1],mul(p,Q(BigInt(v))));g[2]=add(g[2],mul(p,Q(BigInt(v*v))))}
 const actual=sum(groups.map(([w,x,y])=>sub(y,div(pow(x,2),w)))),linear=bridgeCov(r,m);
 if(cmp(actual,linear.linearResidualVariance)>0)throw Error("binary conditional variance");
 return {r,m,actualConditionalVariance:actual,linearResidualVariance:linear.linearResidualVariance,upper:linear.upper.varianceUpper,verified:true,scope:"exact finite stationary binary chain; not Wilson spectrum"};
}

export function geometryAudit(shape){
 if(!Array.isArray(shape)||shape.length!==4||shape.some(n=>!Number.isSafeInteger(n)||n<2)||shape.reduce((a,b)=>a*b,1)>512)throw Error("geometry budget");
 const V=shape.reduce((a,b)=>a*b,1),M=4*V,S=[1,shape[0],shape[0]*shape[1],shape[0]*shape[1]*shape[2]],shift=(x,i)=>Math.floor(x/S[i])%shape[i]===shape[i]-1?x-(shape[i]-1)*S[i]:x+S[i],adj=Array.from({length:M},()=>new Set()),faces=[];
 for(let x=0;x<V;x++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const f=[4*x+i,4*shift(x,i)+j,4*shift(x,j)+i,4*x+j];faces.push(f);for(const a of f)for(const b of f)if(a!==b)adj[a].add(b)}
 const colors=Array(M).fill(-1);for(let i=0;i<M;i++){const seen=new Set([...adj[i]].map(j=>colors[j]));let c=0;while(seen.has(c))c++;colors[i]=c}
 const k=Math.max(...colors)+1,d=Math.max(...adj.map(s=>s.size));if(d>18||k>19||faces.some(f=>new Set(f.map(e=>colors[e])).size!==4))throw Error("4D coloring");
 return {shape,V,M,faces:faces.length,colors:k,maxDegree:d,verified:true}
}
