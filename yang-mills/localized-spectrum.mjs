import { Q, add, sub, mul, div, cmp, pow, min, serialize } from "./two-plaquettes.mjs";
import {damping} from "./transfer-trace.mjs";
import {logBounds} from "./uv-bridge.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(x[0],x[1])}

export function positive(x){const r=rat(x);if(r[0]<=0n)throw Error("positive rational required");return r}

export function nonnegative(x){const r=rat(x);if(r[0]<0n)throw Error("nonnegative rational required");return r}

export function integer(n,min=0n){if(typeof n!=="bigint"||n<min)throw Error("invalid BigInt integer");return n}

export function ceilLog2(n){integer(n,1n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

export function inverseBandExponent(r){r=positive(r);if(cmp(r,Q(1n))>0)throw Error("spectral band threshold <=1 required");return ceilLog2((r[1]+r[0]-1n)/r[0])}

export function dyadicBound(rate,extra=0n){
 rate=rat(rate);integer(extra);const raw=rate[0]>0n?rate[0]/rate[1]:0n,k=raw>extra?raw-extra:0n;
 return {rateBeforePrefactors:rate,prefactorDyadicExponent:extra,probabilityDyadicExponent:k,probabilityUpper:k<=4096n?Q(1n,1n<<k):null};
}

export function bandCertificate(beta,N,r){
 beta=positive(beta);integer(N);r=positive(r);const b=inverseBandExponent(r),D=damping(beta,N+1n),cost=mul(Q(8n),beta),margin=sub(D,cost);
 return {beta,N,r,bandPrefactorDyadicExponent:b,representationDamping:D,removalCostPerEdge:cost,ratePerHighEdge:margin,positiveLocalRate:margin[0]>0n,rootedClusterRateLower:sub(margin,Q(6n)),volumeUniformBandEstimate:true,volumeUniformLatticeGapCertified:false,continuumCertified:false,scope:"spectral band of the actual normalized S=L^(1/2) W L^(1/2)/lambda0 on the finite physical space"};
}

export function jointTail(c,k){
 integer(k,1n);
 return {edges:k,...dyadicBound(mul(Q(k),c.ratePerHighEdge),c.bandPrefactorDyadicExponent),scope:"probability of simultaneous high labels in a normalized band vector; no Gibbs interpretation"};
}

export function rootedTail(c,k){
 integer(k,1n);
 return {edges:k,animalDegreeUpper:10,animalBaseUpper:40,animalDyadicExponent:6n*(k-1n),...dyadicBound(mul(Q(k),c.ratePerHighEdge),c.bandPrefactorDyadicExponent+6n*(k-1n)),scope:"fixed root in a connected high-label edge component of size >=k"};
}

export function choose(n,k){integer(n);integer(k);if(k>n)throw Error("choose k<=n");k=k<n-k?k:n-k;if(k>4096n)throw Error("materialized binomial budget");let a=1n;for(let i=1n;i<=k;i++)a=a*(n-k+i)/i;return a}

export function regionTail(c,m,k){
 integer(m,1n);integer(k,1n);if(k>m)throw Error("threshold exceeds region size");
 const small=k<m-k?k:m-k,crude=m<k*ceilLog2(m)?m:k*ceilLog2(m),exact=small<=4096n&&m.toString(2).length*Number(small)<=65536?ceilLog2(choose(m,k)):null,union=exact===null?crude:exact<crude?exact:crude;
 return {regionEdges:m,threshold:k,unionDyadicExponent:union,exactBinomialExponent:exact,...dyadicBound(mul(Q(k),c.ratePerHighEdge),c.bandPrefactorDyadicExponent+union),scope:"any fixed region; at least k high representation labels, no independence assumed"};
}

export function canonicalLink(shape,e){
 if(!e||!Array.isArray(e.x)||e.x.length!==3||e.x.some(x=>typeof x!=="bigint")||!Number.isSafeInteger(e.mu)||e.mu<0||e.mu>=3)throw Error("BigInt coordinates and axis 0..2 required");
 return {x:e.x.map((x,i)=>{const a=x%shape[i];return a<0n?a+shape[i]:a}),mu:e.mu};
}

export function faceKey(x,a,b){return x.join(",")+":"+Math.min(a,b)+","+Math.max(a,b)}

export function supportAudit(shape,edges){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>typeof n!=="bigint"||n<2n)||!Array.isArray(edges)||!edges.length||edges.length>100000)throw Error("three BigInt extents >=2 and bounded nonempty support required");
 const seen=new Set(),faces=new Set(),clean=[];
 for(const raw of edges){
  const e=canonicalLink(shape,raw),id=e.x.join(",")+":"+e.mu;if(seen.has(id))throw Error("duplicate periodic edge");seen.add(id);clean.push({...e,N:raw.N});
  for(let nu=0;nu<3;nu++)if(nu!==e.mu){
   faces.add(faceKey(e.x,e.mu,nu));
   const y=[...e.x];y[nu]=y[nu]===0n?shape[nu]-1n:y[nu]-1n;faces.add(faceKey(y,e.mu,nu));
  }
 }
 return {shape:[...shape],edges:clean,edgeCount:BigInt(clean.length),touchedPlaquettes:BigInt(faces.size),maximumPlaquettes:4n*BigInt(clean.length),scope:"distinct spatial Wilson face factors removed by this edge set"};
}

export function supportTail(beta,shape,edges,r){
 beta=positive(beta);r=positive(r);const b=inverseBandExponent(r),a=supportAudit(shape,edges);
 let sum=Q(0n);for(const e of a.edges){integer(e.N);sum=add(sum,damping(beta,e.N+1n))}
 const cost=mul(Q(2n*a.touchedPlaquettes),beta),rate=sub(sum,cost);
 return {beta,r,support:a,dampingSum:sum,removalLogCost:cost,...dyadicBound(rate,b),volumeUniformLatticeGapCertified:false,continuumCertified:false};
}

export function verifyBand(beta,N,r,c){try{return serialize(c)===serialize(bandCertificate(beta,N,r))}catch{return false}}

export function verifySupport(beta,shape,edges,r,c){try{return serialize(c)===serialize(supportTail(beta,shape,edges,r))}catch{return false}}

export function scoreCertificate(beta,C,K,a=Q(1n),precision=20){
 beta=positive(beta);C=positive(C);K=positive(K);a=positive(a);
 if(!Number.isSafeInteger(precision)||precision<1||precision>128)throw Error("log precision in [1,128]");
 const z=mul(pow(beta,2),mul(C,K)),ratio=div(z,add(Q(1n),z)),rationalGap=div(Q(1n),mul(mul(Q(2n),a),add(Q(1n),z))),logGap=div(logBounds(div(Q(1n),ratio),precision)[0],mul(Q(2n),a));
 return {beta,C,K,a,precision,scoreBudget:z,excitedRatioSquaredUpper:ratio,physicalGapRationalLower:rationalGap,physicalGapLogLower:logGap,conditional:true,volumeUniformLatticeGapCertified:false,continuumCertified:false,scope:"requires stationary Poincare constant C and uniform conditional tangent score covariance bound K on the actual ground-state Markov transfer"};
}

export function verifyScore(beta,C,K,a,c){try{return serialize(c)===serialize(scoreCertificate(beta,C,K,a,c.precision))}catch{return false}}

export function curvatureCertificate(beta,a=Q(1n),precision=20){
 beta=positive(beta);a=positive(a);if(!Number.isSafeInteger(precision)||precision<1||precision>128)throw Error("log precision in [1,128]");
 const rho=sub(Q(2n),mul(Q(20n),beta)),base={beta,a,precision,spatialHessianBudget:mul(Q(16n),beta),temporalHessianBudget:mul(Q(4n),beta),ricciLower:Q(2n),weightedCurvatureLower:rho,continuumCertified:false};
 if(cmp(rho,Q(0n))<=0)return {...base,certified:false,volumeUniformLatticeGapCertified:false,reason:"positive curvature sufficient condition failed"};
 const C=div(Q(1n),rho),K=C,score=scoreCertificate(beta,C,K,a,precision);
 return {...base,certified:true,volumeUniformLatticeGapCertified:true,stationaryPoincareUpper:C,conditionalScoreCovarianceUpper:K,score:{...score,conditional:false,volumeUniformLatticeGapCertified:true,scope:"C and K supplied by proved auxiliary-cylinder curvature estimate"},scope:"unconditional strong-coupling bound for full temporal-gauge transfer, hence physical restriction; not a new largest beta region"};
}

export function verifyCurvature(beta,a,c){try{return serialize(c)===serialize(curvatureCertificate(beta,a,c.precision))}catch{return false}}

export function localConditionalBudget(beta){
 beta=positive(beta);const k=(24n*beta[0]+beta[1]-1n)/beta[1];
 return {beta,groundStateLogOscillation:mul(Q(6n),beta),stationaryConditionalLogOscillation:mul(Q(12n),beta),transitionConditionalLogOscillation:mul(Q(12n),beta),singleLinkPoincareUpper:k<=4096n?Q(1n<<k,2n):null,dyadicMultiplierExponent:k,scope:"all-beta single-link comparison to Haar; does not control joint Poincare or score covariance"};
}

export function scalingBudget(beta,a,m){
 beta=positive(beta);a=positive(a);m=positive(m);
 const z=sub(div(Q(1n),mul(Q(2n),mul(a,m))),Q(1n));
 return {beta,a,targetPhysicalGap:m,certifiedPossibleByRationalCriterion:z[0]>0n,requiredCKUpper:z[0]>0n?div(z,pow(beta,2)):null,conditional:true,continuumCertified:false,scope:"sufficient score budget for target gap; actual C and K not supplied"};
}

export function mixtureExample(n,epsilon){
 integer(n,1n);epsilon=positive(epsilon);if(cmp(epsilon,Q(1n))>=0)throw Error("epsilon in (0,1) required");
 const v=div(pow(epsilon,2),Q(16n));
 return {n,epsilon,singleLinkDensityInterval:[sub(Q(1n),epsilon),add(Q(1n),epsilon)],singleLinkPoincareUpper:div(add(Q(1n),epsilon),mul(Q(2n),sub(Q(1n),epsilon))),jointPoincareLower:mul(Q(n),v),scope:"two-component product Haar mixture on S3; not a Wilson Gibbs measure"};
}
