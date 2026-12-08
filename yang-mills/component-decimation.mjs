import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

export function pos(x){x=rat(x);if(x[0]<=0n)throw Error("positive required");return x}

export function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("invalid count");return x}

export function ceilQ(x){return (x[0]+x[1]-1n)/x[1]}

export function ceilLog2(n){count(n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function entropy(beta,m,K=24){
 beta=pos(beta);count(m,0n);if(!Number.isSafeInteger(K)||K<4||K>64)throw Error("log precision 4..64");
 const scale=max(Q(1n),mul(Q(24n),beta)),A=add(mul(Q(4n),logBounds(Q(2n),K)[1]),mul(Q(3n,2n),logBounds(scale,K)[1])),B=mul(Q(m),A);
 return {beta,m,K,geodesicRadiusSquared:div(Q(1n),scale),entropyUpper:B,entropyPerLinkUpper:A,actionMinimumNormalizationErrorUpper:B,actualAllFieldWilsonBound:true,uniformPerLink:true,fullYangMillsGapCertified:false,scope:"original Wilson component partition; free energy minus beta times classical minimum lies in [0,B]; no relative normalized global density bound"};
}

export function localPrecision(beta,m,j){
 beta=pos(beta);count(m,0n);count(j);const faces=6n*m;
 if(!m)return {beta,m,j,faces,firstOmittedDegree:1n,relativeFactorErrorExponent:j,scope:"no affected factors"};
 const n=[1n,ceilQ(mul(Q(16n),beta)),ceilLog2(faces)+j].reduce((a,b)=>a>b?a:b);
 return {beta,m,j,faces,firstOmittedDegree:n,perFaceDegree:n-1n,relativeFactorErrorExponent:j,actualPositivePolynomialBound:true,scope:"integrate original component with nonnegative Taylor weights; no general polynomial expander implemented"};
}

export function conditionalBudget(beta,componentSizes,untouchedFaces,j){
 beta=pos(beta);count(untouchedFaces,0n);count(j);if(!Array.isArray(componentSizes)||componentSizes.length>4096)throw Error("component budget");
 componentSizes=componentSizes.map(x=>count(x));
 const total=componentSizes.reduce((a,b)=>a+b,0n),f=6n*total+untouchedFaces;
 const n=f===0n?1n:[1n,ceilQ(mul(Q(16n),beta)),ceilLog2(f)+j+1n].reduce((a,b)=>a>b?a:b),eps=j<=4096n?Q(1n,1n<<j):null;
 return {beta,componentSizes,untouchedFaces,j,affectedDeletedLinks:total,affectedOriginalFacesUpper:f,firstOmittedDegree:n,conditionalDensityLower:eps===null?null:sub(Q(1n),eps),conditionalDensityUpper:eps===null?null:add(Q(1n),eps),relativeConditionalErrorExponent:j,actualConditionalComparison:true,requiresExactPolynomialIntegration:true,fullYangMillsGapCertified:false,scope:"same fixed retained exterior; only component factors touching updated retained variables and changed original untouched plaquettes enter; not an unconditional marginal comparison"};
}

export function components(faces,deleted){
 const D=new Set(deleted);if(D.size!==deleted.length||deleted.some(x=>!Number.isSafeInteger(x)||x<0))throw Error("invalid deleted set");
 const adj=new Map(deleted.map(x=>[x,new Set()]));for(const f of faces){const hit=f.filter(x=>D.has(x));for(const x of hit)for(const y of hit)if(x!==y)adj.get(x).add(y)}
 const seen=new Set(),out=[];for(const x of deleted){if(seen.has(x))continue;const links=[x];seen.add(x);for(let i=0;i<links.length;i++)for(const y of adj.get(links[i]))if(!seen.has(y)){seen.add(y);links.push(y)}
 const ls=new Set(links),ids=[],boundary=new Set();for(let i=0;i<faces.length;i++)if(faces[i].some(e=>ls.has(e))){ids.push(i);for(const e of faces[i])if(!D.has(e))boundary.add(e)}
 out.push({links:links.sort((a,b)=>a-b),faceIds:ids,boundary:[...boundary].sort((a,b)=>a-b)})}return out;
}

export function regroup(faces,first,second){
 if(first.some(x=>second.includes(x)))throw Error("overlapping stages");const A=components(faces,first),B=components(faces,[...first,...second]),oldOwner=new Map();A.forEach((c,i)=>c.links.forEach(e=>oldOwner.set(e,i)));
 const newComponents=B.map(c=>{const ancestors=[...new Set(c.links.filter(e=>oldOwner.has(e)).map(e=>oldOwner.get(e)))].sort((a,b)=>a-b),newLinks=c.links.filter(e=>!oldOwner.has(e)),oldFaces=new Set(ancestors.flatMap(i=>A[i].faceIds)),addedFaces=c.faceIds.filter(i=>!oldFaces.has(i));if(ancestors.some(i=>A[i].links.some(e=>!c.links.includes(e)))||new Set([...oldFaces,...addedFaces]).size!==c.faceIds.length)throw Error("regroup invariant");return {...c,ancestors,newLinks,addedFaces}});
 return {old:A,newComponents,verified:true};
}

export function geometry(shape){
 if(!Array.isArray(shape)||shape.length!==4||shape.some(n=>!Number.isSafeInteger(n)||n<2)||shape.reduce((a,b)=>a*b,1)>512)throw Error("geometry budget");
 const V=shape.reduce((a,b)=>a*b,1),N=4*V,S=shape.map((_,i)=>shape.slice(0,i).reduce((a,b)=>a*b,1)),shift=(x,i)=>Math.floor(x/S[i])%shape[i]===shape[i]-1?x-(shape[i]-1)*S[i]:x+S[i],adj=Array.from({length:N},()=>new Set()),faces=[];
 for(let x=0;x<V;x++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const f=[4*x+i,4*shift(x,i)+j,4*shift(x,j)+i,4*x+j];faces.push(f);for(const a of f)for(const b of f)if(a!==b)adj[a].add(b)}
 const color=Array(N).fill(-1);for(let i=0;i<N;i++){const used=new Set([...adj[i]].map(j=>color[j]));let c=0;while(used.has(c))c++;color[i]=c}
 const F=Array.from({length:Math.max(...color)+1},(_,i)=>color.flatMap((c,e)=>c===i?[e]:[])),r=regroup(faces,F[0],F[1]);
 if(r.old.some(c=>c.links.length!==1)||r.newComponents.some(c=>c.faceIds.length>6*c.links.length||c.boundary.length>18*c.links.length))throw Error("geometry");
 const largest=r.newComponents.reduce((a,c)=>Math.max(a,c.links.length),0),third=regroup(faces,[...F[0],...F[1]],F[2]),largest3=third.newComponents.reduce((a,c)=>Math.max(a,c.links.length),0);
 return {shape,V,N,colors:F.length,firstCount:F[0].length,secondCount:F[1].length,twoColorComponentSizes:r.newComponents.map(c=>c.links.length),largestAfterTwo:largest,largestAfterThree:largest3,verified:true,scope:"actual periodic plaquette conflict geometry for greedy color order; no general component size bound asserted"};
}

export function binaryAudit(){
 // Four signs, factors assigned to adjacent pairs and one triple.
 const faces=[[0,1],[1,2],[2,3],[0,2,3]],weights=[Q(2n),Q(3n),Q(5n,2n),Q(7n,3n)];
 const factor=(i,x)=>faces[i].reduce((a,e)=>a^((x>>e)&1),0)?Q(1n):weights[i];
 const w=x=>faces.reduce((a,_,i)=>mul(a,factor(i,x)),Q(1n));
 const first=[0],second=[2],r=regroup(faces,first,second),rows=[];
 for(const a of [0,1])for(const b of [0,1]){const fixed=(a<<1)|(b<<3);const direct=div(sum([0,1,4,5].map(x=>w(fixed|x))),Q(4n));
 const old=z=>div(add(w(z),w(z|1)),Q(2n)),nested=div(add(old(fixed),old(fixed|4)),Q(2n));if(cmp(direct,nested))throw Error("Fubini");
 // Approximate whole positive component factor by a field-dependent ratio in [7/8,1].
 const approximate=mul(direct,a===b?Q(7n,8n):Q(1n));rows.push({a,b,direct,nested,approximate});}
 for(const a of [0,1]){const g=rows.filter(x=>x.a===a),Z=sum(g.map(x=>x.direct)),Zh=sum(g.map(x=>x.approximate));for(const x of g){const ratio=div(div(x.approximate,Zh),div(x.direct,Z));if(cmp(ratio,Q(7n,8n))<0||cmp(ratio,Q(8n,7n))>0)throw Error("conditional ratio");}}
 return {regroup:r,rows,verified:true,scope:"exact rational four-bit factor model; not a Wilson integration"};
}

export function verifyEntropy(beta,m,c){try{return serialize(c)===serialize(entropy(beta,m,c.K))}catch{return false}}
