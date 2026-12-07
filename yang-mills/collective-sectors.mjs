import { Q, add, sub, mul, div, cmp, pow, min, max, isqrt, sqrtUpper, serialize } from "./two-plaquettes.mjs";
import {certificate as largeCertificate} from "./large-fields.mjs";
import {psd,inverse} from "./physical-spectrum.mjs";
import {lattice,shift,plaquetteEdges,plaquette,field,rng,haar,qMul,qConj,qDot,gaugeTransform} from "./lattice.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair with positive denominator required");return Q(x[0],x[1])}

export function positive(x){const r=rat(x);if(r[0]<=0n)throw Error("positive rational required");return r}

export function nonnegative(x){const r=rat(x);if(r[0]<0n)throw Error("nonnegative rational required");return r}

export function unitInterval(x){const r=positive(x);if(cmp(r,Q(1n))>0)throw Error("value in (0,1] required");return r}

export function integer(n,lo=0n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt integer");return n}

export function ceilQ(x){x=nonnegative(x);return (x[0]+x[1]-1n)/x[1]}

export function ceilLog2(n){integer(n,1n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

export function dyadic(k){if(typeof k!=="bigint")throw Error("integer exponent required");if(k>4096n||k< -4096n)return null;return k>=0n?Q(1n<<k):Q(1n,1n<<(-k))}

export function sqrtBound(x,bits=64){
 x=nonnegative(x);if(!Number.isSafeInteger(bits)||bits<16||bits>256)throw Error("sqrt precision 16..256 required");
 const a=isqrt(x[0]),b=isqrt(x[1]);return a*a===x[0]&&b*b===x[1]?Q(a,b):sqrtUpper(x,bits);
}

export function sectorBridge(g,eta,L=Q(1n),bits=64){
 g=unitInterval(g);eta=unitInterval(eta);L=positive(L);const tau=sub(Q(1n),eta),disc=add(pow(sub(Q(1n),g),2),mul(Q(4n),mul(g,tau))),root=sqrtBound(disc,bits),simple=div(mul(g,eta),add(Q(1n),g)),sharp=div(mul(Q(2n),mul(g,eta)),add(add(Q(1n),g),root)),gap=max(simple,sharp);
 return {g,eta,L,bits,badCompressionUpper:tau,discriminant:disc,sqrtUpper:root,harmonicExtensionNormSquaredUpper:div(tau,eta),simpleDimensionlessGapLower:simple,dimensionlessGapLower:gap,excitedRatioUpper:sub(Q(1n),gap),physicalGapRationalLower:div(gap,L),conditional:true,volumeUniformLatticeGapCertified:false,continuumCertified:false,scope:"actual positive reversible physical transfer; killed bad compression <=1-eta, good return trace chain gap >=g; not a statement inferred from bad-set probability"};
}

export function verifyBridge(g,eta,L,c){try{return serialize(c)===serialize(sectorBridge(g,eta,L,c.bits))}catch{return false}}

export function repairCertificate(beta,delta,kind="plaquette",count=1n){
 beta=positive(beta);delta=unitInterval(delta);integer(count,1n);
 if(!["plaquette","spatial-staple","plaquette-set"].includes(kind)||kind!=="plaquette-set"&&count!==1n)throw Error("repair kind or count invalid");
 const m=kind==="plaquette"?1n:kind==="spatial-staple"?12n:4n*count,radius=kind==="plaquette"?delta:div(delta,Q(4n)),cap=div(pow(radius,3),Q(8n)),h=ceilLog2(ceilQ(div(Q(1n),radius))),energy=ceilQ(mul(Q(24n*m),beta)),capExponent=m*(3n*h+3n),k=energy+capExponent;
 return {beta,delta,kind,count,repairLinksUpper:m,capChord:radius,haarCapLower:cap,conditionalLogOscillationUpper:mul(Q(12n*m),beta),energyDyadicExponent:energy,capDyadicExponent:capExponent,escapeDyadicExponent:k,escapeLower:dyadic(-k),weakFieldThreshold:kind==="spatial-staple"?mul(Q(4n),mul(beta,sub(Q(1n),div(pow(delta,2),Q(2n))))):null,volumeUniformLocalEscapeCertified:true,volumeUniformLatticeGapCertified:false,continuumCertified:false,scope:"one fixed spatial plaquette, specified finite face set, or one rooted spatial weak staple event; actual physical transition and every exact time power; not global all-good event"};
}

export function verifyRepair(beta,delta,kind,count,c){try{return serialize(c)===serialize(repairCertificate(beta,delta,kind,count))}catch{return false}}

export function repairBridge(beta,delta,kind,count,g,B,a,bits=64){
 g=unitInterval(g);integer(B,1n);a=positive(a);const r=repairCertificate(beta,delta,kind,count),L=mul(Q(B),a),coefficient=div(g,mul(add(Q(1n),g),L)),c=r.escapeLower===null?null:sectorBridge(g,r.escapeLower,L,bits);
 return {repair:r,g,B,a,bits,physicalStep:L,conditionalPhysicalGapCoefficient:coefficient,conditionalPhysicalGapDyadicExponent:-r.escapeDyadicExponent,materializedBridge:c,conditional:true,volumeUniformLatticeGapCertified:false,continuumCertified:false,scope:"requires the actual return-chain spectral gap g at this exact time power; local repair alone does not establish it"};
}

export function stationaryRare(beta,shape,delta,N0=4n,K=24){
 beta=positive(beta);delta=unitInterval(delta);integer(N0,4n);
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>typeof n!=="bigint"||n<4n||n%4n)||N0%4n)throw Error("spatial extents and reference time extent multiples of four required");
 const large=largeCertificate(beta,[...shape,N0],delta,K),R=large.jointRatePerFour,exponent=R[0]/R[1],weak=exponent>2n?exponent-2n:0n;
 return {beta,shape:[...shape],delta,N0,K,reference:large,spatialLinks:3n*shape.reduce((a,b)=>a*b,1n),faceRate:R,badPlaquetteDyadicExponent:exponent,badPlaquetteProbabilityUpper:dyadic(-exponent),weakStapleDyadicExponent:weak,weakStapleProbabilityUpper:dyadic(-weak),goodStapleRepair:repairCertificate(beta,delta,"spatial-staple"),volumeUniformLatticeGapCertified:false,continuumCertified:false,scope:"physical vacuum single-slice marginal, N_time->infinity first at fixed spatial volume; inherited Stage 19 bound, not a fixed-exterior estimate"};
}

export function verifyStationary(beta,shape,delta,N0,c){try{return serialize(c)===serialize(stationaryRare(beta,shape,delta,N0,c.K))}catch{return false}}

export function rootedRare(c,k){
 integer(k,1n);if(k>c.spatialLinks)throw Error("cluster size exceeds spatial link count");
 const m=(k+15n)/16n,R=mul(Q(m),c.faceRate),union=2n*k+6n*(k-1n),raw=R[0]/R[1],e=raw>union?raw-union:0n;
 return {k,witnessFacesLower:(k+3n)/4n,faceRateMultiplicity:m,animalDegreeUpper:10,animalBaseUpper:40,unionDyadicExponent:union,probabilityDyadicExponent:e,probabilityUpper:dyadic(-e),escapeDyadicExponent:c.goodStapleRepair.escapeDyadicExponent,scope:"rooted spatial weak-staple connected component of size >=k in the stationary physical slice; complement contains the repaired-root event"};
}

export function eye(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Q(i===j?1n:0n)))}

export function plus(A,B){return A.map((r,i)=>r.map((v,j)=>add(v,B[i][j])))}

export function minus(A,B){return A.map((r,i)=>r.map((v,j)=>sub(v,B[i][j])))}

export function mm(A,B){return A.map(row=>B[0].map((_,j)=>row.reduce((s,v,i)=>add(s,mul(v,B[i][j])),Q(0n))))}

export function mv(A,v){return A.map(row=>row.reduce((s,x,i)=>add(s,mul(x,v[i])),Q(0n)))}

export function submatrix(A,I,J){return I.map(i=>J.map(j=>A[i][j]))}

export function weighted(A,mu){return A.map((row,i)=>row.map(v=>mul(mu[i],v)))}

export function centeredDirichlet(A,mu,g){
 const s=mu.reduce(add,Q(0n)),I=eye(A.length);
 return weighted(A.map((row,i)=>row.map((v,j)=>sub(sub(I[i][j],v),mul(g,sub(I[i][j],div(mu[j],s)))))),mu);
}

export function finiteTraceAudit(P,mu,good,g,eta,bits=64){
 g=unitInterval(g);eta=unitInterval(eta);
 if(!Array.isArray(mu)||mu.length<2||mu.length>16||!Array.isArray(P)||P.length!==mu.length||P.some(r=>!Array.isArray(r)||r.length!==mu.length))throw Error("matrix budget 2..16");
 mu=mu.map(positive);P=P.map(row=>row.map(nonnegative));const n=mu.length,eq=(a,b)=>cmp(a,b)===0,I=Array.from({length:n},(_,i)=>i);
 if(!eq(mu.reduce(add,Q(0n)),Q(1n))||P.some((row,i)=>!eq(row.reduce(add,Q(0n)),Q(1n))||row.some((v,j)=>!eq(mul(mu[i],v),mul(mu[j],P[j][i]))))||!psd(weighted(P,mu)))throw Error("need positive-operator reversible Markov kernel");
 if(!Array.isArray(good)||!good.length||good.length>=n||new Set(good).size!==good.length||good.some(i=>!Number.isSafeInteger(i)||i<0||i>=n))throw Error("proper nonempty good index set");
 const bad=I.filter(i=>!good.includes(i)),u=good.map(i=>mu[i]),v=bad.map(i=>mu[i]),GG=submatrix(P,good,good),GB=submatrix(P,good,bad),BG=submatrix(P,bad,good),BB=submatrix(P,bad,bad),K=minus(eye(bad.length),BB),etaI=eye(bad.length).map(r=>r.map(x=>mul(eta,x)));
 if(!psd(weighted(minus(K,etaI),v)))throw Error("bad compression bound failed");
 const R=inverse(K),extension=mm(R,BG),trace=plus(GG,mm(GB,extension));
 if(trace.some((row,i)=>row.some(x=>x[0]<0n)||!eq(row.reduce(add,Q(0n)),Q(1n)))||!psd(weighted(trace,u)))throw Error("trace Markov/positivity invariant failed");
 if(!psd(centeredDirichlet(trace,u,g)))throw Error("good return-chain gap hypothesis failed");
 const bridge=sectorBridge(g,eta,Q(1n),bits),extensionGram=extension[0].map((_,i)=>extension[0].map((_,j)=>extension.reduce((s,row,k)=>add(s,mul(v[k],mul(row[i],row[j]))),Q(0n)))),extensionUpper=eye(good.length).map((row,i)=>row.map(x=>mul(mul(u[i],bridge.harmonicExtensionNormSquaredUpper),x)));
 const extensionVerified=psd(minus(extensionUpper,extensionGram)),globalVerified=psd(centeredDirichlet(P,mu,bridge.dimensionlessGapLower));
 if(!extensionVerified||!globalVerified)throw Error("relative spectral theorem diagnostic failed");
 return {P,mu,good:[...good],bad,goodMass:u.reduce(add,Q(0n)),badMass:v.reduce(add,Q(0n)),killed:BB,killedEnergy:K,harmonicExtension:extension,trace,bridge,extensionVerified,globalVerified,scope:"exact rational finite reversible positive kernel diagnostic, not Wilson spectrum data"};
}

export function energyAudit(c,f){
 if(!Array.isArray(f)||f.length!==c.mu.length)throw Error("one rational observable value per state required");
 f=f.map(rat);const inner=(x,y,w)=>x.reduce((s,v,i)=>add(s,mul(w[i],mul(v,y[i]))),Q(0n)),ug=c.good.map(i=>c.mu[i]),vb=c.bad.map(i=>c.mu[i]),mean=div(c.good.reduce((s,i)=>add(s,mul(c.mu[i],f[i])),Q(0n)),c.goodMass),a=c.good.map(i=>sub(f[i],mean)),b=c.bad.map(i=>sub(f[i],mean)),h=mv(c.harmonicExtension,a),z=b.map((x,i)=>sub(x,h[i])),all=inner(f,mv(minus(eye(f.length),c.P),f),c.mu),tr=inner(a,mv(minus(eye(a.length),c.trace),a),ug),ex=inner(z,mv(c.killedEnergy,z),vb);
 return {fullEnergy:all,traceEnergy:tr,exceptionEnergy:ex,identityVerified:cmp(all,add(tr,ex))===0};
}

export function rareSectorModel(p,epsilon){
 p=unitInterval(p);epsilon=unitInterval(epsilon);if(cmp(p,Q(1n))===0)throw Error("rare mass <1 required");
 const a=div(sub(Q(1n),p),Q(2n)),mu=[a,a,p],exit=mul(epsilon,sub(Q(1n),p)),enter=mul(epsilon,p),stay=div(sub(Q(1n),enter),Q(2n)),P=[[stay,stay,enter],[stay,stay,enter],[div(exit,Q(2n)),div(exit,Q(2n)),sub(Q(1n),exit)]];
 return {p,epsilon,knownActualGap:epsilon,goodReturnGap:Q(1n),badEscape:exit,audit:finiteTraceAudit(P,mu,[0,1],Q(1n),exit),scope:"three-state reversible model; rare state can have arbitrarily small exit while good trace mixes in one step"};
}

export function spatialStaples(L,U,e,beta=1){
 if(L.dim!==3||!Array.isArray(U)||U.length!==L.edges||!Number.isSafeInteger(e)||e<0||e>=L.edges||!Number.isFinite(beta)||beta<=0)throw Error("invalid spatial staple data");
 const x=Math.floor(e/3),mu=e%3,rows=[];
 for(let nu=0;nu<3;nu++)if(nu!==mu)for(const y of [x,shift(L,x,nu,-1)]){
  const face=[y,Math.min(mu,nu),Math.max(mu,nu)],ids=plaquetteEdges(L,...face),i=ids.indexOf(e);if(i<0||new Set(ids).size!==4)throw Error("invalid incidence");
  let a=[1,0,0,0];for(let j=1;j<=3;j++){const k=(i+j)%4;a=qMul(a,k<2?U[ids[k]]:qConj(U[ids[k]]))}
  rows.push({face,ids,index:i,staple:i<2?qConj(a):a});
 }
 const h=[0,0,0,0];rows.forEach(r=>r.staple.forEach((v,i)=>h[i]+=beta*v));
 return {rows,neighbors:[...new Set(rows.flatMap(r=>r.ids.filter(j=>j!==e)))],h,H:Math.hypot(...h)};
}

export function spatialRepairAudit(shape=[4,4,4],target=0,delta=.5){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<4)||shape.reduce((a,b)=>a*b,1)>4096||!Number.isFinite(delta)||delta<=0||delta>1)throw Error("numeric repair diagnostic budget");
 const L=lattice(shape),r=rng(317),U=field(L,r),before=spatialStaples(L,U,target),traceError=Math.max(...before.rows.map(row=>Math.abs(qDot(U[target],row.staple)-plaquette(L,U,...row.face)[0])));
 const repaired=[...U];before.neighbors.forEach((e,i)=>{const a=delta/8,n=[0,0,0];n[i%3]=(i%2?1:-1)*Math.sin(a);repaired[e]=[Math.cos(a),...n]});
 const after=spatialStaples(L,repaired,target),threshold=4*(1-delta*delta/2),g=Array.from({length:L.sites},()=>haar(r)),rotated=spatialStaples(L,gaugeTransform(L,repaired,g),target),oneLinkDefects=before.rows.map(row=>{const f=[...U];f[target]=row.staple;return Math.abs(1-plaquette(L,f,...row.face)[0])});
 return {shape,target,delta,neighbors:before.neighbors.length,traceError,repairedMagnitude:after.H,threshold,repairPassed:after.H>threshold,gaugeMagnitudeError:Math.abs(after.H-rotated.H),maximumRepairedFaceDefect:Math.max(...oneLinkDefects),scope:"floating point spatial staple geometry and deterministic repair diagnostic"};
}
