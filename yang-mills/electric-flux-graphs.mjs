import {Q,add,sub,mul,div,cmp,pow,neg,min,max,abs,expUpper,serialize} from "./two-plaquettes.mjs";
export function positive(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n||x[0]<=0n)throw Error("positive rational required");return Q(...x)}

export function unit(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n||x[0]<0n||cmp(x,Q(1n))>0)throw Error("unit rational required");return Q(...x)}

export function parity(x){let z=0;while(x){z^=x&1;x>>=1}return z}

export function shapeCheck(s){if(!Array.isArray(s)||s.length!==3||s.some(n=>typeof n!=="bigint"||n<2n))throw Error("three BigInt extents >=2 required");return [...s]}

export function maskCheck(mask){if(!Number.isSafeInteger(mask)||mask<1||mask>7)throw Error("nonzero mask 1..7");return mask}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function probabilityUpper(beta){beta=positive(beta);return cmp(beta,Q(1n))<=0?min(mul(Q(2n),beta),sub(Q(1n),div(Q(1n),expUpper(mul(Q(2n),beta),24)))):Q(1n)}

export function pathBound(p,length,area){
 p=unit(p);if(typeof length!=="bigint"||length<2n||typeof area!=="bigint"||area<1n)throw Error("geometry");
 const r=mul(Q(5n),p),base={p,length,area,branching:r};
 if(cmp(r,Q(1n))>=0)return {...base,upper:Q(1n),subcritical:false,materialized:false};
 // Bound r^(L-1) by an exact power for small L, or by exp[-(L-1)(1-r)].
 const exponent=mul(Q(length-1n),sub(Q(1n),r)),k=exponent[0]/exponent[1],cap=k>4096n?4096n:k;
 const factor=length<=512n?pow(r,Number(length-1n)):Q(1n,1n<<cap);
 return {...base,upper:min(Q(1n),div(mul(mul(Q(area),p),factor),sub(Q(1n),r))),subcritical:true,materialized:length<=512n,decayExponentLower:exponent};
}

export function collective(beta,a,shape,mask){
 beta=positive(beta);a=positive(a);shape=shapeCheck(shape);maskCheck(mask);
 const V=shape.reduce((x,y)=>x*y,1n),p=probabilityUpper(beta),rows=shape.flatMap((n,i)=>mask&(1<<i)?[{axis:i,...pathBound(p,n,V/n)}]:[]),r=rows.map(c=>c.upper).reduce(min,Q(1n));
 return {beta,a,shape,mask,p,rows,transferRatioUpper:r,dimensionlessGapLower:sub(Q(1n),r),physicalGapLower:div(sub(Q(1n),r),a),nontrivial:cmp(r,Q(1n))<0,actualInteractingBound:true,weakCouplingGapCertified:false,continuumCertified:false,scope:"path-count upper on homology event in dominating Bernoulli graph; Stage 59 bound remains available separately"};
}

export function verifyCollective(b,a,s,m,c){try{return serialize(c)===serialize(collective(b,a,s,m))}catch{return false}}

export function rowCoverage(q0,badMass,r){
 q0=unit(q0);badMass=unit(badMass);r=unit(r);
 return {goodRowUpper:q0,badMassUpper:badMass,ratioUpper:add(q0,mul(sub(Q(1n),q0),badMass)),requiredBadMassLower:cmp(q0,Q(1n))===0?Q(0n):max(Q(0n),div(sub(r,q0),sub(Q(1n),q0))),conditionalOnActualRowsAndBandMass:true};
}

export function graphHomology(n,edges,open){
 if(!Number.isSafeInteger(n)||n<1||n>4096||!Array.isArray(edges)||edges.some(e=>!Array.isArray(e)||e.length!==3||e.some(x=>!Number.isSafeInteger(x))||e[0]<0||e[0]>=n||e[1]<0||e[1]>=n||e[0]===e[1]||e[2]<0||e[2]>7)||!Array.isArray(open)||open.length!==edges.length||open.some(x=>typeof x!=="boolean"))throw Error("invalid graph");
 const adj=Array.from({length:n},()=>[]);edges.forEach(([x,y,w],i)=>{if(open[i]){adj[x].push([y,w]);adj[y].push([x,w])}});
 const labels=Array(n).fill(-1),span=new Set([0]);let components=0;
 for(let x=0;x<n;x++)if(labels[x]<0){components++;labels[x]=0;const queue=[x];for(let i=0;i<queue.length;i++){const u=queue[i];for(const [v,w] of adj[u]){const z=labels[u]^w;if(labels[v]<0){labels[v]=z;queue.push(v)}else {const h=z^labels[v];for(const k of [...span])span.add(k^h)}}}}
 return {components,span:[...span].sort((a,b)=>a-b),rank:Math.log2(span.size)};
}

export function signedAudit(n,edges,mask){
 maskCheck(mask);if(!Number.isSafeInteger(n)||n<1||n>8||!Array.isArray(edges)||edges.length>12||edges.some(e=>!Array.isArray(e)||e.length!==5||![0,1].includes(e[3])||!Array.isArray(e[4])||e[4][0]<0n||e[4][1]<=0n))throw Error("signed graph diagnostic budget");
 const E=edges.length,geometry=edges.map(e=>e.slice(0,3));graphHomology(n,geometry,Array(E).fill(false));
 const weight=edges.map(e=>Q(...e[4])),assignment=(s,t,e)=>parity((s>>e[0])&1)^parity((s>>e[1])&1)^parity(t&e[2]),allowed=Array.from({length:1<<E},()=>[]);let directEven=Q(0n),directOdd=Q(0n);
 for(let t=0;t<8;t++)for(let s=0;s<(1<<n);s++){let F=0,W=Q(1n);edges.forEach((e,i)=>{if(assignment(s,t,e)===e[3]){F|=1<<i;W=mul(W,add(Q(1n),weight[i]))}});directEven=add(directEven,W);directOdd=add(directOdd,parity(t&mask)?neg(W):W);for(let f=F;;f=(f-1)&F){allowed[f].push(t);if(!f)break}}
 let total=Q(0n),signed=Q(0n),event=Q(0n),compatible=0;const masses=[];
 for(let f=0;f<allowed.length;f++){const open=edges.map((_,i)=>Boolean(f&(1<<i))),H=graphHomology(n,geometry,open),ts=allowed[f],factor=weight.reduce((z,w,i)=>open[i]?mul(z,w):z,Q(1n)),mass=mul(factor,Q(BigInt(ts.length))),character=ts.reduce((z,t)=>z+(parity(t&mask)?-1:1),0);
 if(ts.length){compatible++;if(ts.length!==2**H.components*8/H.span.length||(!H.span.includes(mask)&&character!==0)||(H.span.includes(mask)&&Math.abs(character)!==ts.length))throw Error("affine homology character identity")}
 total=add(total,mass);signed=add(signed,mul(factor,Q(BigInt(character))));if(H.span.includes(mask))event=add(event,mass);masses.push(mass)}
 if(cmp(total,directEven)||cmp(signed,directOdd)||cmp(abs(signed),event)>0)throw Error("signed expansion mismatch");
 let checked=0;for(let i=0;i<E;i++)for(let f=0;f<masses.length;f++)if(!(f&(1<<i))){const closed=masses[f],opened=masses[f|(1<<i)],den=add(closed,opened);if(!den[0])continue;if(cmp(div(opened,den),div(weight[i],add(Q(1n),weight[i])))>0)throw Error("conditional domination");checked++}
 return {n,edges:E,mask,compatibleGraphs:compatible,conditionalChecks:checked,characterRatio:div(signed,total),homologyProbability:div(event,total),verified:true,scope:"exact signed finite-graph rational diagnostic; not numerical SU(2) integration"};
}

export function torusGraph(shape){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<2)||shape.reduce((x,y)=>x*y,1)>512)throw Error("finite torus budget");
 const [a,b,c]=shape,S=[1,a,a*b],n=a*b*c,edges=[];
 for(let x=0;x<n;x++)for(let mu=0;mu<3;mu++){const j=Math.floor(x/S[mu])%shape[mu],wrap=j===shape[mu]-1;edges.push([x,wrap?x-(shape[mu]-1)*S[mu]:x+S[mu],wrap?1<<mu:0])}
 return {n,edges};
}

export function geometryAudit(shape){
 const G=torusGraph(shape),full=graphHomology(G.n,G.edges,G.edges.map(()=>true)),cuts=[0,1,2].map(mu=>graphHomology(G.n,G.edges,G.edges.map(e=>!(e[2]&(1<<mu))))),lines=[0,1,2].map(mu=>{const open=G.edges.map((e,i)=>i%3===mu&&[0,1,2].every(j=>j===mu||Math.floor(e[0]/[1,shape[0],shape[0]*shape[1]][j])%shape[j]===0));return graphHomology(G.n,G.edges,open)});
 if(full.rank!==3||cuts.some((H,i)=>H.span.some(x=>x&(1<<i)))||lines.some((H,i)=>H.rank!==1||!H.span.includes(1<<i)))throw Error("torus homology");
 return {shape,full,cuts,lines,verified:true};
}
