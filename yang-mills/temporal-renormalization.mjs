import { Q, add, sub, mul, div, cmp, pow, min, max, isqrt, serialize } from "./two-plaquettes.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(x[0],x[1])}

export function positive(x){const r=rat(x);if(r[0]<=0n)throw Error("positive rational required");return r}

export function nonnegative(x){const r=rat(x);if(r[0]<0n)throw Error("nonnegative rational required");return r}

export function int(n,lo=0n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt integer");return n}

export function ceilQ(x){x=nonnegative(x);return (x[0]+x[1]-1n)/x[1]}

export function ceilLog2(n){int(n,1n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

export function dyadic(k){if(typeof k!=="bigint")throw Error("integer dyadic exponent required");if(k>4096n||k< -4096n)return null;return k>=0n?Q(1n<<k):Q(1n,1n<<(-k))}

export function sqrtLower(x,bits=64){x=nonnegative(x);if(!Number.isSafeInteger(bits)||bits<16||bits>256)throw Error("precision 16..256 required");const a=isqrt(x[0]),b=isqrt(x[1]);if(a*a===x[0]&&b*b===x[1])return Q(a,b);const D=1n<<BigInt(bits);return Q(isqrt(x[0]*D*D/x[1]),D)}

export function geometry(shape){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>typeof n!=="bigint"||n<2n))throw Error("three BigInt spatial extents >=2 required");
 const V=shape.reduce((a,b)=>a*b,1n),M=3n*V,D=M-V+1n;
 return {shape:[...shape],vertices:V,links:M,treeEdges:V-1n,cycleRank:D};
}

export function orbitBudget(beta,shape){
 beta=positive(beta);const G=geometry(shape),D=Q(G.cycleRank),x=mul(beta,D),g=ceilQ(mul(Q(4n),x)),old=ceilQ(mul(Q(4n*G.links),beta)),eps=dyadic(-g);
 return {beta,geometry:G,coreLogRange:[sub(Q(0n),x),x],crossOddsLogUpper:mul(Q(4n),x),minorizationDyadicExponent:g,minorizationLower:eps,oneStepRatioUpper:eps===null?null:sub(Q(1n),eps),finiteVolumeDimensionlessGapLower:eps,stage01Exponent:old,volumeUniformLatticeGapCertified:false,continuumCertified:false,scope:"actual separately gauge-averaged physical Wilson transfer on a finite spatial torus"};
}

export function verifyOrbit(beta,shape,c){try{return serialize(c)===serialize(orbitBudget(beta,shape))}catch{return false}}

export function floorShift(n,k){int(n);int(k);if(n===0n||k>=BigInt(n.toString(2).length))return 0n;return n>>k}

export function localDecimation(beta,shape,B,k,bits=64){
 int(B,1n);int(k);if(!Number.isSafeInteger(bits)||bits<16||bits>256)throw Error("precision 16..256 required");
 const c=orbitBudget(beta,shape);if(k>c.geometry.cycleRank)throw Error("local changed-link count exceeds cycle rank");
 const initial=mul(Q(4n*k),c.beta),d=floorShift(B-1n,c.minorizationDyadicExponent),h=ceilLog2(ceilQ(max(Q(1n),initial))),e=h-d;
 let upper=initial;
 if(d<=4096n)upper=min(upper,mul(initial,dyadic(-d)));
 if(e<=0n)upper=min(upper,dyadic(e< -BigInt(bits)?-BigInt(bits):e));
 return {reference:c,B,k,bits,initialLogOddsUpper:initial,dampingFloor:d,logOddsDyadicExponent:e,logOddsRationalUpper:upper,conditionalOneNeighborTVUpper:min(Q(1n),div(upper,Q(4n))),volumeUniformLatticeGapCertified:false,continuumCertified:false,scope:"two input orbits differing in at most k non-tree holonomies in a fixed tree gauge; contraction rate still depends on total cycle rank"};
}

export function verifyLocal(beta,shape,B,k,c){try{return serialize(c)===serialize(localDecimation(beta,shape,B,k,c.bits))}catch{return false}}

export function decimatedCertificate(beta,shape,B,a=Q(1n),bits=64){
 a=positive(a);const D=geometry(shape).cycleRank,c=localDecimation(beta,shape,B,D,bits),L=mul(Q(B),a),alpha=div(c.logOddsRationalUpper,Q(2n)),base={reference:c,B,a,bits,physicalTimeStep:L,sliceInfluenceUpper:alpha,volumeUniformLatticeGapCertified:false,continuumCertified:false};
 if(cmp(alpha,Q(1n))>=0)return {...base,certified:false,reason:"decimated bridge row upper is not <1; sufficient test failed"};
 const C=div(Q(1n),sub(Q(1n),alpha)),r=div(alpha,add(Q(1n),sqrtLower(sub(Q(1n),pow(alpha,2)),bits)));
 return {...base,certified:true,sliceConstantUpper:C,decimatedExcitedRatioUpper:r,physicalGapRationalLower:div(sub(Q(1n),r),L),scope:"actual finite-volume physical stationary path after exact temporal decimation; no spatial truncation or volume-uniform claim"};
}

export function verifyDecimated(beta,shape,B,a,c){try{return serialize(c)===serialize(decimatedCertificate(beta,shape,B,a,c.bits))}catch{return false}}

export function requiredPower(beta,shape,target){
 int(target,1n);const c=orbitBudget(beta,shape),h=ceilLog2(ceilQ(max(Q(1n),c.crossOddsLogUpper))),g=c.minorizationDyadicExponent,coefficient=h+target;
 const already=target<=4096n&&cmp(c.crossOddsLogUpper,dyadic(-target))<=0;
 const B=already?1n:g+BigInt(coefficient.toString(2).length)<=4096n?1n+(coefficient<<g):null;
 if(B!==null){const x=localDecimation(beta,shape,B,c.geometry.cycleRank,Math.min(256,Math.max(64,Number(target>256n?256n:target))));if(cmp(x.logOddsRationalUpper,dyadic(-target)??Q(1n))>0&&target<=256n)throw Error("required time power invariant failed")}
 return {reference:c,target,coefficient,dyadicExponent:g,additiveOne:true,B,alreadyCertifiedAtOne:already,analyticLogOddsUpperExponent:-target,scope:"B=1+(h+target)2^g suffices unless already at B=1; no guarantee Ba stays bounded"};
}

export function binaryProduct(r,m,B=1){
 r=nonnegative(r);int(m,1n);
 if(cmp(r,Q(1n))>=0||!Number.isSafeInteger(B)||B<1||B>128)throw Error("r in [0,1), power 1..128 required");
 const s=pow(r,B),u=div(add(Q(1n),s),sub(Q(1n),s)),base=pow(u,2),alpha=div(mul(Q(2n),s),add(Q(1n),pow(s,2))),C=div(add(Q(1n),pow(s,2)),pow(sub(Q(1n),s),2)),materialize=m<=1024n&&BigInt(base[0].toString(2).length+base[1].toString(2).length)*m<=65536n;
 return {r,m,B,decimatedExcitedRatio:s,oneComponentCrossOdds:base,fullCrossOddsBase:base,fullCrossOddsExponent:m,fullCrossOdds:materialize?pow(base,Number(m)):null,sliceInfluence:alpha,exactSliceVarianceConstant:C,scope:"independent symmetric two-state product chains; not Wilson gauge theory"};
}

export function signGraph(V,edges){
 if(!Number.isSafeInteger(V)||V<2||V>12||!Array.isArray(edges)||edges.length>32||edges.some(e=>!Array.isArray(e)||e.length!==2||e.some(x=>!Number.isSafeInteger(x)||x<0||x>=V)||e[0]===e[1]))throw Error("connected loop-free sign graph budget 2..12 vertices, <=32 links");
 const parent=Array.from({length:V},(_,i)=>i),find=x=>{while(parent[x]!==x){parent[x]=parent[parent[x]];x=parent[x]}return x},tree=[];
 edges.forEach(([x,y],i)=>{const a=find(x),b=find(y);if(a!==b){parent[a]=b;tree.push(i)}});
 if(tree.length!==V-1)throw Error("disconnected graph");
 return {V,edges:edges.map(e=>[...e]),tree,cycleRank:edges.length-V+1};
}

export function signs(G,u){if(!Array.isArray(u)||u.length!==G.edges.length||u.some(v=>v!==1&&v!==-1))throw Error("one sign per link required");return [...u]}

export function signGauge(G,u,g){u=signs(G,u);if(!Array.isArray(g)||g.length!==G.V||g.some(v=>v!==1&&v!==-1))throw Error("one sign per vertex required");return u.map((s,i)=>s*g[G.edges[i][0]]*g[G.edges[i][1]])}

export function treeGaugeSigns(G,u){
 u=signs(G,u);const adj=Array.from({length:G.V},()=>[]);for(const i of G.tree){const [x,y]=G.edges[i];adj[x].push([y,u[i]]);adj[y].push([x,u[i]])}
 const g=Array(G.V).fill(0),queue=[0];g[0]=1;for(let i=0;i<queue.length;i++)for(const [y,s] of adj[queue[i]])if(!g[y]){g[y]=g[queue[i]]*s;queue.push(y)}
 const v=signGauge(G,u,g);if(G.tree.some(i=>v[i]!==1))throw Error("tree gauge failed");return {g,links:v};
}

export function signKernel(G,a,u,v){
 a=positive(a);if(cmp(a,Q(1n))<0)throw Error("sign weight >=1 required");u=signs(G,u);v=signs(G,v);
 const inv=div(Q(1n),a),count=1<<(G.V-1);let sum=Q(0n);
 for(let mask=0;mask<count;mask++){
  const g=Array.from({length:G.V},(_,i)=>i===0?1:((mask>>(i-1))&1)?-1:1);let w=Q(1n);
  G.edges.forEach(([x,y],i)=>{w=mul(w,u[i]*v[i]*g[x]*g[y]===1?a:inv)});sum=add(sum,w);
 }
 return div(sum,Q(BigInt(count)));
}

export function signAudit(G,a,u,v){
 a=positive(a);if(cmp(a,Q(1n))<0)throw Error("sign weight >=1 required");
 const U=treeGaugeSigns(G,u),V=treeGaugeSigns(G,v),raw=signKernel(G,a,u,v),gauged=signKernel(G,a,U.links,V.links),z=div(add(a,div(Q(1n),a)),Q(2n)),treeFactor=pow(z,G.V-1),core=div(raw,treeFactor),hi=pow(a,G.cycleRank),lo=div(Q(1n),hi);
 if(cmp(raw,gauged)!==0||cmp(core,lo)<0||cmp(core,hi)>0)throw Error("finite sign gauge identity failed");
 return {graph:G,raw,treeFactor,core,coreInterval:[lo,hi],gaugeInvariant:true,scope:"exact finite Z2 analogue of the tree integration identity; not SU(2) integration"};
}
