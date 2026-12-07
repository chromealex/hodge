import { Q, add, sub, mul, div, cmp, pow, min, expUpper, serialize } from "./two-plaquettes.mjs";
import { lattice, shift, edge, plaquetteEdges } from "./lattice.mjs";

export function preset(B0){
 const options={2:{a:Q(1n,2n),ap:Q(1n,8n),F:Q(9n,1000n),s:Q(1n,25n)},4:{a:Q(2n,5n),ap:Q(1n,8n),F:Q(13n,1000n),s:Q(1n,5n)},8:{a:Q(2n,5n),ap:Q(1n,8n),F:Q(2n,125n),s:Q(2n,5n)},16:{a:Q(2n,5n),ap:Q(1n,8n),F:Q(17n,1000n),s:Q(1n,2n)}};
 if(!Number.isSafeInteger(B0)||!Object.hasOwn(options,B0))throw Error("minimum blocking factor must be 2,4,8,16");return options[B0];
}

export function certificate(p,q,B0=2,wp=2n,wq=1n,K=24){
 if(typeof p!=="bigint"||typeof q!=="bigint"||p<=0n||q<=0n||typeof wp!=="bigint"||typeof wq!=="bigint"||wq<=0n||wp<=wq||!Number.isSafeInteger(K)||K<1||K>128)throw Error("positive rational radius, w>1, Taylor order 1..128 required");
 const params=preset(B0),{a,ap,F,s}=params,R=Q(p,q),w=Q(wp,wq),one=Q(1n),base={radius:R,B0,w,K,params,minimumCoarseExtent:5,physicalGapCertified:false,continuumCertified:false};
 if(cmp(R,Q(BigInt(K+2)))>=0)return {...base,certified:false,reason:"Taylor criterion unavailable"};
 const E=expUpper(R,K),z=sub(add(Q(2n),R),E);if(cmp(z,Q(0n))<=0)return {...base,certified:false,reason:"normalizer lower bound nonpositive"};
 const u=div(sub(sub(mul(Q(2n),E),Q(2n)),R),z),c=mul(div(s,sub(one,ap)),pow(add(one,F),6)),P=mul(div(Q(2n),s),pow(c,B0)),tf=div(mul(u,w),mul(s,sub(one,a))),faceTree=mul(tf,mul(pow(add(one,F),20),pow(add(one,P),2))),faceKP=add(mul(Q(21n),F),mul(Q(2n),P)),pathKPPerLink=add(mul(Q(6n),F),div(P,Q(BigInt(B0))));
 const ok=cmp(c,one)<0&&cmp(faceTree,F)<0&&cmp(faceKP,a)<0&&cmp(pathKPPerLink,ap)<0;
 return {...base,u,markDecay:c,markRootAtMinimum:P,faceTreeUpper:faceTree,faceRootUpper:F,faceKPUpper:faceKP,pathKPPerLinkUpper:pathKPPerLink,certified:ok,uniformForAllIntegerBAtLeast:B0,reason:ok?"strict marked-polymer KP criterion, uniform in blocking length":"tree supersolution or KP budget failed"};
}

export function verify(p,q,c){try{return serialize(c)===serialize(certificate(p,q,c.B0,c.w[0],c.w[1],c.K))}catch{return false}}

export function scaleBound(c,levels,M=0n){
 if(!c.certified||!Number.isSafeInteger(levels)||levels<1||levels>1024||typeof M!=="bigint"||M<0n)throw Error("certified disk, levels 1..1024, nonnegative cutoff required");
 const B=1n<<BigInt(levels);if(B<BigInt(c.B0))throw Error("scale below certified minimum");
 const m=4n*(B-1n),threshold=M>m?M:m,prefactor=mul(Q(2n*B),c.params.ap);
 const rational=threshold<=4096n?div(prefactor,pow(c.w,Number(threshold))):null;
 const full=m<=4096n?div(prefactor,pow(c.w,Number(m))):null;
 const tv=full===null?null:min(Q(1n),div(full,Q(4n))),tailTV=rational===null?null:min(Q(1n),div(rational,Q(4n)));
 return {levels,B,minimumNonconstantFaces:m,discardedSizeCutoff:M,exponent:threshold,weight:c.w,prefactor,oscillationRationalUpper:rational,fullOscillationRationalUpper:full,singleLinkConditionalTVUpper:tv,tailConditionalTVUpper:tailTV,conditionalTVSymbolicFactor:div(prefactor,Q(4n)),haarTVExponent:m,tailTVExponent:threshold,scope:"exact blocked marginal; Haar TV uses full interaction; tail TV compares full and truncated conditionals at the same boundary",physicalGapCertified:false,continuumCertified:false};
}

export function summedScaleBound(c,levels){
 const b=scaleBound(c,levels);if(b.B>1024n)return {certified:false,reason:"rational power exceeds materialization budget",first:b};
 const ratio=div(Q(2n),pow(c.w,Number(4n*b.B)));
 if(cmp(ratio,Q(1n))>=0)return {certified:false,reason:"start at a larger level",ratioUpper:ratio,first:b};
 return {certified:true,first:b,ratioUpper:ratio,sumUpper:div(b.oscillationRationalUpper,sub(Q(1n),ratio)),scope:"sum of exact-marginal local bounds; not propagated approximation errors"};
}

export function pathAddresses(shape,b,X,mu){
 if(!Array.isArray(shape)||shape.length!==4||shape.some(n=>!Number.isSafeInteger(n)||n<5)||!Number.isSafeInteger(b)||b<1||b>256||shape.some(n=>!Number.isSafeInteger(n*b))||!Array.isArray(X)||X.length!==4||X.some((x,i)=>!Number.isSafeInteger(x)||x<0||x>=shape[i])||!Number.isSafeInteger(mu)||mu<0||mu>3)throw Error("invalid path geometry");
 const fine=shape.map(n=>n*b);
 return Array.from({length:b},(_,k)=>{const x=X.map(a=>a*b);x[mu]=(x[mu]+k)%fine[mu];return x.join(",")+":"+mu});
}

export function composedAddresses(shape,b1,b2,X,mu){
 if(!Number.isSafeInteger(b1)||!Number.isSafeInteger(b2)||b1<1||b2<1||b1*b2>256)throw Error("composition scale exceeds diagnostic budget");
 const middle=shape.map(n=>n*b2),outer=pathAddresses(shape,b2,X,mu);
 return outer.flatMap(key=>pathAddresses(middle,b1,key.split(":")[0].split(",").map(Number),mu));
}

export function markedSupportAudit(G,F,marks){
 if(!Array.isArray(F)||!Array.isArray(marks)||new Set(marks).size!==marks.length||marks.some(i=>!Number.isSafeInteger(i)||i<0||i>=G.paths.length))throw Error("distinct valid path marks required");
 const seen=new Set(),covered=new Set(),marked=new Set(marks);
 for(const f of F){
 if(!Array.isArray(f)||f.length!==3)throw Error("face tuple required");const [x,mu,nu]=f;if(![x,mu,nu].every(Number.isSafeInteger)||x<0||x>=G.fine.sites||mu<0||mu>=nu||nu>3||seen.has(f.join(",")))throw Error("invalid or duplicate face");
 seen.add(f.join(","));for(const e of plaquetteEdges(G.fine,x,mu,nu))if(marked.has(G.groupOf[e]))covered.add(e);
 }
 const complete=marks.every(i=>G.paths[i].every(e=>covered.has(e))),deg=new Map();
 for(const i of marks){const X=Math.floor(i/4),Y=shift(G.coarse,X,i%4);for(const v of [X,Y])deg.set(v,(deg.get(v)||0)+1)}
 const noLeaves=[...deg.values()].every(n=>n>=2),minByCoverage=(G.b-1)*marks.length,possible=!marks.length||(complete&&noLeaves&&marks.length>=4&&F.length>=minByCoverage);
 if(complete&&F.length<minByCoverage)throw Error("complete path coverage contradicts geometric bound");
 return {faces:F.length,marks:marks.length,coveredMarkedEdges:covered.size,completePathCoverage:complete,noLeaves,minimumFacesByCoverage:minByCoverage,necessaryNonzeroCondition:possible,exactZeroByPathOrLeaf:!possible};
}

export function geometryMarkAudit(G){
 const interior=new Set(G.paths.flatMap(p=>p.slice(1,-1))),max=Array.from({length:G.paths.length},()=>0),seen=Array(G.paths.length).fill(0);
 let faceCount=0,maxMarks=0,interiorShares=0,repeatedPathFaces=0;
 for(let x=0;x<G.fine.sites;x++)for(let mu=0;mu<4;mu++)for(let nu=mu+1;nu<4;nu++){
 const e=plaquetteEdges(G.fine,x,mu,nu),ids=e.map(i=>G.groupOf[i]).filter(i=>i>=0);faceCount++;maxMarks=Math.max(maxMarks,ids.length);
 if(ids.length>1&&e.some(i=>interior.has(i)))interiorShares++;
 if(new Set(ids).size!==ids.length)repeatedPathFaces++;
 for(const i of new Set(ids))seen[i]++;
 }
 return {faceCount,maxMarks,interiorShares,repeatedPathFaces,eachPathTouchesAtMost6B:seen.every(n=>n<=6*G.b)};
}
