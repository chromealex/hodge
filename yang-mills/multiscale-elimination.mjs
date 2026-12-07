import { Q, add, sub, mul, div, cmp, pow, neg, min, max, abs, serialize } from "./two-plaquettes.mjs";
import {uvCertificate,logBounds,piBounds} from "./uv-bridge.mjs";
import {windowFromLogCount} from "./collective-projection.mjs";
import {cutoffCertificate,boundaryCertificate} from "./induced-interactions.mjs";
import {psd,inverse} from "./physical-spectrum.mjs";
import {lattice,shift,plaquetteEdges} from "./lattice.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function positive(x){const r=rat(x);if(r[0]<=0n)throw Error("positive rational required");return r}

export function strictUnit(x){const r=positive(x);if(cmp(r,Q(1n))>=0)throw Error("strict unit interval required");return r}

export function integer(n,lo=0n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt integer")}

export function precision(K,bits=64){if(!Number.isSafeInteger(K)||K<4||K>64||!Number.isSafeInteger(bits)||bits<16||bits>256)throw Error("K 4..64, bits 16..256 required")}

export function floorQ(x){return x[0]>=0n?x[0]/x[1]:-((-x[0]+x[1]-1n)/x[1])}

export function round(x,bits,up=false){const D=1n<<BigInt(bits),v=mul(x,Q(D));return Q(up?-floorQ(neg(v)):floorQ(v),D)}

export function ceilLog2(n){integer(n,1n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

export function dyadic(k){integer(k);return k<=4096n?Q(1n,1n<<k):null}

export function componentPlan(beta,size,countLog2,target=40n,regionLog2=0n,bound=Q(1n,2n),K=24,bits=64){
 beta=positive(beta);integer(size,1n);integer(countLog2);integer(target,1n);integer(regionLog2);bound=strictUnit(bound);precision(K,bits);
 const effectiveBeta=mul(beta,Q(size)),window=windowFromLogCount(effectiveBeta,countLog2,bound,K,bits),cutoff=cutoffCertificate(effectiveBeta,target,regionLog2,K,bits),boundary=boundaryCertificate(effectiveBeta,countLog2,target,K,bits);
 return {beta,size,countLog2,target,regionLog2,bound,K,bits,effectiveBeta,window,cutoff,boundary,spatialSupportPerComponentUpper:12n*size,temporalColumnsPerComponentUpper:2n*size,incidentComponentsPerSpatialLinkUpper:4,incidentComponentsPerTemporalLinkUpper:6,conditionalOnGeometry:true,volumeUniformInteractionTailCertified:true,volumeUniformLatticeGapCertified:false,continuumCertified:false,scope:"all-beta exact cumulative elimination with plaquette-conflict components of at most size links and at most 2^countLog2 components; retained temporal links"};
}

export function verifyPlan(beta,size,countLog2,target,regionLog2,bound,c){try{return serialize(c)===serialize(componentPlan(beta,size,countLog2,target,regionLog2,bound,c.K,c.bits))}catch{return false}}

export function omittedCertificate(beta,size,countLog2,a=Q(1n),bound=Q(1n,2n),K=24,bits=64){
 beta=positive(beta);integer(size,1n);integer(countLog2);a=positive(a);bound=strictUnit(bound);precision(K,bits);
 const window=windowFromLogCount(mul(beta,Q(size)),countLog2,bound,K,bits),k=window.dampingDyadicExponent,h=window.requiredDampingBits,v=window.conditionalVarianceRetentionLower,p=dyadic(k),coefficient=div(v,add(Q(1n),mul(Q(2n*(h+1n)),v))),dim=p===null?null:mul(coefficient,p),exact=window.halfWindow===null||p===null?null:div(mul(v,p),add(Q(1n),mul(Q(2n*window.halfWindow),mul(v,p))));
 return {beta,size,countLog2,a,bound,K,bits,window,retention:v,dimensionlessLowerCoefficient:coefficient,dimensionlessLowerDyadicExponent:k,dimensionlessOmittedGapLower:dim,sharperDimensionlessLower:exact,physicalOmittedGapLower:dim===null?null:div(dim,a),sharperPhysicalLower:exact===null?null:div(exact,a),omittedSectorBoundCertified:true,fullPhysicalGapCertified:false,continuumCertified:false,scope:"actual orthogonal complement of OS reconstructed positive-time retained path subspace; bounds no spectrum within retained subspace"};
}

export function verifyOmitted(beta,size,countLog2,a,bound,c){try{return serialize(c)===serialize(omittedCertificate(beta,size,countLog2,a,bound,c.K,c.bits))}catch{return false}}

export function uvAudit(beta0,beta,D,size,E=Q(1n),target=40n,a0=Q(1n),bound=Q(1n,2n),K=24,bits=64){
 beta0=positive(beta0);beta=positive(beta);D=rat(D);integer(size,1n);E=positive(E);integer(target,1n);a0=positive(a0);bound=strictUnit(bound);precision(K,bits);
 const u=uvCertificate(beta0,beta,D,K),base={beta0,beta,D,size,E,target,a0,bound,K,bits,conditionalOnUV:true,actualTrajectoryCertified:false,fullPhysicalGapCertified:false,continuumCertified:false};
 if(!u.certified)return {...base,certified:false,reason:u.reason};
 const levels=u.dyadicLevelInterval.map(k=>k<2n?2n:k),mLog2=3n*levels[1]+2n,regionLog2=4n*levels[1]+2n,plan=componentPlan(beta,size,mLog2,target,regionLog2,bound,K,bits),o=omittedCertificate(beta,size,mLog2,Q(1n),bound,K,bits),t=u.logInverseSpacingRatio.map((x,i)=>round(x,bits,i===1)),l0=logBounds(a0,K),s=mul(Q(3n,11n),pow(piBounds(K)[0],2)),log2=o.window.singleLinkFiber.log2,k=o.dimensionlessLowerDyadicExponent,
 logGap=round(sub(add(logBounds(o.dimensionlessLowerCoefficient,K)[0],t[0]),add(mul(Q(k),log2[1]),l0[1])),bits),logE=round(logBounds(E,K)[1],bits,true),slope=round(sub(s,div(mul(Q(2n*size),log2[1]),log2[0])),bits);
 return {...base,certified:true,levels,mLog2,regionLog2,plan,omitted:o,logInverseSpacing:t,logPhysicalOmittedGapLower:logGap,logEnergyUpper:logE,entireBandContained:cmp(logGap,logE)>0,logPhysicalWindowUpper:round(sub(add(l0[1],plan.window.logTemporalIntervalsUpper),t[0]),bits,true),logPhysicalCutoffUpper:round(sub(add(l0[1],plan.cutoff.logCutoffLengthUpper),t[0]),bits,true),asymptoticSlopeLower:slope,omittedGapDivergesAndRangesVanish:slope[0]>0n,scope:"conditional Stage 17 UV, fixed physical spatial box, bounded cumulative component size; nonpositive slope means this sufficient estimate fails, not actual absence of a gap"};
}

export function verifyUV(beta0,beta,D,size,E,target,a0,bound,c){try{return serialize(c)===serialize(uvAudit(beta0,beta,D,size,E,target,a0,bound,c.K,c.bits))}catch{return false}}

export function geometryInput(shape,selected){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<2)||shape.reduce((a,b)=>a*b,1)>4096)throw Error("geometry budget <=4096 vertices");
 const L=lattice(shape);if(!Array.isArray(selected)||selected.some(e=>!Number.isSafeInteger(e)||e<0||e>=L.edges)||new Set(selected).size!==selected.length)throw Error("distinct valid selected links required");return L;
}

export function componentAudit(shape,selected){
 const L=geometryInput(shape,selected),F=new Set(selected),p=new Map(selected.map(e=>[e,e])),find=e=>{let r=e;while(p.get(r)!==r)r=p.get(r);while(p.get(e)!==e){const z=p.get(e);p.set(e,r);e=z}return r},join=(a,b)=>{a=find(a);b=find(b);if(a!==b)p.set(Math.max(a,b),Math.min(a,b))},faces=[];
 for(let x=0;x<L.sites;x++)for(let mu=0;mu<3;mu++)for(let nu=mu+1;nu<3;nu++){const ids=plaquetteEdges(L,x,mu,nu),S=ids.filter(e=>F.has(e));if(S.length){for(const e of S.slice(1))join(S[0],e);faces.push({ids,S})}}
 const C=new Map(),id=new Map();
 for(const e of [...F].sort((a,b)=>a-b)){const r=find(e);if(!C.has(r))C.set(r,{links:[],spatial:new Set(),temporal:new Set(),faces:0});const c=C.get(r);c.links.push(e);id.set(e,r);const x=Math.floor(e/3);c.temporal.add(x);c.temporal.add(shift(L,x,e%3))}
 const incidents=Array.from({length:L.edges},()=>new Set()),timeIncidents=Array.from({length:L.sites},()=>new Set());
 for(const {ids,S} of faces){const r=id.get(S[0]),c=C.get(r);if(S.some(e=>id.get(e)!==r))throw Error("component split face");c.faces++;for(const e of ids)if(!F.has(e)){c.spatial.add(e);incidents[e].add(r)}}
 const components=[...C].map(([r,c])=>{if(c.faces>4*c.links.length||c.spatial.size>12*c.links.length||c.temporal.size>2*c.links.length)throw Error("component support invariant");for(const v of c.temporal)timeIncidents[v].add(r);return {id:r,links:c.links,spatial:[...c.spatial].sort((a,b)=>a-b),temporal:[...c.temporal].sort((a,b)=>a-b),faces:c.faces}});
 const mx=a=>Math.max(0,...a),smax=mx(incidents.map(s=>s.size)),tmax=mx(timeIncidents.map(s=>s.size));
 if(smax>4||tmax>6)throw Error("component incidence invariant");
 return {shape:[...shape],sites:L.sites,selected:F.size,componentCount:components.length,maximumSize:mx(components.map(c=>c.links.length)),maxSpatialIncidence:smax,maxTemporalIncidence:tmax,components,verified:true};
}

export function mergeAudit(shape,old,added){
 const a=componentAudit(shape,old),oldSet=new Set(old);if(!Array.isArray(added)||added.some(e=>oldSet.has(e)))throw Error("new links must be disjoint from old");
 const b=componentAudit(shape,[...old,...added]),lookup=new Map(a.components.flatMap(c=>c.links.map(e=>[e,c.id]))),next=new Set(added),merged=b.components.map(c=>({id:c.id,size:c.links.length,previous:[...new Set(c.links.filter(e=>lookup.has(e)).map(e=>lookup.get(e)))],newLinks:c.links.filter(e=>next.has(e)),unchanged:!c.links.some(e=>next.has(e))}));
 if(merged.some(c=>c.unchanged&&c.previous.length!==1))throw Error("untouched component invariant");
 return {previousCount:a.componentCount,nextCount:b.componentCount,maximumSize:b.maximumSize,unchangedCount:merged.filter(c=>c.unchanged).length,recomputedCount:merged.filter(c=>!c.unchanged).length,merged,verified:true};
}

export function parallelLevel(shape,j){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>typeof n!=="bigint"||n<2n)||!Number.isSafeInteger(j)||j<1||j>1024)throw Error("BigInt extents and level 1..1024 required");
 const p=1n<<BigInt(j);if(shape[1]%p||shape[2]%p)throw Error("transverse extents must be multiples of period");
 const size=(p-1n)**2n,count=shape[0]*(shape[1]/p)*(shape[2]/p),selected=size*count,V=shape.reduce((a,b)=>a*b,1n);
 return {shape:[...shape],j,period:p,componentSize:size,componentCount:count,selected,spatialLinks:3n*V,fraction:Q(selected,3n*V),scope:"direction-0 links at every x with both transverse coordinates not equal to period-1 modulo period"};
}

export function parallelAudit(shape,j){
 const L=geometryInput(shape,[]),g=parallelLevel(shape.map(BigInt),j),p=Number(g.period),F=[];
 for(let x=0;x<L.sites;x++){const y=Math.floor(x/L.strides[1])%shape[1],z=Math.floor(x/L.strides[2])%shape[2];if(y%p!==p-1&&z%p!==p-1)F.push(3*x)}
 const a=componentAudit(shape,F);if(BigInt(a.componentCount)!==g.componentCount||BigInt(a.selected)!==g.selected||a.components.some(c=>BigInt(c.links.length)!==g.componentSize))throw Error("parallel hierarchy invariant");
 return {geometry:g,selected:F,maximumSize:a.maximumSize,componentCount:a.componentCount,verified:true};
}

export function eye(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Q(i===j?1n:0n)))}

export function transpose(A){return A[0].map((_,j)=>A.map(r=>r[j]))}

export function mm(A,B){return A.map(row=>B[0].map((_,j)=>row.reduce((s,v,i)=>add(s,mul(v,B[i][j])),Q(0n))))}

export function mv(A,v){return A.map(r=>r.reduce((s,x,i)=>add(s,mul(x,v[i])),Q(0n)))}

export function minus(A,B){return A.map((r,i)=>r.map((v,j)=>sub(v,B[i][j])))}

export function times(A,s){return A.map(r=>r.map(v=>mul(v,s)))}

export function equalMatrix(A,B){return A.length===B.length&&A.every((r,i)=>r.length===B[i].length&&r.every((v,j)=>cmp(v,B[i][j])===0))}

export function gram(vectors){return mm(vectors,transpose(vectors))}

export function observableAudit(P,labels,qUpper){
 qUpper=rat(qUpper);if(qUpper[0]<0n||cmp(qUpper,Q(1n))>0||!Array.isArray(P)||!P.length||P.length>16||P.some(r=>!Array.isArray(r)||r.length!==P.length)||!Array.isArray(labels)||labels.length!==P.length||labels.some(x=>typeof x!=="string"))throw Error("finite stochastic observation diagnostic budget");
 P=P.map(r=>r.map(rat));const n=P.length,I=eye(n),eq=(a,b)=>cmp(a,b)===0;
 if(P.some((r,i)=>!eq(r.reduce(add,Q(0n)),Q(1n))||r.some((v,j)=>v[0]<0n||!eq(v,P[j][i])))||!psd(P)||!psd(minus(I,P)))throw Error("symmetric positive stochastic matrix required");
 const groups=[...new Set(labels)],basis=[Array(n).fill(Q(1n))];let rounds=0,changed=true;
 while(changed){changed=false;const old=[...basis];for(const v of old){const p=mv(P,v);for(const g of groups){const w=p.map((x,i)=>labels[i]===g?x:Q(0n)),B=[...basis,w];if(psd(gram(B),true)){basis.push(w);changed=true}}}rounds++;if(rounds>n+1)throw Error("span iteration invariant")}
 const Pi=mm(transpose(basis),mm(inverse(gram(basis)),basis)),Qf=minus(I,Pi),commutes=equalMatrix(mm(P,Pi),mm(Pi,P)),projection=equalMatrix(mm(Pi,Pi),Pi)&&equalMatrix(Pi,transpose(Pi)),tail=psd(minus(times(Qf,qUpper),mm(Qf,mm(P,Qf))));
 if(!commutes||!projection)throw Error("positive-time span invariant");
 return {labels,oneSliceDimension:groups.length,positiveTimeDimension:basis.length,omittedDimension:n-basis.length,rounds,projection:Pi,commutes,projectionVerified:projection,omittedRatioUpper:qUpper,omittedBoundVerified:tail,scope:"finite symmetric positive Markov toy model; observation words, not Wilson transfer data"};
}

export function productToy(r,s){
 r=rat(r);s=rat(s);if([r,s].some(x=>x[0]<0n||cmp(x,Q(1n))>=0))throw Error("ratios in [0,1)");
 const states=[0,1,2,3],f=(v,i,j)=>div(add(Q(1n),i===j?v:neg(v)),Q(2n)),P=states.map(i=>states.map(j=>mul(f(r,i>>1,j>>1),f(s,i&1,j&1))));
 return observableAudit(P,["A","A","B","B"],s);
}

export function binaryBond(a,x,y){return div(x===y?a:div(Q(1n),a),add(a,div(Q(1n),a)))}

export function clusterInput(a,size,site){
 a=positive(a);if(cmp(a,Q(1n))<0||!Number.isSafeInteger(size)||size<1||size>4||!Array.isArray(site)||site.length<1||site.length>12||site.some(r=>!Array.isArray(r)||r.length!==(1<<size)))throw Error("binary cluster budget 1..4 columns, 1..12 slices");
 return {a,size,site:site.map(r=>r.map(positive)),states:Array.from({length:1<<size},(_,i)=>i)};
}

export function clusterBond(m,x,y){let v=Q(1n);for(let i=0;i<m.size;i++)v=mul(v,binaryBond(m.a,(x>>i)&1,(y>>i)&1));return v}

export function clusterPartition(m,i=0,j=m.site.length-1){
 if(i>j)return Q(1n);let v=m.site[i].map(x=>div(x,Q(BigInt(m.states.length))));
 for(let t=i+1;t<=j;t++)v=m.states.map(y=>mul(m.site[t][y],m.states.reduce((s,x)=>add(s,mul(v[x],clusterBond(m,x,y))),Q(0n))));return v.reduce(add,Q(0n));
}

export function clusterRatio(m,i,j){return i===j?clusterPartition(m,i,j):div(mul(clusterPartition(m,i,j),clusterPartition(m,i+1,j-1)),mul(clusterPartition(m,i+1,j),clusterPartition(m,i,j-1)))}

export function clusterIntervalAudit(a,size,site){
 const m=clusterInput(a,size,site),n=m.site.length,w=pow(m.a,2*size),theta=div(sub(w,Q(1n)),add(w,Q(1n))),logA=logBounds(m.a,24)[0],terms=[];let product=Q(1n);
 for(let i=0;i<n;i++)for(let j=i;j<n;j++){const r=clusterRatio(m,i,j),l=logBounds(r,24),upper=max(abs(l[0]),abs(l[1])),budget=i===j?null:mul(mul(Q(BigInt(2*size)),logA),pow(theta,j-i-1));if(budget!==null&&cmp(upper,budget)>0)throw Error("cluster interval norm failed");terms.push({i,j,ratio:r,normUpper:upper,analyticBudgetLower:budget});product=mul(product,r)}
 const Z=clusterPartition(m);if(cmp(Z,product)!==0)throw Error("cluster interval telescoping failed");return {size,n,a:m.a,theta,partition:Z,terms,telescopingVerified:true,scope:"exact finite coupled binary-column model; not an SU(2) integral"};
}

export function fubiniAudit(a,site){
 const m=clusterInput(a,2,site),n=m.site.length;if(n>8)throw Error("Fubini diagnostic <=8 slices");
 let sum=Q(0n);
 for(let y=0;y<(1<<n);y++){const bits=Array.from({length:n},(_,i)=>(y>>i)&1),row=bits.map((v,i)=>[m.site[i][2*v],m.site[i][2*v+1]]),hidden=clusterPartition(clusterInput(m.a,1,row));let weight=Q(1n,2n);for(let t=1;t<n;t++)weight=mul(weight,binaryBond(m.a,bits[t-1],bits[t]));sum=add(sum,mul(weight,hidden))}
 const direct=clusterPartition(m);if(cmp(sum,direct)!==0)throw Error("Fubini diagnostic failed");return {direct,sequential:sum,verified:true,n};
}

export function alignedWitness(a,size,epsilon){
 epsilon=strictUnit(epsilon);if(!Number.isSafeInteger(size)||size<2||size>4)throw Error("aligned toy size 2..4");
 const N=1<<size,W=Array.from({length:N},(_,i)=>i===0||i===N-1?Q(1n):epsilon),m=clusterInput(a,size,[W,W]),f=m.states.map(i=>i===0?Q(-1n):i===N-1?Q(1n):Q(0n));let variance=Q(0n),correlation=Q(0n),total=Q(0n);
 for(const x of m.states)for(const y of m.states){const z=mul(mul(W[x],W[y]),clusterBond(m,x,y));total=add(total,z);variance=add(variance,mul(z,pow(f[x],2)));correlation=add(correlation,mul(z,mul(f[x],f[y])))}
 const w=pow(m.a,2*size),theta=div(sub(w,Q(1n)),add(w,Q(1n))),ratio=div(correlation,variance);if(cmp(ratio,theta)>0)throw Error("aligned example bound failed");
 return {a:m.a,size,epsilon,correlationLower:ratio,theta,limitAsEpsilonZero:theta,variance:div(variance,total),scope:"arbitrary positive binary site weights can approach cluster odds bound; not a Wilson lower bound"};
}
