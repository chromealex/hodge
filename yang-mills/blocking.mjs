import { lattice, shift, edge, plaquetteEdges, plaquette, field, rng, haar, qMul, qConj, qDot, gaugeTransform } from "./lattice.mjs";
import { Q, add, sub, mul, div, cmp, pow, neg, min, expUpper, besselSeries, fact, serialize } from "./two-plaquettes.mjs";

export function geometry(shape,b=2){
 if(!Array.isArray(shape)||shape.length!==4||shape.some(n=>!Number.isSafeInteger(n)||n<5)||!Number.isSafeInteger(b)||b<2||b>8||shape.reduce((a,n)=>a*n*b,1)>200000)throw Error("four coarse extents >=5, b in [2,8], at most 200000 fine sites");
 const coarse=lattice(shape),fine=lattice(shape.map(n=>n*b)),groupOf=Array.from({length:fine.edges},(_,i)=>-1-i),paths=[],coarseSites=[];
 for(let X=0;X<coarse.sites;X++){let x=0;for(let mu=0;mu<4;mu++)x+=b*(Math.floor(X/coarse.strides[mu])%shape[mu])*fine.strides[mu];coarseSites.push(x);for(let mu=0;mu<4;mu++){const id=edge(coarse,X,mu),p=[];for(let k=0;k<b;k++){const e=edge(fine,shift(fine,x,mu,k),mu);if(groupOf[e]>=0)throw Error("overlapping paths");groupOf[e]=id;p.push(e)}paths.push(p)}}
 return {b,coarse,fine,paths,groupOf,coarseSites};
}

export function unit(q){return Array.isArray(q)&&q.length===4&&q.every(Number.isFinite)&&Math.abs(qDot(q,q)-1)<1e-9}

export function pathProduct(U,path){return path.reduce((p,i)=>qMul(p,U[i]),[1,0,0,0])}

export function blockLinks(G,U){if(!Array.isArray(U)||U.length!==G.fine.edges||!U.every(unit))throw Error("fine SU(2) link field required");return G.paths.map(p=>pathProduct(U,p))}

export function conditionalHaar(G,V,random){
 if(!Array.isArray(V)||V.length!==G.coarse.edges||!V.every(unit)||typeof random!=="function")throw Error("coarse SU(2) field and random source required");
 const U=field(G.fine,random);for(let i=0;i<G.paths.length;i++){const p=G.paths[i],prefix=pathProduct(U,p.slice(0,-1));U[p[p.length-1]]=qMul(qConj(prefix),V[i])}return U;
}

export function geometryAudit(G){
 const counts=new Map(),max=4*(6*G.b-1);let maxCoarseEdges=0,distinctGroups=true;
 for(let x=0;x<G.fine.sites;x++)for(let mu=0;mu<4;mu++)for(let nu=mu+1;nu<4;nu++){const ids=plaquetteEdges(G.fine,x,mu,nu).map(e=>G.groupOf[e]);if(new Set(ids).size!==4)distinctGroups=false;maxCoarseEdges=Math.max(maxCoarseEdges,ids.filter(i=>i>=0).length);for(const id of new Set(ids))counts.set(id,(counts.get(id)||0)+1)}
 return {pathCount:G.paths.length,fineEdges:G.fine.edges,coveredEdges:G.b*G.paths.length,allGroupIncidencesCorrect:[...counts].every(([i,n])=>n===(i>=0?6*G.b:6)),maxCoarseEdges,distinctGroups,adjacencyDegreeUpper:max};
}

export function supportAudit(G,faces){
 if(!Array.isArray(faces)||faces.length>100000)throw Error("face budget");
 const seen=new Set(),covered=new Set();for(const f of faces){if(!Array.isArray(f)||f.length!==3)throw Error("face tuple required");const [x,mu,nu]=f;if(![x,mu,nu].every(Number.isSafeInteger)||x<0||x>=G.fine.sites||mu<0||nu>3||mu>=nu)throw Error("invalid face tuple");const id=f.join(",");if(seen.has(id))throw Error("duplicate face");seen.add(id);for(const e of plaquetteEdges(G.fine,x,mu,nu))if(G.groupOf[e]>=0)covered.add(e)}
 const full=G.paths.flatMap((p,i)=>p.every(e=>covered.has(e))?[i]:[]),parent=Array.from({length:G.coarse.sites},(_,i)=>i),find=i=>{while(parent[i]!==i){parent[i]=parent[parent[i]];i=parent[i]}return i};
 let cycle=false;for(const e of full){const X=Math.floor(e/4),mu=e%4,a=find(X),b=find(shift(G.coarse,X,mu));if(a===b)cycle=true;else parent[a]=b}
 return {faceCount:faces.length,coveredFinePathEdges:covered.size,completeCoarseLinks:full,forest:!cycle,constantByForest:!cycle,necessaryFacesForDependence:2*G.b};
}

export function patch(G,X=0,mu=0,nu=1){
 if(![X,mu,nu].every(Number.isSafeInteger)||X<0||X>=G.coarse.sites||mu<0||mu>=nu||nu>3)throw Error("invalid coarse face");
 const x=G.coarseSites[X],F=[];for(let i=0;i<G.b;i++)for(let j=0;j<G.b;j++)F.push([shift(G.fine,shift(G.fine,x,mu,i),nu,j),mu,nu]);return F;
}

export function coarseCertificate(p,q,b=2,K=24,wp=5n,wq=4n){
 if(typeof p!=="bigint"||typeof q!=="bigint"||p<=0n||q<=0n||!Number.isSafeInteger(b)||b<2||b>8||!Number.isSafeInteger(K)||K<1||K>128||typeof wp!=="bigint"||typeof wq!=="bigint"||wq<=0n||wp<=wq)throw Error("positive radius, b in [2,8], K in [1,128], w>1 required");
 const radius=Q(p,q),a=Q(1n,8n),w=Q(wp,wq),degree=24*b-4,base={radius,b,K,w,a,degree,minimumCoarseExtent:5,coarseLeadingCoefficient:b===2?Q(1n,64n):null,physicalGapCertified:false,continuumCertified:false};
 if(cmp(radius,Q(BigInt(K+2)))>=0)return {...base,certified:false,reason:"Taylor condition unavailable"};
 const E=expUpper(radius,K),z=sub(add(Q(2n),radius),E);if(cmp(z,Q(0n))<=0)return {...base,certified:false,reason:"normalizer lower bound nonpositive"};
 const u=div(sub(sub(mul(Q(2n),E),Q(2n)),radius),z),t=div(mul(u,w),sub(Q(1n),a)),r=mul(Q(BigInt(4*degree)),t);if(cmp(r,Q(1n))>=0)return {...base,u,t,animalRatio:r,certified:false,reason:"animal sum diverges as a majorant"};
 const B=div(t,sub(Q(1n),r)),kp=mul(Q(BigInt(degree+1)),B),ok=cmp(kp,a)<0;
 return {...base,u,t,animalRatio:r,rootedActivityUpper:B,kpUpper:kp,certified:ok,localOscillationUpper:ok?mul(Q(BigInt(12*b)),a):null,reason:ok?"uniform conditional cluster expansion":"KP bound fails"};
}

export function verifyCoarse(p,q,c){try{return serialize(c)===serialize(coarseCertificate(p,q,c.b,c.K,c.w[0],c.w[1]))}catch{return false}}

export function localTail(c,M){if(!c.certified||!Number.isSafeInteger(M)||M<1||M>4096)throw Error("successful certificate and M in [1,4096] required");return div(c.localOscillationUpper,pow(c.w,M))}

export function taylorRemainder(c,beta){
 if(!c.certified||c.b!==2||cmp(beta,Q(0n))<0||cmp(beta,c.radius)>=0)throw Error("b=2 certified radius and 0<=beta<radius required");
 const z=div(beta,c.radius);return div(mul(c.localOscillationUpper,pow(z,5)),sub(Q(1n),z));
}

export function patchKernel(beta,s,b=2,N=8,K=32){
 if(cmp(beta,Q(0n))<0||cmp(s,Q(-1n))<0||cmp(s,Q(1n))>0||!Number.isSafeInteger(b)||b<2||b>8||!Number.isSafeInteger(N)||N<1||N>32||!Number.isSafeInteger(K)||K<0||K>128)throw Error("invalid patch parameters");
 const F=b*b,x=div(beta,Q(2n)),z=besselSeries(x,0,K);let prev=Q(1n),chi=mul(Q(2n),s),lo=Q(0n),hi=Q(0n);
 for(let n=1;n<=N;n++){
 const a=besselSeries(x,n,K),L=pow(div(a[0],z[1]),F),H=pow(min(Q(1n),div(a[1],z[0])),F),c=mul(Q(BigInt(n+1)),chi);
 lo=add(lo,mul(c,c[0]>=0n?L:H));hi=add(hi,mul(c,c[0]>=0n?H:L));const next=sub(mul(mul(Q(2n),s),chi),prev);prev=chi;chi=next;
 }
 const n=N+1,first=mul(Q(BigInt(n+1)**2n),pow(div(pow(x,n),Q(fact(n+1))),F)),rho=mul(pow(Q(BigInt(n+2),BigInt(n+1)),2),pow(div(x,Q(BigInt(n+2))),F));if(cmp(rho,Q(1n))>=0)throw Error("increase representation cutoff");const tail=div(first,sub(Q(1n),rho));
 return {beta,s,b,N,K,faces:F,centeredLower:sub(lo,tail),centeredUpper:add(hi,tail),densityLower:add(Q(1n),sub(lo,tail)),densityUpper:add(Q(1n),add(hi,tail)),tailUpper:tail,scope:"isolated square disk with fixed boundary, not the full 4D effective action"};
}
