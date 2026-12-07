import {Q,add,sub,mul,div,cmp,pow,neg,min,max,isqrt,serialize} from "./two-plaquettes.mjs";
import {lattice,shift,plaquetteEdges} from "./lattice.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nonnegative(x){const r=rat(x);if(r[0]<0n)throw Error("nonnegative rational required");return r}

export function positive(x){const r=rat(x);if(r[0]<=0n)throw Error("positive rational required");return r}

export function sqrtLo(x,bits=64){x=nonnegative(x);if(!Number.isSafeInteger(bits)||bits<16||bits>256)throw Error("bits in 16..256");const a=isqrt(x[0]),b=isqrt(x[1]);if(a*a===x[0]&&b*b===x[1])return Q(a,b);const D=1n<<BigInt(bits);return Q(isqrt(x[0]*D*D/x[1]),D)}

export function vacuumCertificate(kappa,lambda,bits=64){
 kappa=positive(kappa);lambda=nonnegative(lambda);sqrtLo(Q(1n),bits);
 const t=mul(kappa,lambda),x=mul(Q(128n,3n),t),a=div(x,Q(2n)),base={kappa,lambda,t,bits,sourceNormUpper:a,bilinearConstant:Q(1n,2n),strictProductThreshold:Q(3n,128n),seriesRatioUpper:x,fullSpacetimeContinuumCertified:false,weakSpatialCouplingGapCertified:false};
 if(cmp(x,Q(1n))>=0)return {...base,certified:false,reason:"vacuum series majorant is outside the strict disk"};
 const root=sqrtLo(sub(Q(1n),x),bits),rho=sub(Q(1n),root),g=div(rho,Q(4n)),gap=div(root,kappa);
 return {...base,certified:true,volumeUniformVacuumExpansionCertified:true,volumeUniformHamiltonianGapCertified:gap[0]>0n,rhoUpper:rho,gradientPerLinkUpper:g,hessianOperatorNormUpper:rho,groundEnergyPerLinkLower:neg(div(pow(g,2),mul(Q(2n),kappa))),groundEnergyPerLinkUpper:Q(0n),hamiltonianGapLower:gap,analyticFormula:"sqrt(1-128*kappa*lambda/3)/kappa",scope:"actual finite spatial lattice Hamiltonian with time continuous, extents >=2; no spatial continuum construction"};
}

export function verifyVacuum(kappa,lambda,c){try{return serialize(c)===serialize(vacuumCertificate(kappa,lambda,c.bits))}catch{return false}}

export function catalan(n){if(!Number.isSafeInteger(n)||n<0||n>512)throw Error("Catalan budget 0..512");let c=1n;for(let j=0;j<n;j++)c=c*BigInt(4*j+2)/BigInt(j+2);return c}

export function seriesBudget(kappa,lambda,K=8,bits=64){
 if(!Number.isSafeInteger(K)||K<0||K>512)throw Error("series order 0..512");
 const c=vacuumCertificate(kappa,lambda,bits);if(!c.certified)return {certificate:c,certified:false};
 const a=c.sourceNormUpper,x=c.seriesRatioUpper,terms=Array.from({length:K},(_,i)=>mul(Q(catalan(i),2n**BigInt(i)),pow(a,i+1))),partial=terms.reduce(add,Q(0n)),tail=min(c.rhoUpper,div(mul(a,pow(x,K)),sub(Q(1n),x)));
 return {certificate:c,K,certified:true,terms,partialNormMajorant:partial,remainderNormUpper:tail,perLinkGradientRemainderUpper:div(tail,Q(4n)),localGradientComparisonAcrossToriUpper:div(tail,Q(2n)),groundEnergyPerLinkComparisonAcrossToriUpper:div(mul(c.rhoUpper,tail),mul(Q(8n),kappa)),sufficientMinimumExtentForRootedCoefficientAgreement:BigInt(4*K+3),scope:"absolute connected-plaquette order majorants; finite-size comparison at equal couplings and common local neighborhoods, not evaluation of all coefficients"};
}

export function verifySeries(kappa,lambda,c){try{return serialize(c)===serialize(seriesBudget(kappa,lambda,c.K,c.certificate.bits))}catch{return false}}

export function blockingBudget(kappa,lambda,bits=64){
 const c=vacuumCertificate(kappa,lambda,bits),base={certificate:c,blockFactor:2,certified:false,fullEffectiveHamiltonianClosed:false,continuumCertified:false,retainedMarginalHessianLower:null,retainedMarginalHessianUpper:null};
 if(!c.certified)return {...base,reason:"vacuum bound unavailable"};
 const r=c.rhoUpper,curv=sub(Q(1n),mul(Q(2n),r)),gap=c.hamiltonianGapLower;
 if(curv[0]<=0n)return {...base,inheritedCoarseDirichletGapLower:gap,reason:"available fiber curvature not positive"};
 const upper=div(r,mul(Q(2n),curv));
 return {...base,certified:true,fiberRicciMinusLogDensityHessianLower:curv,fiberPoincareUpper:div(Q(1n),curv),discardedDirichletEnergyLower:div(curv,mul(Q(2n),kappa)),retainedMarginalHessianLower:neg(div(r,Q(2n))),retainedMarginalHessianUpper:upper,strictHessianUpperContraction:cmp(upper,r)<0,nonincreasingHessianMajorant:cmp(upper,r)<=0,inheritedCoarseDirichletGapLower:gap,coarseKineticMultiplier:Q(2n),analyticFiberProductThreshold:Q(9n,512n),analyticHessianContractionProductThreshold:Q(21n,2048n),scope:"factor-two disjoint straight-path coarse variables of actual vacuum measure; fiber coercivity and compressed ground-state Dirichlet form, not a closed Hamiltonian RG"};
}

export function verifyBlocking(kappa,lambda,c){try{return serialize(c)===serialize(blockingBudget(kappa,lambda,c.certificate.bits))}catch{return false}}

export function geometry(shape,budget=4096){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(v=>!Number.isSafeInteger(v)||v<2)||shape.reduce((a,b)=>a*b,1)>budget)throw Error("spatial geometry budget");
 return lattice(shape)
}

export function sectorAudit(shape,labels){
 const L=geometry(shape);
 if(!Array.isArray(labels)||labels.some(a=>!Array.isArray(a)||a.length!==2||!Number.isSafeInteger(a[0])||a[0]<0||a[0]>=L.edges||!Number.isSafeInteger(a[1])||a[1]<1||a[1]>1024)||new Set(labels.map(a=>a[0])).size!==labels.length)throw Error("distinct valid nontrivial labels required");
 const vertices=new Map(),seams=[0,0,0],total=labels.reduce((s,[e,n])=>s+n,0);
 for(const [e,n] of labels){const x=Math.floor(e/3),mu=e%3,y=shift(L,x,mu);for(const v of [x,y]){let z=vertices.get(v)||[0,0];vertices.set(v,[z[0]+n,Math.max(z[1],n)])}if(Math.floor(x/L.strides[mu])%shape[mu]===shape[mu]-1)seams[mu]^=n%2}
 const singletsPossible=[...vertices.values()].every(([s,m])=>s%2===0&&2*m<=s),centerEven=seams.every(s=>s===0);
 return {shape,total,singletsPossible,centerEven,seamParities:seams,allowed:singletsPossible&&centerEven}
}

export function lowDegreeAudit(shape){
 const L=geometry(shape,64),counts=[0,0,0,0],allowed=[0,0,0,0],physical=[0,0,0,0];
 function rec(start,left,list){if(!left){const d=list.reduce((s,a)=>s+a[1],0),c=sectorAudit(shape,list);counts[d]++;if(c.singletsPossible)physical[d]++;if(c.allowed)allowed[d]++;return}for(let e=start;e<L.edges;e++)for(let n=1;n<=left;n++)rec(e+1,left-n,[...list,[e,n]])}
 for(let k=1;k<=3;k++)rec(0,k,[]);
 if(allowed.some(v=>v!==0))throw Error("center-even low degree obstruction");
 return {shape,counts,physical,allowed,verified:true}
}

export function skeletonAudit(shape){
 const L=geometry(shape);if(shape.some(v=>v%2||v<4))throw Error("even fine extents >=4 required");
 const used=new Set(),paths=[];
 for(let x=0;x<L.sites;x++)if(shape.every((n,mu)=>Math.floor(x/L.strides[mu])%n%2===0))for(let mu=0;mu<3;mu++){const path=[3*x+mu,3*shift(L,x,mu)+mu];if(path.some(e=>used.has(e)))throw Error("overlap");for(const e of path)used.add(e);paths.push(path)}
 let maxHit=0,hist=[0,0,0,0,0];
 for(let x=0;x<L.sites;x++)for(let mu=0;mu<3;mu++)for(let nu=mu+1;nu<3;nu++){const n=plaquetteEdges(L,x,mu,nu).filter(e=>used.has(e)).length;hist[n]++;maxHit=Math.max(maxHit,n)}
 const coarse=shape.map(v=>v/2),g=Math.min(4,...coarse),minimumOrder=g;
 if(maxHit>2||paths.length!==3*coarse.reduce((a,b)=>a*b,1))throw Error("skeleton invariant");
 return {shape,coarse,paths:paths.length,usedFineLinks:used.size,maxSkeletonLinksPerPlaquette:maxHit,hist,coarseGirth:g,firstPossibleNonconstantTaylorOrder:minimumOrder,verified:true,scope:"lower bound on first possible order, not proof that its coefficient is nonzero"};
}

export function sum(v){return v.reduce(add,Q(0n))}

export function unitQuaternion(x){return Array.isArray(x)&&x.length===4&&cmp(sum(x.map(v=>pow(rat(v),2))),Q(1n))===0}

export function qmul(a,b){const [w,x,y,z]=a,[s,u,v,t]=b;return [sub(mul(w,s),sum([mul(x,u),mul(y,v),mul(z,t)])),sum([mul(w,u),mul(x,s),mul(y,t),neg(mul(z,v))]),sum([mul(w,v),neg(mul(x,t)),mul(y,s),mul(z,u)]),sum([mul(w,t),mul(x,v),neg(mul(y,u)),mul(z,s)])]}

export function qconj(a){return [a[0],...a.slice(1).map(neg)]}

export function basisQuat(i){return Array.from({length:4},(_,j)=>Q(i===j?1n:0n))}

export function faceTrace(field,ids){return qmul(qmul(qmul(field[ids[0]],field[ids[1]]),qconj(field[ids[2]])),qconj(field[ids[3]]))[0]}

export function popcount(x){let c=0;while(x){c+=x&1;x>>=1}return c}

export function secondOrderPair(field,p,qids){
 if(!Array.isArray(field)||field.length>2048||!Array.isArray(p)||!Array.isArray(qids)||[p,qids].some(ids=>ids.length!==4||new Set(ids).size!==4||ids.some(e=>!Number.isSafeInteger(e)||e<0||e>=field.length||!unitQuaternion(field[e]))))throw Error("unit quaternion plaquette inputs required");
 const shared=p.filter(e=>qids.includes(e)),c=shared.length,M=1<<c,all=M-1,memo=new Map(),u=[...field],product=()=>mul(faceTrace(u,p),faceTrace(u,qids));
 function mean(mask){if(memo.has(mask))return memo.get(mask);function rec(i){while(i<c&&!(mask&(1<<i)))i++;if(i===c)return product();const e=shared[i],old=u[e];let v=Q(0n);for(let j=0;j<4;j++){u[e]=basisQuat(j);v=add(v,rec(i+1))}u[e]=old;return div(v,Q(4n))}const x=rec(0);memo.set(mask,x);return x}
 const components=[];let total=Q(0n),f2=Q(0n),Af2=Q(0n);
 for(let h=0;h<M;h++){const low=all^h;let v=Q(0n),s=h;while(true){v=add(v,popcount(s)%2?neg(mean(low|s)):mean(low|s));if(s===0)break;s=(s-1)&h}
  const E=BigInt(3*(8-2*c)+8*popcount(h)),factor=E?sub(Q(1n,3n*E),Q(1n,72n)):Q(0n);components.push({highMask:h,casimir:E,value:v,factor});total=add(total,v);f2=add(f2,mul(factor,v));Af2=add(Af2,mul(Q(E),mul(factor,v)))
 }
 let grad=Q(0n);
 for(const e of shared)for(let k=1;k<4;k++){const old=u[e];u[e]=qmul(old,basisQuat(k));grad=add(grad,mul(faceTrace(u,p),faceTrace(u,qids)));u[e]=old}
 const meanProduct=c===4?mean(all):Q(0n),rhs=sub(div(grad,Q(36n)),div(meanProduct,Q(3n)));
 if(cmp(total,product())!==0||cmp(Af2,rhs)!==0)throw Error("second-order eigen-equation identity failed");
 return {shared:c,components,product:total,meanProduct,gradientProduct:grad,secondOrderContribution:f2,laplacianContribution:Af2,centeredRightHandSide:rhs,verified:true,scope:"exact ordered pair contribution to F2; no full interacting spectrum computed"};
}

export function diagnosticField(n){return Array.from({length:n},(_,i)=>i%5===0?basisQuat(i%4):Array.from({length:4},(_,j)=>Q((i+j)%3===0?-1n:1n,2n)))}

export function plaquetteDiagnostic(kind="adjacent"){
 const L=lattice([4,4,4]),p=plaquetteEdges(L,0,0,1),q=kind==="self"?p:kind==="adjacent"?plaquetteEdges(L,shift(L,0,0),0,1):kind==="disjoint"?plaquetteEdges(L,shift(L,0,2,2),0,1):null;
 if(!q)throw Error("self, adjacent or disjoint required");return secondOrderPair(diagnosticField(L.edges),p,q)
}
