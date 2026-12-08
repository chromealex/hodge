import {Q,add,sub,mul,div,cmp,pow,neg,min,max,abs,sqrtUpper,serialize} from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
import {lattice,plaquetteEdges} from "./lattice.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive required");return x}

export function unit(x){x=nn(x);if(cmp(x,Q(1n))>0)throw Error("unit interval required");return x}

export function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("positive count required");return x}

export function ceilQ(x){x=nn(x);return (x[0]+x[1]-1n)/x[1]}

export function ceilLog2(n){count(n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

export function shapeCheck(s){if(!Array.isArray(s)||s.length!==3||s.some(n=>typeof n!=="bigint"||n<2n))throw Error("three BigInt extents >=2 required");return [...s]}

export function energyBits(a,E,B=1n){return ceilQ(mul(Q(2n*count(B)),mul(pos(a),nn(E))))}

export function dyadicUpper(k){if(typeof k!=="bigint"||k<0n)throw Error("nonnegative dyadic exponent");return Q(1n,1n<<(k>4096n?4096n:k))}

export function capBudget(beta,delta2,a,E,B=1n,bits=64){
 beta=pos(beta);delta2=nn(delta2);if(!Number.isSafeInteger(bits)||bits<8||bits>128)throw Error("sqrt precision 8..128");
 const scale=add(Q(1n),mul(Q(6n),beta)),radicand=pow(mul(scale,delta2),3),cap=cmp(delta2,Q(1n))>0?Q(1n):min(Q(1n),mul(Q(16n),sqrtUpper(radicand,bits))),k=energyBits(a,E,B);
 const upper=!cap[0]?Q(0n):k<=4096n?min(Q(1n),mul(cap,Q(1n<<k))):Q(1n);
 return {beta,delta2,a,E,B,bits,scale,conditionalCapUpper:cap,energyAmplificationBits:k,spectralMassUpper:upper,actualWilsonBound:true,fullYangMillsGapCertified:false,scope:"specified raw spatial plaquette; no assumption on exterior and no flowed-field claim"};
}

export function roughness(beta,m,a,E,B=1n){
 beta=pos(beta);count(m);const scale=add(Q(1n),mul(Q(6n),beta)),delta2=div(Q(1n),mul(Q(64n),scale)),k=(m+1n)/2n,rate=5n*k-m,eb=energyBits(a,E,B),net=rate>eb?rate-eb:0n,p=dyadicUpper(net),threshold=div(Q(m),mul(Q(256n),scale));
 return {beta,m,a,E,B,deltaSquared:delta2,individualCapUpper:Q(1n,32n),requiredSmallFaces:k,rawDyadicRate:rate,energyAmplificationBits:eb,netDyadicRate:net,actionThreshold:threshold,spectralLowActionMassUpper:p,meanActionLower:mul(threshold,sub(Q(1n),p)),actualWilsonBound:true,fullYangMillsGapCertified:false,scope:"fixed pairwise link-disjoint spatial plaquettes; geometrical disjointness, not statistical independence"};
}

export function verifyRoughness(b,m,a,E,B,c){try{return serialize(c)===serialize(roughness(b,m,a,E,B))}catch{return false}}

export function packing(shape){shape=shapeCheck(shape);const V=shape.reduce((a,b)=>a*b,1n),m=(shape[0]/2n)*(shape[1]/2n)*shape[2];return {shape,V,m,spatialPlaquettes:3n*V,fraction:Q(m,3n*V),scope:"nonwrapping disjoint 01 faces at even base coordinates, all layers in direction 2"}}

export function packedRoughness(beta,shape,a,E,B=1n){const g=packing(shape),c=roughness(beta,g.m,a,E,B);return {geometry:g,...c,fullActionDensityThreshold:div(c.actionThreshold,Q(g.spatialPlaquettes)),fullActionLowerTailUpper:c.spectralLowActionMassUpper}}

export function geometryAudit(shape){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<2)||shape.reduce((a,b)=>a*b,1)>4096)throw Error("finite geometry budget");
 const L=lattice(shape),seen=new Set();let m=0;
 for(let x=0;x<L.sites;x++){const i=x%shape[0],j=Math.floor(x/shape[0])%shape[1];if(i%2||j%2||i+1>=shape[0]||j+1>=shape[1])continue;
 for(const e of plaquetteEdges(L,x,0,1)){if(seen.has(e))throw Error("shared pivot");seen.add(e)}m++}
 if(BigInt(m)!==packing(shape.map(BigInt)).m||seen.size!==4*m)throw Error("packing mismatch");
 return {shape,m,distinctLinks:seen.size,verified:true};
}

export function reconstruction(beta,m,a,E,K=24){
 beta=pos(beta);count(m);a=pos(a);E=nn(E);if(cmp(beta,Q(8n))<0)throw Error("beta>=8 for this window certificate");
 const l2=logBounds(Q(2n),K)[0],k=ceilQ(div(mul(Q(2n),beta),l2)),h=ceilLog2(ceilQ(mul(Q(4n*m),beta))),n=k<=4096n?1n+(h<<k):null,
 eps=!E[0]?Q(0n):n===null?Q(1n):min(Q(1n),mul(mul(Q(4n,3n),mul(a,E)),Q(1n<<k)));
 return {beta,m,a,E,K,dampingDyadicExponent:k,requiredDampingBits:h,halfWindow:n,halfWindowSymbolic:{onePlus:true,coefficient:h,dyadicExponent:k},endpointCorrelationUpper:Q(1n,2n),residualSquaredUpper:eps,actualStage35Bound:true,fullYangMillsGapCertified:false,scope:"one fixed plaquette-independent color of eliminated spatial links; retain all temporal links and other spatial links over [-n,1+n]"};
}

export function observableBudget(epsilon,M,bits=64){
 epsilon=unit(epsilon);M=nn(M);if(!Number.isSafeInteger(bits)||bits<8||bits>128)throw Error("sqrt precision 8..128");
 const root=sqrtUpper(epsilon,bits),tv=min(Q(1n),add(root,div(epsilon,Q(2n))));
 return {epsilon,M,bits,retainedSquaredNormLower:sub(Q(1n),epsilon),conditionalPathLawTVUpper:tv,unnormalizedProjectedMatrixElementErrorUpper:min(mul(Q(2n),M),mul(Q(2n),mul(M,root))),conditionalMultiplicationOperatorErrorUpper:min(mul(Q(2n),M),mul(Q(4n),mul(M,root))),scope:"all states in a band with squared path residual <=epsilon; matrix elements of bounded multiplication observables only, not a closed effective Hamiltonian"};
}

export function integratedPlan(beta,m,a,E,M=Q(1n),K=24){const w=reconstruction(beta,m,a,E,K);return {window:w,observables:observableBudget(w.residualSquaredUpper,M),fullYangMillsGapCertified:false,continuumCertified:false}}

export function verifyPlan(beta,m,a,E,M,c){try{return serialize(c)===serialize(integratedPlan(beta,m,a,E,M,c.window.K))}catch{return false}}

export function finiteAudit(){
 // Four outcomes, two retained cells; normalized signed f,g under uniform law.
 const f=[Q(6n,5n),Q(8n,5n),Q(0n),Q(0n)],g=[Q(0n),Q(0n),Q(-6n,5n),Q(-8n,5n)],A=[Q(-1n),Q(1n),Q(1n,2n),Q(-1n,2n)];
 const avg=x=>div(x.reduce(add,Q(0n)),Q(4n)),P=x=>x.map((_,i)=>div(add(x[i-i%2],x[i-i%2+1]),Q(2n))),sq=x=>x.map(v=>pow(v,2)),diff=(x,y)=>x.map((v,i)=>sub(v,y[i])),inner=(x,a,y)=>avg(x.map((v,i)=>mul(v,mul(a[i],y[i])))),u=P(f),v=P(g),At=P(A),eps=avg(sq(diff(f,u))),b=observableBudget(eps,Q(1n)),tv=div(avg(diff(sq(f),P(sq(f))).map(abs)),Q(2n)),matrix=abs(sub(inner(f,A,f),inner(u,At,u))),op=abs(sub(inner(f,A,f),inner(f,At,f)));
 if(cmp(avg(sq(f)),Q(1n))||cmp(avg(sq(g)),Q(1n))||cmp(avg(sq(diff(g,v))),eps)||cmp(inner(u,A,u),inner(u,At,u))||cmp(tv,b.conditionalPathLawTVUpper)>0||cmp(matrix,b.unnormalizedProjectedMatrixElementErrorUpper)>0||cmp(op,b.conditionalMultiplicationOperatorErrorUpper)>0)throw Error("finite conditional expectation audit");
 return {eps,tv,matrix,op,bounds:b,verified:true,scope:"exact rational four-outcome diagnostic, not Wilson spectrum"};
}
