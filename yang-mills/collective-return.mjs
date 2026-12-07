import { Q, add, sub, mul, div, cmp, pow, min, max, serialize } from "./two-plaquettes.mjs";
import {repairCertificate,stationaryRare,sectorBridge,finiteTraceAudit,centeredDirichlet} from "./collective-sectors.mjs";
import {psd} from "./physical-spectrum.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function positive(x){const r=rat(x);if(r[0]<=0n)throw Error("positive rational required");return r}

export function unit(x,zero=false){const r=rat(x);if(r[0]<0n||(!zero&&!r[0])||cmp(r,Q(1n))>0)throw Error("unit interval required");return r}

export function integer(n,lo=0n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt integer");return n}

export function precision(bits){if(!Number.isSafeInteger(bits)||bits<16||bits>256)throw Error("precision 16..256 required")}

export function ceilLog2(n){integer(n,1n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

export function inverseExponent(p){p=unit(p);return ceilLog2((p[1]+p[0]-1n)/p[0])}

export function floorShift(n,k){integer(n);integer(k);return n===0n||k>=BigInt(n.toString(2).length)?0n:n>>k}

export function ceilShift(n,k){const v=floorShift(n,k);return v===0n?(n===0n?0n:1n):v+((v<<k)===n?0n:1n)}

export function dyadicUpper(k,bits=64){integer(k);precision(bits);return Q(1n,1n<<(k>BigInt(bits)?BigInt(bits):k))}

export function binomialLowerTail(m,k,p){integer(m,1n);integer(k);if(k>m)throw Error("threshold exceeds count");p=unit(p);if(m>512n||BigInt(p[1].toString(2).length)*m>65536n)return null;const [a,b]=p;let sum=0n,c=1n;for(let j=0n;j<k;j++){sum+=c*a**j*(b-a)**(m-j);c=c*(m-j)/(j+1n)}return Q(sum,b**m)}

export function collectiveRepair(beta,delta,m,bits=64){
 integer(m,1n);precision(bits);const repair=repairCertificate(beta,delta),p=repair.escapeLower,k=repair.escapeDyadicExponent,threshold=ceilShift(m,k+1n);
 const failureExponent=floorShift(m,k+(threshold===1n?0n:3n)),symbolicBaseline=k+(threshold===1n?0n:1n),baseline=p===null?null:div(p,Q(threshold===1n?1n:2n)),binomial=p===null?null:binomialLowerTail(m,threshold,p);
 let upper=dyadicUpper(failureExponent,bits);if(baseline!==null)upper=min(upper,sub(Q(1n),baseline));if(binomial!==null)upper=min(upper,binomial);
 const eta=sub(Q(1n),upper),e=eta[0]===0n?symbolicBaseline:inverseExponent(eta),exitExponent=e<symbolicBaseline?e:symbolicBaseline;
 return {repair,m,bits,perFaceSuccessDyadicExponent:k,perFaceSuccessLower:p,goodFractionThreshold:p===null?null:div(p,Q(2n)),goodFractionThresholdDyadicExponent:k+1n,goodCountThreshold:threshold,binomialFailureUpper:binomial,exceptionalProbabilityDyadicExponent:failureExponent,killedCompressionUpper:upper,relativeExitLower:eta[0]===0n?null:eta,relativeExitDyadicExponent:exitExponent,volumeUniformLocalEscapeCertified:true,volumeUniformLatticeGapCertified:false,continuumCertified:false,scope:"actual physical transition and every exact time power; selected distinct spatial plaquettes with private pivot links; stochastic domination, not independence"};
}

export function verifyRepair(beta,delta,m,c){try{return serialize(c)===serialize(collectiveRepair(beta,delta,m,c.bits))}catch{return false}}

export function bandException(c,r){r=unit(r);const b=inverseExponent(r),e=c.exceptionalProbabilityDyadicExponent>b?c.exceptionalProbabilityDyadicExponent-b:0n;return {r,bandPrefactorDyadicExponent:b,probabilityDyadicExponent:e,probabilityUpper:min(min(Q(1n),div(c.killedCompressionUpper,r)),dyadicUpper(e,c.bits)),scope:"relative L2 mass in exceptional set for any unit vector in the actual positive transfer spectral band [r,1]"}}

export function geometry(shape){if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>typeof n!=="bigint"||n<2n))throw Error("three BigInt spatial extents >=2 required");const V=shape.reduce((a,b)=>a*b,1n),m=(shape[0]/2n)*(shape[1]/2n)*shape[2];return {shape:[...shape],sites:V,spatialPlaquettes:3n*V,regularDisjointCount:m,packingAxes:[0,1]}}

export function face(shape,f){geometry(shape);if(!f||!Array.isArray(f.x)||f.x.length!==3||f.x.some(x=>typeof x!=="bigint")||!Number.isSafeInteger(f.mu)||!Number.isSafeInteger(f.nu)||f.mu<0||f.nu>2||f.mu>=f.nu)throw Error("spatial face with BigInt base and ordered axes required");return {x:f.x.map((x,i)=>{const a=x%shape[i];return a<0n?a+shape[i]:a}),mu:f.mu,nu:f.nu}}

export function faceId(f){return f.x.join(",")+":"+f.mu+","+f.nu}

export function linkId(x,mu){return x.join(",")+":"+mu}

export function faceLinks(shape,f){f=face(shape,f);const x=f.x,inc=i=>{const y=[...x];y[i]=(y[i]+1n)%shape[i];return y},ids=[linkId(x,f.mu),linkId(inc(f.mu),f.nu),linkId(inc(f.nu),f.mu),linkId(x,f.nu)];if(new Set(ids).size!==4)throw Error("degenerate face");return ids}

export function packPlaquettes(shape,faces){geometry(shape);if(!Array.isArray(faces)||!faces.length||faces.length>100000)throw Error("nonempty bounded face list required");const seen=new Set(),occupied=new Set(),selected=[];for(const raw of faces){const f=face(shape,raw),id=faceId(f);if(seen.has(id))throw Error("duplicate periodic plaquette");seen.add(id);const links=faceLinks(shape,f);if(links.some(x=>occupied.has(x)))continue;selected.push(f);links.forEach(x=>occupied.add(x))}const guarantee=(BigInt(faces.length)+12n)/13n;if(BigInt(selected.length)<guarantee)throw Error("packing degree invariant failed");return {shape:[...shape],inputCount:BigInt(faces.length),selectedCount:BigInt(selected.length),guaranteedCount:guarantee,maximumConflictDegree:12,selected,usedLinks:occupied.size}}

export function regularAudit(shape){const G=geometry(shape);if(G.sites>4096n)throw Error("regular packing enumeration budget");const F=[];for(let z=0n;z<shape[2];z++)for(let y=0n;y+1n<shape[1];y+=2n)for(let x=0n;x+1n<shape[0];x+=2n)F.push({x:[x,y,z],mu:0,nu:1});const a=packPlaquettes(shape,F);return {...a,regularCount:G.regularDisjointCount,verified:a.selectedCount===G.regularDisjointCount}}

export function gluingCertificate(harmonicGap,theta,overlap,mass=Q(0n)){harmonicGap=unit(harmonicGap);theta=unit(theta);overlap=unit(overlap);mass=unit(mass,true);const overlapFactor=div(theta,add(Q(1n),div(Q(2n),overlap))),pairFactor=mul(max(Q(0n),sub(mul(Q(2n),theta),Q(1n))),mass),factor=max(overlapFactor,pairFactor);return {harmonicGap,theta,overlap,mass,overlapFactor,pairFactor,gluingFactor:factor,returnGapLower:mul(harmonicGap,factor),conditional:true,volumeUniformLatticeGapCertified:false,continuumCertified:false,scope:"requires actual return-chain gaps for weighted good sets and a common stationary overlap lower bound"}}

export function weightedCover(weights,gaps,theta,overlap,mass=Q(0n)){if(!Array.isArray(weights)||!weights.length||weights.length>128||!Array.isArray(gaps)||weights.length!==gaps.length)throw Error("equal nonempty bounded weight and gap lists required");weights=weights.map(positive);gaps=gaps.map(x=>unit(x));if(cmp(weights.reduce(add,Q(0n)),Q(1n))!==0)throw Error("weights must sum to one");const A=weights.reduce((a,v,i)=>add(a,div(v,gaps[i])),Q(0n));return {weights,gaps,averagedInverseGap:A,...gluingCertificate(div(Q(1n),A),theta,overlap,mass)}}

export function verifyCover(weights,gaps,theta,overlap,mass,c){try{return serialize(c)===serialize(weightedCover(weights,gaps,theta,overlap,mass))}catch{return false}}

export function stationaryCollective(beta,shape,delta,N0=4n,bits=64,K=24){
 const G=geometry(shape),repair=collectiveRepair(beta,delta,G.regularDisjointCount,bits),reference=stationaryRare(beta,shape,delta,N0,K);
 const bad=repair.m-repair.goodCountThreshold+1n,rate=mul(Q((bad+3n)/4n),reference.faceRate),net=rate[0]/rate[1]-repair.m,exponent=net>0n?net:0n,oneBad=dyadicUpper(reference.badPlaquetteDyadicExponent,bits),failure=min(dyadicUpper(exponent,bits),min(Q(1n),mul(Q(2n),oneBad))),overlap=max(Q(0n),sub(Q(1n),mul(Q(2n),oneBad)));
 return {geometry:G,reference,repair,badFacesThreshold:bad,stationaryBadSetDyadicExponent:exponent,stationaryBadSetProbabilityUpper:failure,stationaryGoodMassLower:sub(Q(1n),failure),oneFaceBadProbabilityUpper:oneBad,pairOverlapLower:overlap,volumeUniformLatticeGapCertified:false,continuumCertified:false,scope:"actual stationary physical slice; time limit first; good set defined by regular disjoint packing"};
}

export function verifyStationary(beta,shape,delta,N0,c){try{return serialize(c)===serialize(stationaryCollective(beta,shape,delta,N0,c.repair.bits,c.reference.K))}catch{return false}}

export function collectiveBridge(beta,shape,delta,g,B,a,N0=4n,bits=64,K=24){
 g=unit(g);integer(B,1n);a=positive(a);const c=stationaryCollective(beta,shape,delta,N0,bits,K),L=mul(Q(B),a),r=c.repair,o=c.pairOverlapLower,base={reference:c,g,B,a,bits,K,physicalTimeStep:L,conditional:true,volumeUniformLatticeGapCertified:false,continuumCertified:false},single={coefficient:div(g,mul(add(Q(1n),g),L)),dyadicExponent:-r.perFaceSuccessDyadicExponent};
 if(!o[0])return {...base,certified:false,singleReference:single,reason:"positive stationary overlap not established"};
 const gCoeff=div(g,mul(Q(2n),add(Q(1n),div(Q(2n),o)))),glue=r.goodFractionThreshold===null?null:gluingCertificate(g,r.goodFractionThreshold,o,c.stationaryGoodMassLower),eta=r.relativeExitLower,bridge=glue!==null&&eta!==null?sectorBridge(glue.returnGapLower,eta,L,bits):null,coefficient=div(gCoeff,mul(Q(2n),L));
 return {...base,certified:true,goodReturnGapCoefficient:gCoeff,goodReturnGapDyadicExponent:-r.perFaceSuccessDyadicExponent,gluing:glue,bridge,conditionalPhysicalGapCoefficient:coefficient,conditionalPhysicalGapDyadicExponent:-(r.perFaceSuccessDyadicExponent+r.relativeExitDyadicExponent),usingMaterializedExit:eta===null?null:{coefficient:mul(coefficient,eta),dyadicExponent:-r.perFaceSuccessDyadicExponent},singleReference:single,scope:"conditional on actual uniform local good-return gap g; direct single-sector route may be stronger for full gap"};
}

export function verifyBridge(beta,shape,delta,g,B,a,N0,c){try{return serialize(c)===serialize(collectiveBridge(beta,shape,delta,g,B,a,N0,c.bits,c.K))}catch{return false}}

export function finiteCoverAudit(P,mu,sets,weights,gaps,exits,theta,eta){
 theta=unit(theta);eta=unit(eta);if(!Array.isArray(sets)||!sets.length||sets.length>16||![weights,gaps,exits].every(v=>Array.isArray(v)&&v.length===sets.length))throw Error("finite cover budget");
 const audits=sets.map((G,i)=>finiteTraceAudit(P,mu,G,gaps[i],exits[i]));const n=mu.length;mu=mu.map(positive);weights=weights.map(positive);if(cmp(weights.reduce(add,Q(0n)),Q(1n))!==0)throw Error("weights must sum to one");
 const mask=sets.map(G=>new Set(G)),coverage=Array.from({length:n},(_,i)=>weights.reduce((v,w,j)=>mask[j].has(i)?add(v,w):v,Q(0n))),G=coverage.flatMap((v,i)=>cmp(v,theta)>=0?[i]:[]);if(!G.length)throw Error("empty threshold good set");
 let overlap=Q(1n);for(const A of mask)for(const B of mask){let x=Q(0n);for(const i of A)if(B.has(i))x=add(x,mu[i]);overlap=min(overlap,x)}
 const mass=G.reduce((v,i)=>add(v,mu[i]),Q(0n)),c=weightedCover(weights,gaps,theta,overlap,mass),global=G.length===n?psd(centeredDirichlet(P,mu,c.returnGapLower)):null,trace=G.length===n?null:finiteTraceAudit(P,mu,G,c.returnGapLower,eta);
 if(global===false||trace!==null&&!trace.globalVerified)throw Error("gluing certificate failed finite audit");
 return {localAudits:audits.map(a=>({good:a.good,goodMass:a.goodMass,globalVerified:a.globalVerified})),coverage,good:G,mass,overlap,certificate:c,fullGoodGlobalVerified:global,thresholdTrace:trace,scope:"exact rational finite reversible positive kernel diagnostic"};
}

export function dependentExample(p,m){
 p=unit(p);if(!Number.isSafeInteger(m)||m<1||m>10)throw Error("history diagnostic 1..10");const out=Array(m+1).fill(Q(0n));
 function rec(i,count,mass){if(i===m){out[count]=add(out[count],mass);return}const t=(i+count)%2===0?p:div(add(Q(1n),p),Q(2n));rec(i+1,count,mul(mass,sub(Q(1n),t)));rec(i+1,count+1,mul(mass,t))}
 rec(0,0,Q(1n));let prefix=Q(0n);const verified=out.slice(0,-1).every((v,i)=>{prefix=add(prefix,v);return cmp(prefix,binomialLowerTail(BigInt(m),BigInt(i+1),p))<=0});return {m,p,distribution:out,verified,mass:out.reduce(add,Q(0n))};
}
