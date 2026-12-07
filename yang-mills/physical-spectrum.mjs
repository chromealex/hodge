import { Q, add, sub, mul, div, cmp, pow, neg, min, max, abs, serialize } from "./two-plaquettes.mjs";
import {piBounds} from "./uv-bridge.mjs";
import { lattice, shift, edge, qMul, qConj, qDot } from "./lattice.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair with positive denominator required");return Q(x[0],x[1])}

export function nonnegative(x){const r=rat(x);if(r[0]<0n)throw Error("nonnegative rational required");return r}

export function positive(x){const r=rat(x);if(r[0]<=0n)throw Error("positive rational required");return r}

export function shapeCheck(shape){if(!Array.isArray(shape)||![3,4].includes(shape.length)||shape.some(n=>!Number.isSafeInteger(n)||n<2))throw Error("three or four safe integer extents >=2 required");return [...shape]}

export function vertex(shape,x){if(!Array.isArray(x)||x.length!==shape.length||x.some(n=>!Number.isSafeInteger(n)))throw Error("invalid vertex");return x.map((n,i)=>{const r=n%shape[i];return r<0?r+shape[i]:r})}

export function link(shape,e){if(!e||!Number.isSafeInteger(e.mu)||e.mu<0||e.mu>=shape.length)throw Error("invalid oriented link");return {x:vertex(shape,e.x),mu:e.mu}}

export function key(e){return e.x.join(",")+":"+e.mu}

export function advance(shape,x,mu,s){const y=[...x];y[mu]=s===1?(y[mu]===shape[mu]-1?0:y[mu]+1):(y[mu]===0?shape[mu]-1:y[mu]-1);return y}

export function liftAudit(shape,support){
 shape=shapeCheck(shape);if(!Array.isArray(support)||!support.length||support.length>100000)throw Error("nonempty bounded support required");
 const S=support.map(e=>link(shape,e));if(new Set(S.map(key)).size!==S.length)throw Error("duplicate periodic links");
 const graph=new Map();
 function append(x,y,mu,s){const a=x.join(","),b=y.join(",");if(!graph.has(a))graph.set(a,[]);graph.get(a).push({b,mu,s})}
 for(const e of S){const y=advance(shape,e.x,e.mu,1);append(e.x,y,e.mu,1);append(y,e.x,e.mu,-1)}
 const lifts=new Map();let components=0,winding=null,maxPath=0;
 for(const root of graph.keys()){
  if(lifts.has(root))continue;components++;lifts.set(root,Array(shape.length).fill(0));const queue=[root];
  for(let i=0;i<queue.length;i++){const a=queue[i],u=lifts.get(a);for(const {b,mu,s} of graph.get(a)){const v=[...u];v[mu]+=s;if(!lifts.has(b)){lifts.set(b,v);queue.push(b)}else{const d=v.map((x,j)=>x-lifts.get(b)[j]);if(d.some(x=>x!==0)&&!winding)winding=d}}}
  for(const a of queue)maxPath=Math.max(maxPath,lifts.get(a).reduce((s,x)=>s+Math.abs(x),0))
 }
 if(winding&&winding.some((x,i)=>x%shape[i]!==0))throw Error("lift mismatch not a torus period");
 return {links:S.length,vertices:graph.size,components,nonwinding:winding===null,windingDisplacement:winding,liftRootDistanceUpper:maxPath,scope:"support lift condition; contractible cycles may be present"};
}

export function localityBudget(shape,terms){
 shape=shapeCheck(shape);if(!Array.isArray(terms)||terms.length>100000)throw Error("bounded interaction list required");
 const rows=new Map(),windingTerms=[];
 let totalOccurrences=0;
 for(let i=0;i<terms.length;i++){
  const t=terms[i],h=nonnegative(t.hessianNorm),a=liftAudit(shape,t.support),S=t.support.map(e=>link(shape,e));totalOccurrences+=S.length;
  if(totalOccurrences>1000000)throw Error("support occurrence budget");
  if(!a.nonwinding&&h[0]!==0n)windingTerms.push(i);
  const w=mul(h,Q(BigInt(S.length)**2n));for(const e of S){const k=key(e);rows.set(k,add(rows.get(k)||Q(0n),w))}
 }
 const J=[...rows.values()].reduce(max,Q(0n));
 return {shape,terms:terms.length,totalOccurrences,J,windingTerms,certified:windingTerms.length===0,scope:"caller supplies genuine C2 gauge-invariant interaction Hessian norm bounds at the identity"};
}

export function wardBound(shape,J,K=16){
 if(!Array.isArray(shape)||![3,4].includes(shape.length)||shape.some(n=>typeof n!=="bigint"||n<2n)||!Number.isSafeInteger(K)||K<2||K>64)throw Error("BigInt extents >=2 and K in [2,64] required");
 J=nonnegative(J);const L=shape.reduce((a,b)=>a>b?a:b),axis=shape.indexOf(L),pi=piBounds(K),p2=mul(Q(4n,L*L),pow(pi[1],2));
 return {shape:[...shape],J,K,axis,polarizationAxis:(axis+1)%shape.length,longestExtent:L,momentumSquaredUpper:p2,transverseRayleighUpper:mul(J,p2),uniformPositiveHessianRuledOutIfJBounded:true,physicalGapCertified:false,continuumCertified:false,scope:"conditional C2 gauge-invariant nonwinding interaction decomposition and uniform J along growing boxes; not a transfer spectrum"};
}

export function verifyWard(shape,J,c){try{return serialize(c)===serialize(wardBound(shape,J,c.K))}catch{return false}}

export function loopCurrent(shape,start,steps,coefficient=Q(1n)){
 shape=shapeCheck(shape);coefficient=rat(coefficient);let x=vertex(shape,start);const root=x.join(",");
 if(!Array.isArray(steps)||!steps.length||steps.length>100000||steps.some(s=>!Number.isSafeInteger(s)||!s||Math.abs(s)>shape.length))throw Error("signed one-based axis steps required");
 const S=new Map(),winding=Array(shape.length).fill(0);
 for(const s of steps){const mu=Math.abs(s)-1,d=Math.sign(s),y=advance(shape,x,mu,d),e={x:d===1?x:y,mu},k=key(e);if(!S.has(k))S.set(k,{e,current:0n});S.get(k).current+=BigInt(d);winding[mu]+=d;x=y}
 if(x.join(",")!==root)throw Error("walk is not closed");
 const support=[...S.values()].map(a=>a.e),currents=[...S.values()].map(a=>a.current),h=mul(abs(coefficient),Q(currents.reduce((s,n)=>s+n*n,0n))),a=liftAudit(shape,support);
 return {support,currents,windingDisplacement:winding,hessianNorm:h,nonwindingSupport:a.nonwinding,scope:"Hessian norm at identity of coefficient*(1-s(loop holonomy))"};
}

export function wilsonBudget(dim,beta){
 if(![3,4].includes(dim))throw Error("dimension must be 3 or 4");
 return mul(nonnegative(beta),Q(128n*BigInt(dim-1)));
}

export function unit(q){return Array.isArray(q)&&q.length===4&&q.every(Number.isFinite)&&Math.abs(qDot(q,q)-1)<=1e-9}

export function fundamentalHolonomies(shape,U){
 shape=shapeCheck(shape);if(shape.length!==3||shape.reduce((a,b)=>a*b,1)>4096)throw Error("spatial tree diagnostic budget 4096 sites");
 const L=lattice(shape);if(!Array.isArray(U)||U.length!==L.edges||!U.every(unit))throw Error("unit link field required");
 const g=Array(L.sites),tree=new Set();g[0]=[1,0,0,0];
 for(let x=1;x<L.sites;x++){let mu=2;while(Math.floor(x/L.strides[mu])%shape[mu]===0)mu--;const y=x-L.strides[mu],e=edge(L,y,mu);tree.add(e);g[x]=qMul(g[y],U[e])}
 const holonomies=[],nonTreeEdges=[];for(let e=0;e<L.edges;e++)if(!tree.has(e)){const x=Math.floor(e/3),mu=e%3;holonomies.push(qMul(qMul(g[x],U[e]),qConj(g[shift(L,x,mu)])));nonTreeEdges.push(e)}
 return {shape,treeEdges:[...tree],nonTreeEdges,holonomies,rank:holonomies.length};
}

export function signature(holonomies){
 if(!Array.isArray(holonomies)||holonomies.length>64||!holonomies.every(unit))throw Error("signature budget 64 unit quaternions");
 const single=holonomies.map(q=>q[0]),pair=[],triple=[];
 for(let i=0;i<holonomies.length;i++)for(let j=i+1;j<holonomies.length;j++){const v=qMul(holonomies[i],holonomies[j]);pair.push(v[0]);for(let k=j+1;k<holonomies.length;k++)triple.push(qMul(v,holonomies[k])[0])}
 return {single,pair,triple,values:[...single,...pair,...triple],generatorCount:single.length+pair.length+triple.length};
}

export function matrix(A,n=null){
 if(!Array.isArray(A)||!A.length||A.length>128||n!==null&&A.length!==n||A.some(r=>!Array.isArray(r)||r.length!==A.length))throw Error("square rational matrix of size 1..128 required");
 return A.map(r=>r.map(rat));
}

export function symmetric(A){return A.every((r,i)=>r.every((v,j)=>cmp(v,A[j][i])===0))}

export function psd(A,strict=false){
 A=matrix(A);if(!symmetric(A))return false;
 for(let k=0;k<A.length;k++){
  const d=A[k][k];if(d[0]<0n||strict&&d[0]===0n)return false;
  if(d[0]===0n){if(A[k].slice(k+1).some(v=>v[0]!==0n))return false;continue}
  for(let i=k+1;i<A.length;i++)for(let j=i;j<A.length;j++){const v=sub(A[i][j],div(mul(A[i][k],A[k][j]),d));A[i][j]=v;A[j][i]=v}
 }
 return true;
}

export function matrixDifference(G,C,q){return G.map((r,i)=>r.map((v,j)=>sub(mul(q,v),C[i][j])))}

export function inverse(A){
 A=matrix(A);const n=A.length,B=A.map((r,i)=>[...r,...Array.from({length:n},(_,j)=>Q(i===j?1n:0n))]);
 for(let k=0;k<n;k++){let j=k;while(j<n&&!B[j][k][0])j++;if(j===n)throw Error("singular matrix");[B[k],B[j]]=[B[j],B[k]];const p=B[k][k];B[k]=B[k].map(x=>div(x,p));for(let i=0;i<n;i++)if(i!==k&&B[i][k][0]){const a=B[i][k];B[i]=B[i].map((x,j)=>sub(x,mul(a,B[k][j])))}}
 return B.map(r=>r.slice(n));
}

export function capturedTrace(G,C){const I=inverse(G);return I.reduce((s,r,i)=>r.reduce((a,v,j)=>add(a,mul(v,C[j][i])),s),Q(0n))}

export function spectralCertificate(G,C,q,traceUpper,physicalStepUpper){
 G=matrix(G);C=matrix(C,G.length);q=nonnegative(q);traceUpper=nonnegative(traceUpper);physicalStepUpper=positive(physicalStepUpper);
 if(cmp(q,Q(1n))>0||!psd(G,true)||!psd(C)||!psd(matrixDifference(G,C,Q(1n)))||!psd(matrixDifference(G,C,q)))throw Error("need G>0, 0<=C<=G and C<=q G with q<=1");
 const captured=capturedTrace(G,C);if(cmp(traceUpper,captured)<0)throw Error("full trace upper below captured trace");
 const tail=sub(traceUpper,captured),ratio=min(Q(1n),min(traceUpper,add(q,tail))),trialLower=C.reduce((s,r,i)=>max(s,div(r[i],G[i][i])),Q(0n)),ok=cmp(ratio,Q(1n))<0;
 return {dimension:G.length,compressionRatioUpper:q,fullExcitedTraceUpper:traceUpper,capturedTrace:captured,complementNormUpper:tail,fullRatioUpper:ratio,trialRatioLower:trialLower,physicalStepUpper,physicalGapLower:ok?div(sub(Q(1n),ratio),physicalStepUpper):null,certified:ok,conditional:true,physicalGapCertified:false,continuumCertified:false,scope:"conditional on actual centered physical Gram and Euclidean moment matrices and a full excited-trace upper bound"};
}

export function verifySpectral(G,C,q,R,L,c){try{return serialize(c)===serialize(spectralCertificate(G,C,q,R,L))}catch{return false}}
