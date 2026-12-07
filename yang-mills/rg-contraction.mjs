import { Q, add, sub, mul, div, cmp, pow, min, serialize } from "./two-plaquettes.mjs";
import { shift } from "./lattice.mjs";

export function nonnegative(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational required");return Q(x[0],x[1])}

export function parameters(){
 const R=Q(4n),w=Q(3n),a=Q(1n,8n),radius=Q(1n,32n),stableRadius=div(radius,Q(2n)),gain=Q(2n,3n),minimumFineSupport=8;
 const contraction=mul(Q(2n),pow(gain,minimumFineSupport)),lipschitz=mul(Q(2n),contraction);
 return {R,w,a,radius,stableRadius,gain,minimumFineSupport,contraction,lipschitz};
}

export function normBudget(terms){
 if(!Array.isArray(terms)||terms.length>100000)throw Error("interaction list budget");
 const rows=new Map(),P=parameters();let totalSupport=0;
 for(const t of terms){
  const S=t.support,n=nonnegative(t.supNorm);
  if(!Array.isArray(S)||!S.length||S.length>1024||new Set(S).size!==S.length||S.some(e=>typeof e!=="string"||!e.length))throw Error("distinct nonempty string support required");
  totalSupport+=S.length;if(totalSupport>1000000)throw Error("support budget");
  const w=mul(n,pow(P.R,S.length));for(const e of S)rows.set(e,add(rows.get(e)||Q(0n),w));
 }
 let upper=Q(0n);for(const n of rows.values())if(cmp(n,upper)>0)upper=n;
 return {normUpper:upper,rows:[...rows].sort(([a],[b])=>a<b?-1:a>b?1:0),terms:terms.length,totalSupport,scope:"sup-norm inputs supplied by caller; gauge invariance is a theorem hypothesis"};
}

export function wilsonNorm(beta){return mul(nonnegative(beta),Q(6n*4n**4n))}

export function certificate(rho){
 rho=nonnegative(rho);const P=parameters(),base={rho,parameters:P,physicalGapCertified:false,continuumCertified:false};
 if(cmp(rho,P.radius)>0)return {...base,certified:false,reason:"interaction norm exceeds certified complex ball"};
 const one=Q(1n),rootBudget=mul(Q(2n),rho),den=sub(sub(one,P.a),rootBudget),
 ratio=div(P.w,mul(P.R,den)),treeRatio=div(ratio,sub(one,rho)),strict=cmp(treeRatio,one)<0&&cmp(rootBudget,P.a)<0;
 return {...base,treeRatio,polymerKPPerFineSupport:rootBudget,probePinnedBudget:rootBudget,certified:strict,stableLipschitzAvailable:strict&&cmp(rho,P.stableRadius)<=0,outputNormUpper:mul(P.contraction,rho),scope:"arbitrary bounded continuous gauge-invariant interaction terms; factor-two straight-path blocking; coarse extents >=5"};
}

export function verify(rho,c){try{return serialize(c)===serialize(certificate(rho))}catch{return false}}

export function tailBound(rho,M){
 const c=certificate(rho);
 if(!c.certified||!Number.isSafeInteger(M)||M<0||M>4096)throw Error("certified norm and cutoff in [0,4096] required");
 const exponent=Math.max(M,c.parameters.minimumFineSupport);
 return {cutoff:M,exponent,discardedNormUpper:mul(mul(Q(2n),c.rho),pow(c.parameters.gain,exponent)),retainedNormUpper:M<=c.parameters.minimumFineSupport?Q(0n):c.outputNormUpper,scope:"delete all cluster terms with total input support size >= cutoff"};
}

export function marginalError(normError,referenceNorm,supportSize){
 const e=nonnegative(normError),rho=nonnegative(referenceNorm);
 if(!Number.isSafeInteger(supportSize)||supportSize<0||cmp(rho,parameters().radius)>0)throw Error("reference norm in certified ball and nonnegative support size required");
 const alpha=div(rho,Q(16n)),eta=div(e,Q(8n)),local=min(Q(1n),div(eta,sub(Q(1n),alpha)));
 return {alpha,eta,oneLinkTVUpper:local,marginalTVUpper:min(Q(1n),mul(Q(BigInt(supportSize)),local))};
}

export function schedule(rho,cutoffs,supportSize=1){
 const c=certificate(rho),P=c.parameters;
 if(!Array.isArray(cutoffs)||!cutoffs.length||cutoffs.length>64||cutoffs.some(m=>!Number.isSafeInteger(m)||m<0||m>4096)||!Number.isSafeInteger(supportSize)||supportSize<0)throw Error("1..64 integer cutoffs in [0,4096] and nonnegative support size required");
 if(!c.certified||!c.stableLipschitzAvailable)return {certified:false,input:c,reason:"initial norm outside the stability ball",physicalGapCertified:false,continuumCertified:false};
 let exactNorm=c.rho,approxNorm=c.rho,error=Q(0n);const steps=[];
 for(let i=0;i<cutoffs.length;i++){
  const t=tailBound(approxNorm,cutoffs[i]),nextExact=mul(P.contraction,exactNorm),nextApprox=t.retainedNormUpper;
  const recurrenceUpper=add(mul(P.lipschitz,error),t.discardedNormUpper);
  error=min(recurrenceUpper,add(nextExact,nextApprox));
  exactNorm=nextExact;approxNorm=nextApprox;
  const marginals=marginalError(error,exactNorm,supportSize);
  steps.push({level:i+1,cutoff:cutoffs[i],tail:t,exactNormUpper:exactNorm,approxNormUpper:approxNorm,recurrenceUpper,normErrorUpper:error,marginals});
 }
 return {certified:true,input:c,steps,supportSize,finalNormErrorUpper:error,finalMarginalTVUpper:steps.at(-1).marginals.marginalTVUpper,requiresAdditionalStepCertificates:false,scope:"actual recursive canonical cluster truncation within the stated interaction class and compatible nested tori",physicalGapCertified:false,continuumCertified:false};
}

export function verifySchedule(rho,c){try{return c.certified===true&&serialize(c)===serialize(schedule(rho,c.steps.map(s=>s.cutoff),c.supportSize))}catch{return false}}

export function connectedSets(sets){
 if(!sets.length)return false;
 const seen=new Set([0]),stack=[0],index=new Map();
 for(let i=0;i<sets.length;i++)for(const g of sets[i]){if(!index.has(g))index.set(g,[]);index.get(g).push(i)}
 const expanded=new Set();
 while(stack.length){const i=stack.pop();for(const g of sets[i]){if(expanded.has(g))continue;expanded.add(g);for(const j of index.get(g))if(!seen.has(j)){seen.add(j);stack.push(j)}}}
 return seen.size===sets.length;
}

export function clusterSupport(G,polymers){
 if(G.b!==2||!Array.isArray(polymers)||!polymers.length||polymers.length>1000)throw Error("factor-two geometry and nonempty cluster required");
 const out=new Set(),groups=[],details=[];let M=0,factors=0;
 for(const poly of polymers){
  if(!Array.isArray(poly)||!poly.length)throw Error("empty polymer");
  const seen=new Set(),fine=new Set(),factorGroups=[];
  for(const S of poly){
   if(!Array.isArray(S)||!S.length||new Set(S).size!==S.length||S.some(e=>!Number.isSafeInteger(e)||e<0||e>=G.fine.edges))throw Error("invalid fine support");
   const key=[...S].sort((a,b)=>a-b).join(",");if(seen.has(key))throw Error("duplicate factor label within polymer");seen.add(key);
   M+=S.length;factors++;if(M>100000||factors>10000)throw Error("cluster diagnostic budget");
   const g=new Set();for(const e of S){fine.add(e);g.add(G.groupOf[e])}factorGroups.push(g);
  }
  const touched=new Set(factorGroups.flatMap(g=>[...g])),full=[...touched].filter(e=>e>=0&&G.paths[e].every(f=>fine.has(f))).sort((a,b)=>a-b);
  for(const e of full)out.add(e);groups.push(touched);
  details.push({completePaths:full,connected:connectedSets(factorGroups)});
 }
 const support=[...out].sort((a,b)=>a-b),P=new Map(),find=x=>{if(!P.has(x))P.set(x,x);while(P.get(x)!==x){P.set(x,P.get(P.get(x)));x=P.get(x)}return x};let forest=true;
 for(const e of support){const X=Math.floor(e/4),Y=shift(G.coarse,X,e%4),a=find(X),b=find(Y);if(a===b)forest=false;else P.set(a,b)}
 if(M<2*support.length||(!forest&&M<8))throw Error("coverage invariant violated");
 const connected=details.every(x=>x.connected)&&connectedSets(groups);
 return {fineSupportOccurrences:M,factorOccurrences:factors,coarseSupport:support,forest,connected,constantByForest:forest,zeroMayerCandidate:!connected,nonconstantCandidate:connected&&!forest,polymers:details};
}
