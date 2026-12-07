import { Q, add, sub, mul, div, cmp, pow, neg, min, max, isqrt, sqrtUpper, serialize } from "./two-plaquettes.mjs";
import {lattice,plaquetteEdges} from "./lattice.mjs";
import {psd} from "./physical-spectrum.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function positive(x){const r=rat(x);if(r[0]<=0n)throw Error("positive rational required");return r}

export function nonnegative(x){const r=rat(x);if(r[0]<0n)throw Error("nonnegative rational required");return r}

export function integer(n,lo=0n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt integer");return n}

export function precision(bits){if(!Number.isSafeInteger(bits)||bits<16||bits>256)throw Error("precision 16..256 required")}

export function sqrtLo(x,bits=64){x=nonnegative(x);precision(bits);const a=isqrt(x[0]),b=isqrt(x[1]);if(a*a===x[0]&&b*b===x[1])return Q(a,b);const D=1n<<BigInt(bits);return Q(isqrt(x[0]*D*D/x[1]),D)}

export function sqrtHi(x,bits=64){x=nonnegative(x);precision(bits);const a=isqrt(x[0]),b=isqrt(x[1]);if(a*a===x[0]&&b*b===x[1])return Q(a,b);return sqrtUpper(x,bits)}

export function pairBudget(beta,n=1n,bits=64){
 beta=nonnegative(beta);integer(n);precision(bits);const root=sqrtLo(Q(12n),bits),B=mul(Q(n),beta),r=min(Q(1n),div(B,root));
 return {beta,n,bits,sqrt12Lower:root,localTiltGapLower:Q(3n),ambientScoreCovarianceUpper:Q(1n,4n),scoreCoefficientNormUpper:B,lipschitzContractionUpper:div(B,root),conditionalMaximalCorrelationUpper:r,scope:"actual two-link conditional law with all other raw links fixed; each term linear in either quaternion and mixed derivative coefficient bounded by beta"};
}

export function tensorization(beta,kind="auxiliary",bits=64){
 beta=nonnegative(beta);precision(bits);if(!["auxiliary","spatial","wilson4d"].includes(kind))throw Error("unknown geometry kind");
 const degree=kind==="auxiliary"?14n:kind==="spatial"?12n:18n,p=pairBudget(beta,1n,bits),alpha=mul(Q(degree),p.lipschitzContractionUpper),base={beta,kind,bits,degree,pair:p,exactSufficientConditionSquared:cmp(mul(Q(degree*degree),pow(beta,2)),Q(12n))<0,rowUpper:alpha,collectiveCertified:false,physicalGapCertified:false,continuumCertified:false};
 if(cmp(alpha,Q(1n))>=0)return {...base,certified:false,reason:"conditional pair-correlation row bound not strictly below one"};
 const gap=sub(Q(1n),alpha),A=div(Q(1n),gap);
 return {...base,certified:true,collectiveCertified:true,heatBathGapLower:gap,approxTensorizationUpper:A,diffusionPoincareUpper:div(A,Q(3n)),linearScoreCovarianceUpper:div(A,Q(4n)),scope:"actual finite Gibbs measure; uniform in compatible volumes and fixed exteriors, no weak-coupling extrapolation"};
}

export function verifyTensorization(beta,kind,c){try{return serialize(c)===serialize(tensorization(beta,kind,c.bits))}catch{return false}}

export function physicalCertificate(beta,a=Q(1n),bits=64){
 beta=positive(beta);a=positive(a);const t=tensorization(beta,"auxiliary",bits),base={beta,a,bits,tensorization:t,continuumCertified:false,weakCouplingGapCertified:false};
 if(!t.certified)return {...base,certified:false,volumeUniformLatticeGapCertified:false,reason:t.reason};
 const x=t.pair.lipschitzContractionUpper,s=mul(x,t.approxTensorizationUpper),ratio=div(s,add(Q(1n),s)),gap=sub(Q(1n),ratio);
 return {...base,certified:true,volumeUniformLatticeGapCertified:true,cyclicPoincareUpper:t.diffusionPoincareUpper,transitionScoreUpper:t.linearScoreCovarianceUpper,susceptibilityParameterUpper:s,excitedRatioUpper:ratio,dimensionlessGapRationalLower:gap,physicalGapRationalLower:div(gap,a),analyticGapLower:"log(1+1/s)/a",scope:"actual pure SU(2) physical transfer on finite spatial tori, extents >=2, uniform in spatial volume; Stage 26 temporal susceptibility"};
}

export function verifyPhysical(beta,a,c){try{return serialize(c)===serialize(physicalCertificate(beta,a,c.bits))}catch{return false}}

export function endpointWitness(den=10000n,bits=64){
 integer(den,1n);precision(bits);const root=sqrtLo(Q(12n),bits),p=(root[0]*den-1n)/(14n*root[1]);
 const lower=Q(p,den),upper=Q(p+1n,den),a=tensorization(lower,"auxiliary",bits),b=tensorization(upper,"auxiliary",bits);
 if(!a.certified||b.certified)throw Error("endpoint witness invariant");
 return {den,bits,strictEndpointFormula:"sqrt(12)/14 = sqrt(3)/7",provedGridPoint:lower,nextGridPoint:upper,proved:a,notCertified:b};
}

export function geometryAudit(shape,kind="auxiliary",N=3,open=false){
 if(!["auxiliary","spatial","wilson4d"].includes(kind)||typeof open!=="boolean"||!Array.isArray(shape)||shape.length!==(kind==="wilson4d"?4:3)||shape.some(n=>!Number.isSafeInteger(n)||n<2)||shape.reduce((a,b)=>a*b,1)>4096)throw Error("geometry audit budget");
 if(kind==="auxiliary"&&(!Number.isSafeInteger(N)||N<(open?1:3)||N>32))throw Error("time extent budget");
 const L=lattice(shape),nt=kind==="auxiliary"?N:1,M=L.edges*nt;if(M>65536)throw Error("link budget");
 const rows=Array.from({length:M},()=>new Map()),inc=Array(M).fill(0),addTerm=ids=>{if(new Set(ids).size!==ids.length)throw Error("repeated link in term");for(const i of ids){inc[i]++;for(const j of ids)if(i!==j)rows[i].set(j,(rows[i].get(j)||0)+1)}};
 let faces=0,bonds=0;
 for(let t=0;t<nt;t++)for(let x=0;x<L.sites;x++)for(let mu=0;mu<L.dim;mu++)for(let nu=mu+1;nu<L.dim;nu++){addTerm(plaquetteEdges(L,x,mu,nu).map(e=>t*L.edges+e));faces++}
 if(kind==="auxiliary")for(let t=0;t<(open?N-1:N);t++)for(let e=0;e<L.edges;e++){addTerm([t*L.edges+e,((t+1)%N)*L.edges+e]);bonds++}
 const sums=rows.map(r=>[...r.values()].reduce((a,b)=>a+b,0)),maxRow=sums.reduce((a,b)=>Math.max(a,b),0),bound=kind==="auxiliary"?14:kind==="spatial"?12:18;
 if(maxRow>bound||!open&&maxRow!==bound||rows.some((r,i)=>[...r].some(([j,n])=>rows[j].get(i)!==n)))throw Error("incidence invariant");
 return {kind,shape:[...shape],N:nt,open,variables:M,faces,bonds,maximumIncidences:inc.reduce((a,b)=>Math.max(a,b),0),minimumRow:sums.reduce((a,b)=>Math.min(a,b),Infinity),maximumRow:maxRow,maximumDistinctNeighbors:rows.reduce((a,r)=>Math.max(a,r.size),0),verified:true,scope:"unweighted row majorant; fixed starting or half-weight final slice can only decrease mixed incidences"};
}

export function sum(v){return v.reduce(add,Q(0n))}

export function eye(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Q(i===j?1n:0n)))}

export function mm(A,B){return A.map(row=>B[0].map((_,j)=>sum(row.map((v,i)=>mul(v,B[i][j])))))}

export function plus(A,B){return A.map((r,i)=>r.map((v,j)=>add(v,B[i][j])))}

export function minus(A,B){return A.map((r,i)=>r.map((v,j)=>sub(v,B[i][j])))}

export function times(A,s){return A.map(r=>r.map(v=>mul(v,s)))}

export function weighted(A,mu){return A.map((r,i)=>r.map(v=>mul(mu[i],v)))}

export function binaryCorrelationSquared(a,b,c,d){
 [a,b,c,d]=[a,b,c,d].map(positive);return div(pow(sub(mul(a,d),mul(b,c)),2),mul(mul(add(a,b),add(c,d)),mul(add(a,c),add(b,d))))
}

export function finiteAudit(weights,bits=64){
 precision(bits);
 if(!Array.isArray(weights)||weights.length<4||weights.length>32||(weights.length&(weights.length-1))!==0)throw Error("positive binary law, 2..5 coordinates required");
 const n=Math.log2(weights.length),N=weights.length,w=weights.map(positive),Z=sum(w),mu=w.map(v=>div(v,Z)),I=eye(N),Qm=[],corr=Array.from({length:n},()=>Array(n).fill(Q(0n))),rows=Array(n).fill(Q(0n)),pairChecks=[];
 for(let i=0;i<n;i++){const E=I.map((row,x)=>row.map((_,y)=>(x&~(1<<i))===(y&~(1<<i))?div(w[y],add(w[x&~(1<<i)],w[(x&~(1<<i))|(1<<i)])):Q(0n)));Qm.push(minus(I,E))}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  const mask=(1<<i)|(1<<j);let r2=Q(0n);for(let x=0;x<N;x++)if((x&mask)===0)r2=max(r2,binaryCorrelationSquared(w[x],w[x|(1<<j)],w[x|(1<<i)],w[x|mask]));
  const r=min(Q(1n),sqrtHi(r2,bits));corr[i][j]=corr[j][i]=r;rows[i]=add(rows[i],r);rows[j]=add(rows[j],r);
  const S=plus(Qm[i],Qm[j]),cross=plus(mm(Qm[i],Qm[j]),mm(Qm[j],Qm[i])),ok=psd(weighted(plus(cross,times(S,r)),mu));if(!ok)throw Error("conditional anticommutator inequality failed");
  pairChecks.push({i,j,correlationSquaredUpper:r2,correlationUpper:r,verified:ok});
 }
 const alpha=rows.reduce(max,Q(0n)),L=Qm.reduce(plus),centered=I.map((r,i)=>r.map((v,j)=>sub(v,mu[j]))),gap=max(Q(0n),sub(Q(1n),alpha)),bochner=psd(weighted(minus(mm(L,L),times(L,sub(Q(1n),alpha))),mu)),gapVerified=psd(weighted(minus(L,times(centered,gap)),mu));
 if(!bochner||!gapVerified)throw Error("global heat-bath form comparison failed");
 return {n,mu,corr,rows,alpha,pairChecks,heatBathGenerator:L,bochnerVerified:bochner,gapVerified,certified:gap[0]>0n,gapLower:gap,tensorizationUpper:gap[0]?div(Q(1n),gap):null,scope:"exact rational finite binary law; tests all observables of this law, not an SU(2) integration"};
}

export function binaryChain(n,w){
 if(!Number.isSafeInteger(n)||n<2||n>5)throw Error("binary chain length 2..5");w=positive(w);
 return finiteAudit(Array.from({length:1<<n},(_,x)=>{let r=Q(1n);for(let j=1;j<n;j++)if(((x>>j)&1)===((x>>(j-1))&1))r=mul(r,w);return r}))
}

export function heatBathObstruction(w){
 w=positive(w);const c=finiteAudit([w,Q(1n),Q(1n),w]);return {weight:w,correlation:c.corr[0][1],bound:c.gapLower,audit:c,scope:"two binary variables with strong alignment; local single-coordinate mixing does not imply a uniform global gap"}
}
