import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {lattice,shift,plaquetteEdges,qMul,qConj,qDot} from "./lattice.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nonnegative(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative rational required");return x}

export function positive(x){x=rat(x);if(x[0]<=0n)throw Error("positive rational required");return x}

export function unit(x){x=nonnegative(x);if(cmp(x,Q(1n))>0)throw Error("unit interval required");return x}

export function integer(n,lo=0n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt integer");return n}

export function ceilQ(x){x=nonnegative(x);return (x[0]+x[1]-1n)/x[1]}

export function floorQ(x){x=nonnegative(x);return x[0]/x[1]}

export function maxBig(a,b){return a>b?a:b}

export function dyadic(k){integer(k);return Q(1n,1n<<(k>256n?256n:k))}

export function expUpperNegative(x){x=nonnegative(x);return min(div(Q(1n),add(Q(1n),x)),dyadic(floorQ(x)))}

export function spatialGeometry(shape){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<2)||shape.reduce((a,b)=>a*b,1)>4096)throw Error("finite 3D geometry budget");
 const L=lattice(shape),faces=[];
 for(let x=0;x<L.sites;x++)for(let mu=0;mu<3;mu++)for(let nu=mu+1;nu<3;nu++)faces.push({x,mu,nu,ids:plaquetteEdges(L,x,mu,nu)});
 const counts=Array(L.edges).fill(0);for(const p of faces){if(new Set(p.ids).size!==4)throw Error("degenerate plaquette");for(const e of p.ids)counts[e]++}
 if(counts.some(n=>n!==4))throw Error("spatial incidence invariant");
 return {L,faces,counts}
}

export function verifyField(G,U){if(!Array.isArray(U)||U.length!==G.L.edges||U.some(q=>!Array.isArray(q)||q.length!==4||q.some(x=>!Number.isFinite(x))||Math.abs(qDot(q,q)-1)>1e-8))throw Error("unit quaternion link field required")}

export function plaquetteValue(ids,U,replace=-1,value=null){
 let p=[1,0,0,0];for(let j=0;j<4;j++){const v=j===replace?value:U[ids[j]];p=qMul(p,j<2?v:qConj(v))}return p[0]
}

export function spatialAction(G,U){verifyField(G,U);return G.faces.reduce((s,p)=>s+1-plaquetteValue(p.ids,U),0)}

export function force(G,U){
 verifyField(G,U);const g=U.map(()=>[0,0,0]),axes=[[0,1,0,0],[0,0,1,0],[0,0,0,1]];
 for(const p of G.faces)for(let j=0;j<4;j++)for(let k=0;k<3;k++)g[p.ids[j]][k]+=plaquetteValue(p.ids,U,j,qMul(U[p.ids[j]],axes[k]));
 return g
}

export function expImag(v,h){
 const n=Math.hypot(...v),a=h*n;if(!n)return [1,0,0,0];const r=Math.sin(a)/n;return [Math.cos(a),...v.map(x=>r*x)]
}

export function flowStep(G,U,h){
 if(!Number.isFinite(h)||Math.abs(h)>1/16)throw Error("signed step magnitude <=1/16 required");
 const g=force(G,U),out=U.map((u,i)=>qMul(u,expImag(g[i],h))),before=spatialAction(G,U),after=spatialAction(G,out),grad2=g.reduce((s,v)=>s+v.reduce((r,x)=>r+x*x,0),0),bound=before-h*(1-8*h)*grad2;
 if(h>=0&&after>bound+1e-8*Math.max(1,G.faces.length))throw Error("numerical descent check failed");
 return {U:out,before,after,gradientSquared:grad2,analyticDescentUpper:h>=0?bound:null}
}

export function flow(G,U,s,steps){
 if(!Number.isFinite(s)||!Number.isSafeInteger(steps)||steps<1||steps>8192||Math.abs(s/steps)>1/16)throw Error("finite flow diagnostic budget");
 verifyField(G,U);let W=U,initial=spatialAction(G,U),last=initial,gradIntegral=0;
 for(let j=0;j<steps;j++){const r=flowStep(G,W,s/steps);W=r.U;last=r.after;gradIntegral+=Math.abs(s/steps)*r.gradientSquared}
 return {U:W,initialAction:initial,finalAction:last,gradientIntegral:gradIntegral,s,steps,scope:"floating-point product Lie-Euler approximation; not an exact integration or continuum simulation"}
}

export function stepCertificate(h){h=nonnegative(h);if(cmp(h,Q(1n,8n))>0)throw Error("descent step must be <=1/8");return {h,hessianNormUpper:Q(16n),forcePerLinkUpper:Q(4n),descentCoefficient:mul(h,sub(Q(1n),mul(Q(8n),h))),strictDescent:h[0]>0n&&cmp(h,Q(1n,8n))<0}}

export function locality(s,R){
 s=nonnegative(s);integer(R);const k=R+1n,large=cmp(Q(k),mul(Q(72n),s))>=0,e=ceilQ(mul(Q(8n),s)),exponent=k-1n-e;
 const upper=s[0]===0n?Q(0n):large&&exponent>0n?dyadic(exponent):Q(1n);
 return {s,R,firstPossiblePathLength:k,exponentialPrefactorDyadicExponent:e,largeDistanceCondition:large,decayExponent:exponent,normalizedGeodesicErrorUpper:upper,scope:"actual finite-volume flow, or its fixed-lattice thermodynamic local limit; compare equal initial links within incidence-graph radius R; normalized by pi"}
}

export function requiredRadius(s,target=40n){
 s=nonnegative(s);integer(target,1n);const k=maxBig(1n,maxBig(ceilQ(mul(Q(72n),s)),ceilQ(mul(Q(8n),s))+target+1n)),c=locality(s,k-1n);
 return {s,target,R:k-1n,certificate:c,physicalDiffusiveLocalityCertified:false}
}

export function verifyLocality(s,R,c){try{return serialize(c)===serialize(locality(s,R))}catch{return false}}

export function heatTail(s,R){
 s=nonnegative(s);integer(R,1n);
 const e=s[0]===0n?null:min(div(Q(R*R),mul(Q(8n),s)),Q(R,2n)),upper=e===null?Q(0n):min(Q(1n),mul(Q(6n),expUpperNegative(e)));
 return {s,R,exponent:e,tailUpper:upper,scope:"exact scalar lattice heat kernel on Z^3, or periodic projection using lifted distance; applies to linearized curvature, not full nonlinear Wilson flow"}
}

export function physicalHeat(a,t,r){
 a=positive(a);t=positive(t);r=positive(r);const s=div(t,pow(a,2)),R=ceilQ(div(r,a)),c=heatTail(s,R);
 return {a,t,r,flowTimeLattice:s,radiusLinks:R,heat:c,nonlinearLocality:requiredRadius(s,40n),physicalLinearizedExponentLower:min(div(pow(r,2),mul(Q(8n),t)),div(r,mul(Q(2n),a))),nonlinearDiffusiveLocalityCertified:false,continuumCertified:false}
}

export function curl(G,u){return G.faces.map(p=>u[p.ids[0]]+u[p.ids[1]]-u[p.ids[2]]-u[p.ids[3]])}

export function curlAdjoint(G,f){const out=Array(G.L.edges).fill(0);for(let i=0;i<G.faces.length;i++)for(let j=0;j<4;j++)out[G.faces[i].ids[j]]+=(j<2?1:-1)*f[i];return out}

export function faceLaplacian(G,f){
 const L=G.L,out=[];for(let i=0;i<G.faces.length;i++){const p=G.faces[i],k=i%3;let v=6*f[i];for(let mu=0;mu<3;mu++)v-=f[3*shift(L,p.x,mu)+k]+f[3*shift(L,p.x,mu,-1)+k];out.push(v)}return out
}

export function linearAudit(shape){
 const G=spatialGeometry(shape),u=Array.from({length:G.L.edges},(_,i)=>(i*17%23)-11),B=curl(G,u),lhs=curl(G,curlAdjoint(G,B)),rhs=faceLaplacian(G,B),verified=lhs.every((x,i)=>x===rhs[i]);
 if(!verified)throw Error("exact lattice curl heat identity failed");
 const e=1e-7,W=u.map(x=>[Math.cos(e*x),Math.sin(e*x),0,0]),g=force(G,W),D=curlAdjoint(G,B),error=Math.max(...g.map((v,i)=>Math.abs(v[0]/e+D[i])));
 if(error>1e-6)throw Error("linearization diagnostic failed");
 return {shape,links:G.L.edges,faces:G.faces.length,integerIdentityVerified:verified,linearizationDiagnosticMaxError:error}
}

export function filteredTail(a,n0,n,E,earlierNormUpper,currentNormLower){
 a=positive(a);integer(n0);integer(n,n0);E=positive(E);earlierNormUpper=nonnegative(earlierNormUpper);currentNormLower=positive(currentNormLower);
 if(cmp(currentNormLower,earlierNormUpper)>0)throw Error("inconsistent squared norm bounds");
 const duration=mul(a,Q(n-n0)),factor=expUpperNegative(mul(Q(2n),mul(duration,E))),tail=mul(earlierNormUpper,factor);
 return {a,n0,n,E,earlierNormUpper,currentNormLower,duration,absoluteSquaredTailUpper:tail,relativeSquaredTailUpper:min(Q(1n),div(tail,currentNormLower)),conditionalOnActualMomentBounds:true,continuumCertified:false,scope:"actual positive transfer: f_n=P^n f, high-energy tail estimated from norm at earlier positive time; bare equal-time norm not required"}
}

export function verifyFiltered(a,n0,n,E,M,g,c){try{return serialize(c)===serialize(filteredTail(a,n0,n,E,M,g))}catch{return false}}

export function overlap(r,t,E){
 r=unit(r);t=positive(t);E=positive(E);const high=expUpperNegative(mul(t,E)),mass=max(Q(0n),div(sub(r,high),sub(Q(1n),high)));
 return {r,t,E,highEnergyTransferUpper:high,lowEnergyMassLower:mass,nonzeroBandConditional:mass[0]>0n,conditionalOnActualNormalizedMomentLower:true,physicalGapCertified:false}
}

export function tightness(loss,t,E){
 loss=unit(loss);t=positive(t);E=positive(E);const high=expUpperNegative(mul(t,E));
 return {loss,t,E,highEnergyMassUpper:min(Q(1n),div(loss,sub(Q(1n),high))),conditionalOnActualNormalizedMomentDeficitUpper:true,continuumCertified:false}
}

export function finiteFilterAudit(ratios,weights,n0,n,r0){
 if(!Array.isArray(ratios)||!Array.isArray(weights)||ratios.length!==weights.length||ratios.length<1||ratios.length>32||!Number.isSafeInteger(n0)||!Number.isSafeInteger(n)||n0<0||n<n0||n>256)throw Error("finite diagnostic budget");
 ratios=ratios.map(unit);weights=weights.map(nonnegative);r0=positive(r0);if(cmp(r0,Q(1n))>=0)throw Error("cutoff ratio <1");
 const sum=xs=>xs.reduce(add,Q(0n)),moment=k=>sum(weights.map((w,i)=>mul(w,pow(ratios[i],k)))),M=moment(2*n0),g=moment(2*n),tail=sum(weights.map((w,i)=>cmp(ratios[i],r0)<=0?mul(w,pow(ratios[i],2*n)):Q(0n))),bound=mul(M,pow(r0,2*(n-n0)));
 if(!g[0]||cmp(tail,bound)>0)throw Error("finite filter comparison failed");
 return {M,g,tail,bound,normalizedNextMoment:div(moment(2*n+1),g),timeShiftedMoment:moment(2*n+1),verified:true,scope:"finite diagonal positive transfer toy, not Wilson spectrum"}
}
