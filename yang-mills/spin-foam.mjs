import { Q, add, sub, mul, div, cmp, pow, expUpper, besselSeries, fact, serialize } from "./two-plaquettes.mjs";
import { face, fk, edges, incidence, surface, boxSurface, surfaceActivity, step } from "./clusters.mjs";

export function partition(n){const p=Array.from({length:n},(_,i)=>i),find=i=>{while(p[i]!==i){p[i]=p[p[i]];i=p[i]}return i},join=(i,j)=>{i=find(i);j=find(j);if(i===j)return false;p[j]=i;return true};return {find,join}}

export function inspect(F){
 if(!Array.isArray(F)||!F.length||F.length>256)throw Error("face count in [1,256] required");
 const faces=F.map(f=>face(f.x,f.a,f.b));if(new Set(faces.map(fk)).size!==faces.length)throw Error("duplicate faces");
 const M=incidence(faces),P=partition(faces.length),tree=[],singles=[];
 for(const [e,v] of M){if(v.length===1)singles.push(e);if(v.length===2&&P.join(v[0].i,v[1].i))tree.push(e)}
 const byRoot=new Map(),componentOf=[];
 for(let i=0;i<faces.length;i++){const root=P.find(i);if(!byRoot.has(root))byRoot.set(root,[]);byRoot.get(root).push(i)}
 const components=[...byRoot.values()].sort((a,b)=>a[0]-b[0]);components.forEach((g,i)=>g.forEach(f=>componentOf[f]=i));
 const branch=[...M].filter(([e,v])=>v.length>=3).map(([edge,v])=>({edge,components:v.map(x=>componentOf[x.i]),degree:v.length}));
 return {faces,faceCount:faces.length,edgeCount:M.size,singletonEdges:singles,componentOf,components,componentSizes:components.map(c=>c.length),treeEdges:tree,branch};
}

export function fusionAllowed(labels){if(!Array.isArray(labels)||!labels.length||labels.some(n=>!Number.isSafeInteger(n)||n<0)||labels.reduce((a,b)=>a+b,0)>Number.MAX_SAFE_INTEGER)throw Error("invalid SU(2) labels");const sum=labels.reduce((a,b)=>a+b,0);return sum%2===0&&2*Math.max(...labels)<=sum}

export function allowedAssignment(G,labels){if(!Array.isArray(labels)||labels.length!==G.components.length||labels.some(n=>!Number.isSafeInteger(n)||n<1))throw Error("positive label per component required");return !G.singletonEdges.length&&G.branch.every(b=>fusionAllowed(b.components.map(i=>labels[i])))}

export function representationBounds(beta,N,K){if(beta[0]<=0n||!Number.isInteger(N)||N<1||N>32||!Number.isInteger(K)||K<0||K>128)throw Error("invalid beta or cutoff");const x=div(beta,Q(2n)),z=besselSeries(x,0,K),out=[];for(let n=1;n<=N;n++){const s=besselSeries(x,n,K),u=div(s[1],z[0]);out.push(cmp(u,Q(1n))>0?Q(1n):u)}return out}

export function groupWeights(beta,m,N,r){const x=div(beta,Q(2n)),finite=r.map((v,i)=>mul(Q(BigInt(i+2)**2n),pow(v,m))),sum=finite.reduce(add,Q(0n)),n=N+1,first=mul(Q(BigInt(n+1)**2n),pow(div(pow(x,n),Q(fact(n+1))),m)),rho=mul(pow(Q(BigInt(n+2),BigInt(n+1)),2),pow(div(x,Q(BigInt(n+2))),m));if(cmp(rho,Q(1n))>=0)throw Error("increase representation cutoff");const tail=div(first,sub(Q(1n),rho));return {size:m,finite,sum,tail,total:add(sum,tail)}}

export function boundActivity(beta,F,N=6,K=24,budget=100000){
 if(beta[0]<=0n||!Number.isInteger(budget)||budget<1||budget>1000000||!Number.isInteger(N)||N<1||N>32||!Number.isInteger(K)||K<0||K>128)throw Error("invalid budget or cutoff");
 const G=inspect(F),base={beta,N,K,budget,geometry:G,continuumCertified:false,physicalGapCertified:false};
 if(G.singletonEdges.length)return {...base,exactZero:true,activityAbsUpper:Q(0n),reason:"singleton link cancellation"};
 const r=representationBounds(beta,N,K),weights=G.componentSizes.map(m=>groupWeights(beta,m,N,r)),productFinite=weights.reduce((s,w)=>mul(s,w.sum),Q(1n)),productAll=weights.reduce((s,w)=>mul(s,w.total),Q(1n)),tail=sub(productAll,productFinite),count=BigInt(N)**BigInt(weights.length);
 let retained=productFinite,admissibleAssignments=null,visited=0;
 if(count<=BigInt(budget)){retained=Q(0n);admissibleAssignments=0;const ns=Array(weights.length).fill(1);function visit(i,w){if(i===weights.length){visited++;if(allowedAssignment(G,ns)){admissibleAssignments++;retained=add(retained,w)}return}for(let n=1;n<=N;n++){ns[i]=n;visit(i+1,mul(w,weights[i].finite[n-1]))}}visit(0,Q(1n))}
 const raw=groupWeights(beta,1,N,r),independentFaceUpper=pow(raw.total,G.faceCount),refined=add(retained,tail),upper=cmp(refined,independentFaceUpper)<=0?refined:independentFaceUpper;
 return {...base,exactZero:false,enumerated:count<=BigInt(budget),visited,admissibleAssignments,weights,retainedUpper:retained,tailUpper:tail,componentProductUpper:productAll,independentFaceUpper,activityAbsUpper:upper,reason:"degree-two Schur contractions with optional branch fusion filtering"};
}

export function forest(edgesIn){
 const ids=new Map(),P=partition(2*edgesIn.length);let next=0;
 const index=x=>{if(!ids.has(x))ids.set(x,next++);return ids.get(x)};
 for(const e of edgesIn){const [s,d]=e.split(":"),x=s.split(",").map(Number),a=index(s),b=index(step(x,Number(d)).join(","));if(!P.join(a,b))return false}
 return true;
}

export function factorPlan(F,groups){
 const G=inspect(F);
 if(!Array.isArray(groups)||!groups.length||groups.some(g=>!Array.isArray(g)||!g.length))throw Error("nonempty partition required");
 const flat=groups.flat();if(flat.length!==G.faceCount||new Set(flat).size!==flat.length||flat.some(i=>!Number.isSafeInteger(i)||i<0||i>=G.faceCount))throw Error("groups must partition all faces");
 const remaining=groups.map((g,i)=>({i,faces:g,edges:new Set(g.flatMap(j=>edges(G.faces[j])))})),steps=[];
 while(remaining.length>1){let found=-1,intersection=null;for(let i=0;i<remaining.length;i++){const outside=new Set(remaining.flatMap((x,j)=>i===j?[]:[...x.edges])),shared=[...remaining[i].edges].filter(e=>outside.has(e)).sort();if(forest(shared)){found=i;intersection=shared;break}}if(found<0)return {certified:false,steps,remaining:remaining.map(x=>x.i),reason:"no forest separator in supplied partition"};steps.push({group:remaining[found].i,sharedEdges:intersection});remaining.splice(found,1)}
 steps.push({group:remaining[0].i,sharedEdges:[]});
 return {certified:true,steps,remaining:[],reason:"successive forest separators"};
}

export function factorizedActivity(beta,F,groups,N=8,K=32){
 const plan=factorPlan(F,groups),base={beta,N,K,plan,physicalGapCertified:false,continuumCertified:false};if(!plan.certified)return {...base,certified:false};
 const factors=[];let lo=Q(1n),hi=Q(1n);
 for(const g of groups){const part=g.map(i=>F[i]),info=surface(part);if(!info.valid)return {...base,certified:false,reason:"factor is not a checked orientable closed surface"};const c=surfaceActivity(beta,part,N,K);lo=mul(lo,c.activityLower);hi=mul(hi,c.activityUpper);factors.push(c)}
 return {...base,certified:true,factors,activityLower:lo,activityUpper:hi};
}

export function twoCubes(){const A=boxSurface([0,0,0,0],[0,1,2],[1,1,1]),B=boxSurface([0,-1,-1,0],[0,1,2],[1,1,1]);return {faces:[...A,...B],groups:[A.map((f,i)=>i),B.map((f,i)=>A.length+i)]}}

export function verifyBound(beta,F,c){try{return serialize(c)===serialize(boundActivity(beta,F,c.N,c.K,c.budget))}catch{return false}}
