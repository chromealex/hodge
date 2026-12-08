import {Q,add,sub,mul,div,cmp,pow,neg,min,max,sqrtUpper,serialize} from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive required");return x}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("invalid count");return x}

export function precision(K){if(!Number.isSafeInteger(K)||K<4||K>64)throw Error("log precision 4..64");return K}

export function actionBudget(beta,K=24){
 beta=pos(beta);precision(K);const A=add(mul(Q(4n),logBounds(Q(2n),K)[1]),mul(Q(3n,2n),logBounds(add(Q(1n),mul(Q(6n),beta)),K)[1])),err=min(Q(1n),div(A,mul(Q(6n),beta)));
 return {beta,K,normalizerLogLossUpper:A,relativeActionLower:sub(Q(1n),err),relativeActionErrorUpper:err,goodFieldRelativeErrorUpper:min(Q(1n),div(Q(1n),mul(Q(2n),beta))),actualExactIndependentColorAction:true,uniformInNumberOfDeletedLinks:true,fullYangMillsGapCertified:false,scope:"untwisted 4D Wilson, exact independent-link decimation; comparison of action values, not normalized measures or spectral gaps"};
}

export function localBudget(beta,R,K=24){
 beta=pos(beta);R=nn(R);if(cmp(R,Q(6n))>0)throw Error("staple length <=6");const b=actionBudget(beta,K),D=sub(Q(6n),R),classical=mul(beta,D),loss=min(classical,mul(div(b.normalizerLogLossUpper,Q(6n)),D)),good=cmp(R,Q(3n))>=0;
 const err=good?min(loss,div(D,Q(2n))):loss,H=mul(beta,R),gaussian=H[0]?max(Q(0n),sub(Q(1n),div(Q(3n),mul(Q(4n),H)))):null;
 return {...b,R,D,H,classical,goodField:good,entropyCorrectionUpper:err,inducedPotentialLower:sub(classical,err),inducedPotentialUpper:classical,normalizedRadialGaussianFactorLower:gaussian,normalizedRadialGaussianFactorUpper:H[0]?Q(1n):null};
}

export function defectBudget(beta,shape,K=24){
 beta=pos(beta);precision(K);if(cmp(beta,Q(8n))<0||!Array.isArray(shape)||shape.length!==4||shape.some(x=>typeof x!=="bigint"||x<4n||x%4n))throw Error("Stage53 beta>=8 and four extents divisible by four required");
 const V=shape.reduce((a,b)=>a*b,1n),l2=logBounds(Q(2n),K)[1],lb=logBounds(div(beta,Q(8n)),K)[1],B=add(Q(1n),add(mul(add(Q(6n),Q(2n,V)),l2),mul(Q(1n,4n),mul(lb,sum(shape.map(x=>Q(1n,x))))))),R=max(Q(0n),sub(mul(Q(7n,64n),beta),mul(Q(24n),B))),b=div(R,l2),k=b[0]/b[1],cap=k>4096n?4096n:k,p=min(Q(1n),Q(6n,1n<<cap)),mean=min(Q(6n),div(mul(Q(6n),add(mul(Q(768n),B),Q(32n))),mul(Q(7n),beta))),A=actionBudget(beta,K).normalizerLogLossUpper,correction=min(A,add(div(mean,Q(2n)),mul(A,p)));
 return {beta,shape,V,K,entropyUpper:B,badIncidentFaceRateLower:R,decayBits:k,badStapleOrthantBase:p,meanClassicalDeficitUpper:mean,meanEntropyCorrectionPerDeletedLinkUpper:correction,clusterGrowth:360,subcriticalBadStaples:cmp(mul(Q(360n),p),Q(1n))<0,actualUntwistedRetainedMarginalBound:true,fullYangMillsGapCertified:false,scope:"original exact retained marginal only; Stage53 orthant; no independence or comparison to an approximate decimated Gibbs law"};
}

export function clusterBudget(beta,shape,n,K=24){
 count(n);const c=defectBudget(beta,shape,K),p=c.badStapleOrthantBase,w=mul(Q(360n),p),upper=cmp(w,Q(1n))<0&&n<=4096n?min(Q(1n),mul(p,pow(w,Number(n-1n)))):Q(1n);
 return {...c,n,rootClusterProbabilityUpper:upper,rootClusterSymbolic:c.subcriticalBadStaples?`p*(360p)^(${n-1n})`:null,scope:"connected bad eliminated-link clusters joined by shared retained links, exact retained marginal; fixed-root event"};
}

export function verifyBudget(beta,c){try{return serialize(c)===serialize(actionBudget(beta,c.K))}catch{return false}}

export function dot(a,b){return sum(a.map((x,i)=>mul(x,b[i])))}

export function staples(vs,bits=64){
 if(!Array.isArray(vs)||vs.length!==6||vs.some(v=>!Array.isArray(v)||v.length!==4))throw Error("six unit quaternions required");vs=vs.map(v=>v.map(rat));if(vs.some(v=>cmp(dot(v,v),Q(1n))))throw Error("unit staple");
 const A=Array.from({length:4},(_,j)=>sum(vs.map(v=>v[j]))),r2=dot(A,A);let pair=Q(0n);for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){const v=vs[i].map((x,k)=>sub(x,vs[j][k]));pair=add(pair,dot(v,v))}
 if(cmp(pair,sub(Q(36n),r2)))throw Error("pair identity");const hi=sqrtUpper(r2,bits),lo=hi[0]?div(r2,hi):Q(0n);
 return {r2,pairSquaredDistance:pair,RLower:lo,RUpper:hi,DLower:max(Q(0n),sub(Q(6n),hi)),DUpper:sub(Q(6n),lo),verified:true,scope:"exact rational staple geometry; not a Wilson integration"};
}

export function geometryAudit(shape){
 if(!Array.isArray(shape)||shape.length!==4||shape.some(n=>!Number.isSafeInteger(n)||n<2)||shape.reduce((a,b)=>a*b,1)>512)throw Error("geometry budget");
 const V=shape.reduce((a,b)=>a*b,1),N=4*V,S=shape.map((_,i)=>shape.slice(0,i).reduce((a,b)=>a*b,1)),shift=(x,i)=>Math.floor(x/S[i])%shape[i]===shape[i]-1?x-(shape[i]-1)*S[i]:x+S[i],inc=Array.from({length:N},()=>[]),adj=Array.from({length:N},()=>new Set()),faces=[];
 for(let x=0;x<V;x++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const es=[4*x+i,4*shift(x,i)+j,4*shift(x,j)+i,4*x+j];for(const e of es){inc[e].push(faces.length);for(const f of es)if(e!==f)adj[e].add(f)}faces.push(es)}
 const colors=Array(N).fill(-1);for(let e=0;e<N;e++){const used=new Set([...adj[e]].map(f=>colors[f]));let c=0;while(used.has(c))c++;colors[e]=c}
 const F=colors.map((c,e)=>c===0?e:-1).filter(e=>e>=0),star=new Map(),byRet=Array.from({length:N},()=>[]);
 for(const e of F){const ret=new Set(inc[e].flatMap(f=>faces[f]).filter(f=>f!==e));star.set(e,ret);for(const f of ret)byRet[f].push(e)}
 let degree=0;for(const e of F){const near=new Set([...star.get(e)].flatMap(f=>byRet[f]));near.delete(e);degree=Math.max(degree,near.size)}
 if(faces.some(es=>new Set(es.map(e=>colors[e])).size!==4)||inc.some(a=>a.length!==6)||[...star.values()].some(s=>s.size>18)||byRet.some(s=>s.length>6)||degree>90)throw Error("color geometry");
 return {shape,V,N,colors:Math.max(...colors)+1,deleted:F.length,distinctStarSupports:true,maxInducedNeighborDegree:degree,verified:true};
}
