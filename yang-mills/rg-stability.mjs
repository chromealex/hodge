import {Q,add,sub,mul,div,cmp,pow,min,serialize} from "./two-plaquettes.mjs";
import {certificate,verify,scaleBound} from "./multiscale.mjs";

export function nonnegative(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational required");return Q(x[0],x[1])}

export function interactionBudget(terms){
 if(!Array.isArray(terms)||terms.length>100000)throw Error("invalid interaction list");
 const rows=new Map(),local=new Map(),pair=new Map();
 for(const term of terms){const S=term.support,d=nonnegative(term.oscillation);if(!Array.isArray(S)||!S.length||S.length>1024||new Set(S).size!==S.length||S.some(e=>typeof e!=="string"||!e.length))throw Error("distinct nonempty string support required");
  for(const e of S){rows.set(e,add(rows.get(e)||Q(0n),mul(Q(BigInt(S.length-1)),div(d,Q(2n)))));local.set(e,add(local.get(e)||Q(0n),d));if(!pair.has(e))pair.set(e,new Map());for(const f of S)if(f!==e){const row=pair.get(e);row.set(f,add(row.get(f)||Q(0n),div(d,Q(2n))))}}
 }
 const maxOf=m=>[...m.values()].reduce((a,b)=>cmp(a,b)>=0?a:b,Q(0n));
 return {rowUpper:maxOf(rows),localOscillationUpper:maxOf(local),rows:[...rows].sort(),local:[...local].sort(),pair:[...pair].sort().map(([e,r])=>[e,[...r].sort()])};
}

export function discrepancyBound(alpha,eta){
 alpha=nonnegative(alpha);eta=nonnegative(eta);
 if(cmp(alpha,Q(1n))>=0)return {certified:false,reason:"Dobrushin reference row not strictly below one"};
 const oneSite=min(Q(1n),div(eta,sub(Q(1n),alpha)));
 return {certified:true,alpha,eta,oneSite,amplification:div(Q(1n),sub(Q(1n),alpha)),scope:"reference measure with row bound; perturbed measure need not satisfy uniqueness"};
}

export function marginalBound(d,count){
 if(!Number.isSafeInteger(count)||count<0||!d.certified)throw Error("certified discrepancy and nonnegative support size required");
 return min(Q(1n),mul(Q(BigInt(count)),d.oneSite));
}

export function referenceBudget(c,levels){
 if(!Number.isSafeInteger(levels)||levels<1||levels>10||!c.certified)throw Error("materialized level in [1,10] required");
 const B=1n<<BigInt(levels);if(B<BigInt(c.B0))throw Error("level below certificate minimum");
 const m=4n*(B-1n),r=div(Q(1n),c.w),r2=pow(r,Number(m));
 // Sum absolute interaction amplitudes weighted by w^m is <= ap B at a fixed mark.
 // Each occurrence with m fine faces contains <= m/(B-1) marks counted with multiplicity.
 // A valid bound for (m/(B-1)-1) w^-m uses sum over all integer m >= 4(B-1).
 // A sharper supremum bound is obtained if the sequence decreases from m onwards.
 const k=B-1n,ratio=mul(r,Q(3n*k+1n,3n*k));let alpha;
 if(cmp(ratio,Q(1n))<=0){alpha=mul(mul(Q(3n),mul(c.params.ap,Q(B))),r2)}
 else{const d=sub(Q(1n),r);alpha=mul(mul(c.params.ap,Q(B)),mul(r2,add(div(Q(3n),d),div(r,mul(Q(k),mul(d,d))))))}
 return {level:levels,B,minimumFaces:m,alpha,monotoneFromMinimum:cmp(ratio,Q(1n))<=0,scope:"exact blocked reference log interaction; full influence row"};
}

export function stepBound(c,levels,M){
 if(typeof M!=="bigint"||M<0n)throw Error("nonnegative truncation cutoff required");
 const ref=referenceBudget(c,levels),s=scaleBound(c,levels,M);
 if(s.tailConditionalTVUpper===null)throw Error("tail arithmetic budget exceeded");
 const d=discrepancyBound(ref.alpha,s.tailConditionalTVUpper);
 return {level:levels,reference:ref,tail:s,discrepancy:d,physicalGapCertified:false,continuumCertified:false};
}

export function scheduleBound(c,cutoffs,finalSupport=1){
 if(!Array.isArray(cutoffs)||!cutoffs.length||cutoffs.length>10||cutoffs.some(m=>typeof m!=="bigint"||m<0n)||!Number.isSafeInteger(finalSupport)||finalSupport<0)throw Error("1..10 cutoffs and nonnegative support size required");
 const steps=cutoffs.map((m,i)=>stepBound(c,i+1,m));if(steps.some(x=>!x.discrepancy.certified))return {certified:false,steps,reason:"reference comparison unavailable"};
 // Compare final exact and pushed-forward versions of individually truncated exact marginals.
 // This is a telescoping bound under explicit per-stage discrepancy assumptions, NOT closure for arbitrary iterative truncation.
 let accum=Q(0n);const recurrence=[];
 for(const s of steps){accum=add(mul(Q(2n),accum),s.discrepancy.oneSite);recurrence.push({level:s.level,localDiscrepancy:s.discrepancy.oneSite,accumulatedUncapped:accum})}
 return {certified:true,steps,finalSupport,recurrence,localUpper:min(Q(1n),accum),finalSupportUpper:min(Q(1n),mul(Q(BigInt(finalSupport)),accum)),requiresPerStepPerturbationCertificate:true,scope:"conditional stability recurrence; requires each actual step perturbation to obey its stated discrepancy bound",physicalGapCertified:false,continuumCertified:false};
}

export function verifyStep(p,q,c){
 try{const ref=certificate(p,q,c.disk.B0,c.disk.w[0],c.disk.w[1],c.disk.K);return verify(p,q,c.disk)&&serialize(c.step)===serialize(stepBound(ref,c.step.level,c.step.tail.discardedSizeCutoff))}catch{return false}
}
