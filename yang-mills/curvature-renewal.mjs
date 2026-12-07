import {Q,add,sub,mul,div,cmp,pow,neg,min,max,sqrtUpper,serialize} from "./two-plaquettes.mjs";
import {lattice,shift,plaquetteEdges} from "./lattice.mjs";
import {qmul,qconj,basisQuat,diagnosticField} from "./vacuum-renormalization.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative rational required");return x}

export function count(n,lo=1n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt count");return n}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function unit(x){x=nn(x);if(cmp(x,Q(1n))>0)throw Error("unit interval required");return x}

export function params(){return {weightedForce:Q(6n),weightedGradient:Q(28n),cubic:Q(12n),quartic:Q(300n),energyWeightLoss:Q(67n),scaleWeight:Q(64n),windowDuration:Q(240n),weightBroadening:Q(125n),windowDecayUpper:Q(1n,4096n),katoEnergyDenominator:Q(36000000n)}}

export function sourceBudget(ell,bad,low,cubic,quartic){
 count(ell);bad=unit(bad);low=nn(low);cubic=nn(cubic);quartic=nn(quartic);
 const gamma=Q(1n,ell*ell),theta=Q(1n,64n*ell),source=add(add(mul(div(gamma,Q(8n)),bad),mul(div(gamma,Q(12n)),low)),add(cubic,mul(Q(25n),quartic))),linear=sub(div(gamma,Q(8n)),mul(Q(67n),pow(theta,2))),margin=sub(linear,source),certified=cmp(source,div(gamma,Q(20n)))<=0;
 return {ell,bad,low,cubic,quartic,gamma,theta,sourceUpper:source,sourceBudgetUpper:div(gamma,Q(20n)),linearDecayLower:linear,netDecayLower:margin,certified,uniformDecayLower:certified?div(gamma,Q(20n)):null,conditionalOnActualSourceRatios:true,physicalGapCertified:false,continuumCertified:false,scope:"ratios E_bad/E, low covariant spectral squared norm/E, weighted chord cubic/E and quartic/E, to hold through the specified flow window"};
}

export function verifySource(ell,bad,low,cubic,quartic,c){try{return serialize(c)===serialize(sourceBudget(ell,bad,low,cubic,quartic))}catch{return false}}

export function standardSource(ell){count(ell);const g=Q(1n,ell*ell);return [Q(0n),Q(1n,4n),div(g,Q(100n)),div(g,Q(2500n))]}

export function renewal(ell,eta,initial,ratios){
 count(ell);eta=unit(eta);initial=nn(initial);if(!Array.isArray(ratios)||ratios.length!==4)throw Error("four source ratios required");
 const p=params(),source=sourceBudget(ell,...ratios),required=div(pow(eta,2),mul(p.katoEnergyDenominator,Q(ell))),duration=mul(p.windowDuration,Q(ell*ell)),nextRequired=div(required,Q(8n)),certified=source.certified&&cmp(initial,required)<=0;
 const after=certified?mul(initial,p.windowDecayUpper):null,next=certified?mul(p.weightBroadening,after):null;
 if(certified&&cmp(next,nextRequired)>0)throw Error("renewal arithmetic");
 return {ell,eta,initial,source,required,duration,certified,afterUpper:after,nextEnergyUpper:next,nextRequired,nextEta:div(eta,Q(2n)),growthCostUpper:mul(p.windowDuration,eta),conditionalOnActualSourceRatios:true,fullPhysicalFlowCertified:false,continuumCertified:false,scope:"all-base uniform energy renewal for the actual trajectory; no restart of the Wilson law"};
}

export function schedule(ell0,eta0,initial,ratios){
 count(ell0);eta0=unit(eta0);initial=nn(initial);if(!Array.isArray(ratios)||!ratios.length||ratios.length>128)throw Error("1..128 windows");
 const rows=[];let ell=ell0,eta=eta0,E=initial,time=Q(0n),cost=Q(0n),ok=true;
 for(const r of ratios){const c=renewal(ell,eta,E,r);rows.push(c);if(!c.certified){ok=false;break}time=add(time,c.duration);cost=add(cost,c.growthCostUpper);ell*=2n;eta=c.nextEta;E=c.nextEnergyUpper}
 return {ell0,eta0,initial,rows,certified:ok,totalTime:time,totalCostUpper:cost,nextScale:ell,nextEnergyUpper:E,conditionalOnActualSourceRatios:true,actualQuantumSourceControlCertified:false,fullPhysicalFlowCertified:false,physicalGapCertified:false,continuumCertified:false};
}

export function verifySchedule(ell,eta,E,ratios,c){try{return serialize(c)===serialize(schedule(ell,eta,E,ratios))}catch{return false}}

export function physicalPlan(a,ell,eta,initial,ratios){
 a=rat(a);if(a[0]<=0n)throw Error("positive spacing required");const c=schedule(ell,eta,initial,ratios);
 return {a,certificate:c,physicalDuration:mul(pow(a,2),c.totalTime),nextPhysicalScale:mul(a,Q(c.nextScale)),conditionalOnActualSourceRatios:true,continuumCertified:false}
}

export function qa(a,b){return a.map((v,i)=>add(v,b[i]))}

export function qs(a,b){return a.map((v,i)=>sub(v,b[i]))}

export function scale(a,s){return a.map(v=>mul(v,s))}

export function z4(){return Array(4).fill(Q(0n))}

export function dot(a,b){return sum(a.map((x,i)=>mul(x,b[i])))}

export function n2(a){return dot(a,a)}

export function equal(a,b){return a.every((x,i)=>cmp(x,b[i])===0)}

export function ad(u,x){return qmul(qmul(u,x),qconj(u))}

export function imag(x){return [Q(0n),...x.slice(1)]}

export function prod(xs){return xs.reduce(qmul,basisQuat(0))}

export function hol(L,U,x,mu,nu){return prod(plaquetteEdges(L,x,mu,nu).map((e,j)=>j<2?U[e]:qconj(U[e])))}

export function torus(shape,budget=512){if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<2)||shape.reduce((a,b)=>a*b,1)>budget)throw Error("finite 3D geometry budget");return lattice(shape)}

export function cube(L,U,x){
 const path=ds=>{let y=x,qs=[];for(const mu of ds){qs.push(U[3*y+mu]);y=shift(L,y,mu)}return prod(qs)},paths=[[0,1,2],[1,0,2],[1,2,0],[2,1,0],[2,0,1],[0,2,1]].map(path),faces=[hol(L,U,x,0,1),ad(U[3*x+1],hol(L,U,shift(L,x,1),0,2)),hol(L,U,x,1,2),qconj(ad(U[3*x+2],hol(L,U,shift(L,x,2),0,1))),qconj(hol(L,U,x,0,2)),qconj(ad(U[3*x],hol(L,U,shift(L,x,0),1,2)))];
 if(paths.some((p,i)=>!equal(qmul(p,qconj(paths[(i+1)%6])),faces[i]))||!equal(prod(faces),basisQuat(0)))throw Error("exact cube identity");
 const b=faces.map(imag).reduce(qa,z4()),delta2=faces.map(w=>mul(Q(2n),sub(Q(1n),w[0]))),bound=mul(Q(75n,2n),sum(delta2.map(t=>pow(t,2))));
 if(cmp(n2(b),bound)>0)throw Error("cube Bianchi remainder");
 return {b,bound,squaredResidual:n2(b),verified:true}
}

export function curvatureAudit(shape,flat=false,weighted=true){
 const L=torus(shape),U=flat?Array.from({length:L.edges},()=>basisQuat(0)):diagnosticField(L.edges),pairs=[[0,1],[0,2],[1,2]],H=pairs.map(([mu,nu])=>Array.from({length:L.sites},(_,x)=>hol(L,U,x,mu,nu))),B=H.map(f=>f.map(imag)),b=[B[2],B[1].map(x=>scale(x,Q(-1n))),B[0]];
 const D=(f,mu)=>f.map((w,x)=>qs(ad(U[3*x+mu],f[shift(L,x,mu)]),w)),Ds=(f,mu)=>f.map((w,x)=>{const y=shift(L,x,mu,-1);return qs(ad(qconj(U[3*y+mu]),f[y]),w)});
 function divergenceOf(b){const a=b.map((f,i)=>D(f,i));return a[0].map((w,x)=>qa(qa(w,a[1][x]),a[2][x]))}
 function curlCached(b){const a=Ds(b[1],2),c=Ds(b[2],1),d=Ds(b[2],0),e=Ds(b[0],2),f=Ds(b[0],1),g=Ds(b[1],0);return [a.map((w,x)=>qs(w,c[x])),d.map((w,x)=>qs(w,e[x])),f.map((w,x)=>qs(w,g[x]))]}
 const G=curlCached(b),direct=Array.from({length:L.edges},z4),inc=Array.from({length:L.edges},()=>[]);
 for(let o=0;o<3;o++)for(let x=0;x<L.sites;x++){const [mu,nu]=pairs[o],ids=plaquetteEdges(L,x,mu,nu),F=ids.map((e,j)=>j<2?U[e]:qconj(U[e]));for(let j=0;j<4;j++){inc[ids[j]].push(x);for(let k=1;k<=3;k++){const a=[...F],dq=qmul(basisQuat(k),U[ids[j]]);a[j]=j<2?dq:qconj(dq);direct[ids[j]][k]=sub(direct[ids[j]][k],prod(a)[0])}}}
 if(direct.some((w,e)=>!equal(w,G[e%3][Math.floor(e/3)])))throw Error("exact force/divergence identity");
 const dB=divergenceOf(b);let bianchi=Q(0n);
 for(let x=0;x<L.sites;x++){const c=cube(L,U,x);if(!equal(c.b,scale(dB[x],Q(-1n))))throw Error("covariant Bianchi sign");bianchi=add(bianchi,c.squaredResidual)}
 const theta=weighted?Q(1n,4n):Q(0n),distance=x=>shape.reduce((a,n,i)=>{const c=Math.floor(x/L.strides[i])%n;return Math.max(a,Math.min(c,n-c))},0),chi=Array.from({length:L.sites},(_,x)=>weighted?pow(Q(8n,9n),distance(x)):Q(1n)),w=chi.map(x=>pow(x,2)),z=b.map(f=>f.map((x,i)=>scale(x,chi[i]))),norm=fs=>sum(fs.flat().map(n2));
 for(let x=0;x<L.sites;x++)for(let mu=0;mu<3;mu++){const y=shift(L,x,mu);if(cmp(w[x],mul(Q(3n),w[y]))>0||cmp(w[y],mul(Q(3n),w[x]))>0||cmp(pow(sub(chi[x],chi[y]),2),mul(pow(theta,2),min(w[x],w[y])))>0)throw Error("weight hypothesis")}
 const K=sum(z.flatMap(f=>[0,1,2].map(mu=>sum(D(f,mu).map(n2))))),curl=norm(curlCached(z)),divergence=sum(divergenceOf(z).map(n2));let cross=Q(0n);
 for(let mu=0;mu<3;mu++)for(let nu=mu+1;nu<3;nu++){const a=Ds(D(z[nu],nu),mu),c=D(Ds(z[nu],mu),nu);cross=add(cross,mul(Q(2n),sum(z[mu].map((x,i)=>dot(x,qs(a[i],c[i]))))))}
 if(cmp(add(curl,divergence),add(K,cross)))throw Error("two-form covariant Hodge identity");
 const d2=H.map(f=>f.map(x=>mul(Q(2n),sub(Q(1n),x[0])))),E=sum(d2.flatMap(f=>f.map((d,x)=>mul(w[x],div(d,Q(2n)))))),C3=sum(d2.flatMap(f=>f.map((d,x)=>mul(w[x],mul(d,sqrtUpper(d)))))),C4=sum(d2.flatMap(f=>f.map((d,x)=>mul(w[x],pow(d,2))))),Dw=sum(direct.map((g,e)=>mul(inc[e].map(x=>w[x]).reduce(min),n2(g)))),bound=add(add(mul(Q(6n),Dw),mul(Q(28n),mul(pow(theta,2),E))),add(mul(Q(12n),C3),mul(Q(300n),C4)));
 if(cmp(neg(cross),mul(Q(12n),C3))>0||cmp(K,bound)>0)throw Error("weighted curvature form");
 return {shape,flat,weighted,faces:3*L.sites,cubes:L.sites,forceSquared:sum(direct.map(n2)),bianchiResidualSquared:bianchi,covariantGradient:K,curlSquared:curl,divergenceSquared:divergence,commutator:cross,weightedEnergy:E,weightedDissipation:Dw,cubicUpper:C3,quartic:C4,weightedFormUpper:bound,verified:true,scope:"exact rational quaternion identities and outward cubic upper; not a quantum ensemble computation"}
}

export function broadeningAudit(shape,r){
 const L=torus(shape,128);r=unit(r);if(!r[0])throw Error("positive radial weight required");
 const coords=x=>shape.map((n,j)=>Math.floor(x/L.strides[j])%n),dist=(x,y)=>coords(x).reduce((a,v,j)=>{const d=Math.abs(v-coords(y)[j]);return Math.max(a,Math.min(d,shape[j]-d))},0),S=k=>sum(Array.from({length:L.sites},(_,i)=>pow(r,BigInt(k*dist(i,0))))),s1=S(1),s3=S(3),energy=Array.from({length:L.sites},(_,i)=>Q(BigInt(i%7),3n)),wide=energy.map((_,x)=>sum(energy.map((v,y)=>mul(v,pow(r,dist(x,y)))))),narrow=energy.map((_,x)=>sum(energy.map((v,y)=>mul(v,pow(r,2*dist(x,y))))));
 if(cmp(s1,mul(Q(125n),s3))>0)throw Error("radial summation ratio");
 const maxNarrow=narrow.reduce(max);
 for(let x=0;x<L.sites;x++){const convolution=sum(narrow.map((v,y)=>mul(v,pow(r,dist(x,y)))));if(cmp(mul(s3,wide[x]),convolution)>0||cmp(wide[x],mul(Q(125n),maxNarrow))>0)throw Error("weight broadening inequality")}
 return {shape,r,wideWeightSum:s1,combinedWeightSum:s3,wideMaximum:wide.reduce(max),narrowMaximum:maxNarrow,verified:true}
}

export function fluxWitness(n,beta=null){
 count(n,4n);const d=[Q(4n,n*n),Q(7n,n*n)],energy=[Q(8n,n),Q(49n,2n*n)],base={n,plaquetteChordInterval:d,totalActionInterval:energy,scaledActionLower:Q(8n),forceSquared:Q(0n),nonzeroCovariantlyConstantCurvature:true,unweightedLowModeFractionLower:Q(3n,2n),stationary:true,scope:"exact unit embedded U(1) magnetic flux on periodic n^3 torus; no quantum probability or stability assertion"};
 if(beta===null)return base;
 beta=rat(beta);if(cmp(beta,Q(8n))<0)throw Error("beta >=8 required");
 return {...base,beta,compatibleWithStage53OrthantBoundsForBAtLeastOne:cmp(div(pow(d[1],2),Q(2n)),div(Q(768n,7n),beta))<=0,scope:"logical comparison of a deterministic flux law with earlier sufficient upper-tail bounds; not a claim about actual Wilson probability"}
}

export function fluxAudit(n){
 if(!Number.isSafeInteger(n)||n<4||n>16)throw Error("finite flux geometry budget");
 const L=lattice([n,n,n]),phase=Array.from({length:L.edges},(_,e)=>{const x=Math.floor(e/3),i=x%n,j=Math.floor(x/n)%n;return e%3===0?-j:e%3===1&&j===n-1?n*i:0}),mod=x=>((x%(n*n))+n*n)%(n*n),grad=Array(L.edges).fill(0);let nonzero=0;
 for(let x=0;x<L.sites;x++)for(let mu=0;mu<3;mu++)for(let nu=mu+1;nu<3;nu++){const ids=plaquetteEdges(L,x,mu,nu),a=mod(phase[ids[0]]+phase[ids[1]]-phase[ids[2]]-phase[ids[3]]),want=mu===0&&nu===1?1:0;if(a!==want)throw Error("flux phase identity");if(a){nonzero++;ids.forEach((e,j)=>grad[e]+=j<2?1:-1)}}
 if(nonzero!==L.sites||grad.some(Boolean))throw Error("flux force cancellation");
 return {n,modulus:n*n,nonzeroFluxFaces:nonzero,forceCancellation:true,verified:true}
}
