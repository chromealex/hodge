import { Q, add, sub, mul, div, cmp, pow, min, max, serialize } from "./two-plaquettes.mjs";
import {improvedIncidence} from "./overlap.mjs";
import {sqrtLower} from "./physical-mixing.mjs";
import {lattice,plaquetteEdges} from "./lattice.mjs";
import {signGraph,treeGaugeSigns} from "./temporal-renormalization.mjs";

export function rational(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(x[0],x[1])}

export function positive(x){const r=rational(x);if(r[0]<=0n)throw Error("positive rational required");return r}

export function nonnegative(x){const r=rational(x);if(r[0]<0n)throw Error("nonnegative rational required");return r}

export function ratio(x){const r=nonnegative(x);if(cmp(r,Q(1n))>=0)throw Error("ratio in [0,1) required");return r}

export function integer(n,min=0n){if(typeof n!=="bigint"||n<min)throw Error("invalid BigInt integer");return n}

export function precision(bits){if(!Number.isSafeInteger(bits)||bits<16||bits>256)throw Error("precision 16..256 required")}

export function spatialRow(x,w=Q(1n)){
 x=nonnegative(x);w=positive(w);if(cmp(w,Q(1n))<0)throw Error("spatial weight >=1 required");
 const polynomial=add(add(Q(2n),mul(Q(8n),w)),mul(Q(2n),pow(w,2))),spatial=mul(x,polynomial),temporal=mul(Q(2n),x),total=add(spatial,temporal);
 return {x,w,spatialIncidencePolynomial:polynomial,spatial,temporal,total,certified:cmp(total,Q(1n))<0,initialBridgeInfluence:cmp(total,Q(1n))<0?div(temporal,sub(Q(1n),spatial)):null};
}

export function exactAlpha(alpha,B){
 alpha=ratio(alpha);integer(B,1n);
 if(B>256n||BigInt(alpha[0].toString(2).length+alpha[1].toString(2).length)*B>65536n)throw Error("exact Chebyshev materialization budget");
 if(alpha[0]===0n)return Q(0n);
 const [p,q]=alpha,p2=p*p;let u=1n,v=q;
 for(let j=2n;j<=B;j++){const t=2n*q*v-p2*u;u=v;v=t}
 return Q(p**B,v);
}

export function bridgePower(alpha,B,bits=64){
 alpha=ratio(alpha);integer(B,1n);precision(bits);
 const budget=B<=256n&&BigInt(alpha[0].toString(2).length+alpha[1].toString(2).length)*B<=65536n;
 const z=mul(Q(B),sub(Q(1n),alpha)),d=z[0]/z[1],e=1n-d;
 let upper,exact=false;
 if(alpha[0]===0n){upper=Q(0n);exact=true}
 else if(budget){upper=exactAlpha(alpha,B);exact=true}
 else {upper=alpha;if(e<0n){const k=e< -BigInt(bits)?BigInt(bits):-e;upper=min(alpha,Q(1n,1n<<k))}}
 return {alpha,B,bits,exactScalarMajorant:exact,bridgeInfluenceUpper:upper,oneSideInfluenceUpper:div(upper,Q(2n)),exponentialEnvelopeDyadicExponent:e,scope:"scalar nonnegative comparison recurrence, not an actual measured bridge influence"};
}

export function doubling(alpha){alpha=ratio(alpha);return div(pow(alpha,2),sub(Q(2n),pow(alpha,2)))}

export function spatialCertificate(beta,B,w=Q(1n),K=24,bits=48,rootBits=64){
 beta=positive(beta);integer(B,1n);w=positive(w);precision(rootBits);
 const incidence=improvedIncidence(beta[0],beta[1],K,bits),row=spatialRow(incidence.incidenceUpper,w),base={beta,B,w,K,bits,rootBits,incidence,row,spatialExtentsMin:4,continuumCertified:false};
 if(!row.certified)return {...base,certified:false,reason:"weighted Dobrushin row >=1"};
 return {...base,certified:true,power:bridgePower(row.initialBridgeInfluence,B,rootBits),scope:"actual auxiliary Wilson slab bridge comparison; volume-uniform for all fixed endpoint fields in this sufficient strong-coupling region"};
}

export function verifySpatial(beta,B,w,c){try{return serialize(c)===serialize(spatialCertificate(beta,B,w,c.K,c.bits,c.rootBits))}catch{return false}}

export function remoteInfluence(c,d,oneSide=false){
 integer(d);if(!c.certified||typeof oneSide!=="boolean")throw Error("certified spatial bridge required");
 const prefactor=oneSide?c.power.oneSideInfluenceUpper:c.power.bridgeInfluenceUpper,w=c.w,ok=d<=4096n&&BigInt(w[0].toString(2).length+w[1].toString(2).length)*d<=65536n;
 return {distance:d,oneSide,prefactor,spatialWeight:w,exponent:-d,mismatchProbabilityUpper:ok?div(prefactor,pow(w,Number(d))):null,scope:"coupled mismatch at a specified middle-slice link when endpoint changes are at base-site distance >=d"};
}

export function ratioFromInfluence(alpha,L,bits=64){
 alpha=ratio(alpha);L=positive(L);precision(bits);
 const r=div(alpha,add(Q(1n),sqrtLower(sub(Q(1n),pow(alpha,2)),bits)));
 return {alpha,L,bits,sliceConstantUpper:div(Q(1n),sub(Q(1n),alpha)),excitedRatioUpper:r,physicalGapRationalLower:div(sub(Q(1n),r),L)};
}

export function skeletonCertificate(beta,B,a=Q(1n),w=Q(1n),K=24,bits=48,rootBits=64){
 beta=positive(beta);integer(B,1n);a=positive(a);
 const unweighted=spatialCertificate(beta,B,Q(1n),K,bits,rootBits),weighted=spatialCertificate(beta,B,w,K,bits,rootBits),L=mul(Q(B),a),base={beta,B,a,w,K,bits,rootBits,physicalTimeStep:L,unweighted,weighted,continuumCertified:false};
 if(!unweighted.certified)return {...base,certified:false,volumeUniformLatticeGapCertified:false,reason:"unweighted strong-coupling row criterion failed"};
 const coarse=ratioFromInfluence(unweighted.power.bridgeInfluenceUpper,L,rootBits),fine=ratioFromInfluence(unweighted.row.initialBridgeInfluence,a,rootBits);
 return {...base,certified:true,volumeUniformLatticeGapCertified:true,coarse,fine,physicalGapRationalLower:max(coarse.physicalGapRationalLower,fine.physicalGapRationalLower),scope:"actual physical stationary skeleton via auxiliary local coupling and orbit projection; no extension beyond Stage 09 strong coupling"};
}

export function verifySkeleton(beta,B,a,w,c){try{return serialize(c)===serialize(skeletonCertificate(beta,B,a,w,c.K,c.bits,c.rootBits))}catch{return false}}

export function orbitWasserstein(bLeft,bRight,L=Q(1n),bits=64){
 bLeft=nonnegative(bLeft);bRight=nonnegative(bRight);L=positive(L);precision(bits);
 const alpha=add(bLeft,bRight),base={bLeft,bRight,L,bits,alpha,conditional:true,volumeUniformLatticeGapCertified:false,continuumCertified:false};
 if(cmp(alpha,Q(1n))>=0)return {...base,certified:false,reason:"supplied metric bridge coefficients do not contract"};
 return {...base,certified:true,...ratioFromInfluence(alpha,L,bits),scope:"conditional on actual orbit bridge W1 Lipschitz coefficients in a compact metric; no pointwise density odds hypothesis"};
}

export function verifyWasserstein(bLeft,bRight,L,c){try{return serialize(c)===serialize(orbitWasserstein(bLeft,bRight,L,c.bits))}catch{return false}}

export function tridiagonal(alpha,B,left=Q(1n),right=Q(1n)){
 alpha=ratio(alpha);left=nonnegative(left);right=nonnegative(right);
 if(!Number.isSafeInteger(B)||B<1||B>32)throw Error("tridiagonal diagnostic B in 1..32");
 const n=2*B-1,c=div(alpha,Q(2n)),diag=Array.from({length:n},()=>Q(1n)),rhs=Array.from({length:n},()=>Q(0n));rhs[0]=add(rhs[0],mul(c,left));rhs[n-1]=add(rhs[n-1],mul(c,right));
 for(let j=1;j<n;j++){const m=div(c,diag[j-1]);diag[j]=sub(diag[j],mul(c,m));rhs[j]=add(rhs[j],mul(m,rhs[j-1]))}
 const u=Array(n);for(let j=n-1;j>=0;j--)u[j]=div(add(rhs[j],j===n-1?Q(0n):mul(c,u[j+1])),diag[j]);
 const values=[left,...u,right],ok=u.every((v,j)=>cmp(v,mul(c,add(values[j],values[j+2])))===0);
 return {B,alpha,left,right,values,midpoint:values[B],verified:ok};
}

export function spatialAudit(shape,w=Q(1n)){
 w=positive(w);if(cmp(w,Q(1n))<0||!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<4)||shape.reduce((a,b)=>a*b,1)>8192)throw Error("weighted incidence diagnostic budget");
 const L=lattice(shape),hist=Array.from({length:L.edges},()=>[0,0,0]);
 const d=(i,j)=>{const a=Math.floor(i/3),b=Math.floor(j/3);return L.shape.reduce((s,n,k)=>{const t=Math.abs(Math.floor(a/L.strides[k])%n-Math.floor(b/L.strides[k])%n);return s+Math.min(t,n-t)},0)};
 for(let x=0;x<L.sites;x++)for(let mu=0;mu<3;mu++)for(let nu=mu+1;nu<3;nu++){
  const p=plaquetteEdges(L,x,mu,nu);for(const i of p)for(const j of p)if(i!==j){const k=d(i,j);if(k>2)throw Error("distance exceeds incidence bound");hist[i][k]++}
 }
 const totals=hist.map(h=>h.reduce((s,v,k)=>add(s,mul(Q(BigInt(v)),pow(w,k))),Q(0n))),expected=spatialRow(Q(0n),w).spatialIncidencePolynomial;
 return {shape:[...shape],edges:L.edges,expectedHistogram:[2,8,2],histogramsMatch:hist.every(h=>h.join(",")==="2,8,2"),weightedRowsMatch:totals.every(t=>cmp(t,expected)===0),expectedWeightedRow:expected};
}

export function binaryBridgeWasserstein(s,leftA,rightA,leftB,rightB){
 s=ratio(s);const v=[leftA,rightA,leftB,rightB];
 if(v.some(a=>!Array.isArray(a)||!a.length||a.length>4096||a.length!==v[0].length||a.some(x=>x!==1&&x!==-1)))throw Error("equal nonempty binary slices required");
 const b=div(s,add(Q(1n),pow(s,2)));let cost=Q(0n),hL=0n,hR=0n;
 for(let i=0;i<leftA.length;i++){if(leftA[i]!==leftB[i])hL++;if(rightA[i]!==rightB[i])hR++;cost=add(cost,mul(b,Q(BigInt(Math.abs(leftA[i]+rightA[i]-leftB[i]-rightB[i])),2n)))}
 return {s,componentCount:leftA.length,bLeft:b,bRight:b,hammingLeft:hL,hammingRight:hR,exactWasserstein:cost,upper:mul(b,Q(hL+hR)),scope:"product binary bridges with Hamming metric, not a Yang-Mills estimate"};
}

export function ladderAmplification(n){
 integer(n,2n);return {rungs:n,vertices:2n*n,edges:3n*n-2n,treeEdges:2n*n-1n,cycleRank:n-1n,changedOriginalLinks:1n,changedTreeGaugeHolonomies:n-1n,scope:"Z2-valued ladder embedded in a bounded-degree graph; tree coordinate changes need not be spatially local"};
}

export function ladderAudit(n){
 if(!Number.isSafeInteger(n)||n<2||n>6)throw Error("sign ladder diagnostic n in 2..6");
 const edges=[];for(let row=0;row<2;row++)for(let i=0;i<n-1;i++)edges.push([row*n+i,row*n+i+1]);
 for(let i=0;i<n;i++)edges.push([i,n+i]);
 const G=signGraph(2*n,edges),A=Array(edges.length).fill(1),B=[...A],rung=2*(n-1);B[rung]=-1;
 const u=treeGaugeSigns(G,A).links,v=treeGaugeSigns(G,B).links,T=new Set(G.tree),changed=edges.flatMap((e,i)=>!T.has(i)&&u[i]!==v[i]?[i]:[]);
 return {n,treeEdges:G.tree,flippedTreeEdge:rung,changedNonTreeLinks:changed,expected:n-1,verified:T.has(rung)&&changed.length===n-1};
}
