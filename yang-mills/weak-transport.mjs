import { Q, add, sub, mul, div, cmp, pow, min, max, isqrt, sqrtUpper, serialize } from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
import {certificate as largeCertificate} from "./large-fields.mjs";
import {lattice,shift,edge,plaquetteEdges,plaquette,field,rng,haar,qMul,qConj,qDot,gaugeTransform} from "./lattice.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair with positive denominator required");return Q(x[0],x[1])}

export function positive(x){const r=rat(x);if(r[0]<=0n)throw Error("positive rational required");return r}

export function nonnegative(x){const r=rat(x);if(r[0]<0n)throw Error("nonnegative rational required");return r}

export function integer(n,min=0n){if(typeof n!=="bigint"||n<min)throw Error("invalid BigInt integer");return n}

export function ceilQ(x){x=nonnegative(x);return (x[0]+x[1]-1n)/x[1]}

export function dyadicBound(rate){
 rate=rat(rate);const k=rate[0]>0n?rate[0]/rate[1]:0n;
 return {rawRateLower:rate,probabilityDyadicExponent:k,probabilityUpper:k<=4096n?Q(1n,1n<<k):null};
}

export function momentBound(H,k){
 H=positive(H);if(!Number.isSafeInteger(k)||k<0||k>128)throw Error("moment degree in 0..128 required");
 let a=Q(1n);for(let j=1;j<=k;j++)a=mul(a,div(Q(BigInt(2*j+1),2n),H));
 return min(Q(2n**BigInt(k)),a);
}

export function transportCertificate(H,bits=64){
 H=positive(H);if(cmp(H,Q(1n))<0||!Number.isSafeInteger(bits)||bits<16||bits>256)throw Error("H >=1 and precision 16..256 required");
 const rootFloor=isqrt(H[0]/H[1]),orientation=div(Q(1n),H),radial=div(Q(6n),mul(H,Q(rootFloor))),cs=div(sqrtUpper(add(Q(1n),div(Q(36n),H)),bits),H),linear=div(add(Q(1n),div(Q(18n),H)),H),global=Q(1n,2n),best=min(global,min(cs,min(linear,add(orientation,radial))));
 return {H,bits,defectMeanUpper:momentBound(H,1),defectSecondMomentUpper:momentBound(H,2),chordSquaredMeanUpper:mul(Q(2n),momentBound(H,1)),angularSecondMomentUpper:min(Q(10n),mul(Q(5n),momentBound(H,1))),meanAlignmentLower:max(Q(-1n),sub(Q(1n),momentBound(H,1))),orientationCoefficientUpper:orientation,radialCoefficientUpper:radial,combinedCoefficientUpper:best,globalChordLipschitzUpper:global,conditional:true,volumeUniformLatticeGapCertified:false,continuumCertified:false,scope:"actual one-link tilted Haar laws with both field magnitudes >=H; not a collective transport contraction"};
}

export function verifyTransport(H,c){try{return serialize(c)===serialize(transportCertificate(H,c.bits))}catch{return false}}

export function coldObstruction(beta,auxiliary=false){
 beta=positive(beta);if(typeof auxiliary!=="boolean")throw Error("boolean auxiliary flag required");
 const H=mul(Q(6n),beta),m=max(Q(0n),sub(Q(1n),div(Q(3n),mul(Q(2n),H)))),degree=auxiliary?14:18,one=div(m,Q(6n)),row=mul(Q(BigInt(degree)),one);
 return {beta,auxiliary,fieldMagnitude:H,neighbors:degree,meanAlignmentLower:m,oneIncidenceWassersteinLipschitzLower:one,rowLower:row,strictObstruction:cmp(row,Q(1n))>0,volumeUniformLatticeGapCertified:false,continuumCertified:false,scope:"lower bound on sum of separate worst-case one-link chord Wasserstein influence coefficients, including the cold field; not a quotient metric or a no-gap theorem"};
}

export function verifyCold(beta,auxiliary,c){try{return serialize(c)===serialize(coldObstruction(beta,auxiliary))}catch{return false}}

export function fieldCertificate(beta,shape,delta,K=24,bits=64){
 beta=positive(beta);delta=positive(delta);
 if(cmp(delta,Q(1n))>0||!Number.isSafeInteger(bits)||bits<16||bits>256)throw Error("delta in (0,1] and precision 16..256 required");
 const large=largeCertificate(beta,shape,delta,K),H=mul(Q(6n),mul(beta,sub(Q(1n),div(pow(delta,2),Q(2n))))),R=large.jointRatePerFour,l6=logBounds(Q(6n),K)[1],l56=logBounds(Q(56n),K)[1],rate=sub(sub(div(R,Q(16n)),l6),l56),bad=dyadicBound(sub(R,l6)),transport=transportCertificate(H,bits);
 return {beta:large.beta,shape:[...shape],delta,K,bits,large,fieldMagnitudeLowerOnGoodEvent:H,links:4n*large.weak.geometry.sites,faceRate:R,log6Upper:l6,log56Upper:l56,oneWeakFieldTail:bad,rootedWeakFieldRateLower:rate,exponentialWeakFieldClusterSuppression:cmp(rate,Q(0n))>0,transport,cold:coldObstruction(beta),volumeUniformLatticeGapCertified:false,continuumCertified:false,scope:"unconditional full periodic 4D Wilson law; field weakness means |h_e|<=H, not arbitrary boundary or stationary physical bridge"};
}

export function verifyField(beta,shape,delta,c){try{return serialize(c)===serialize(fieldCertificate(beta,shape,delta,c.K,c.bits))}catch{return false}}

export function weakFieldTail(c,k,rooted=false){
 integer(k,1n);if(k>c.links||typeof rooted!=="boolean")throw Error("invalid weak-link count");
 const witnesses=(k+15n)/16n,raw=sub(mul(Q(witnesses),c.faceRate),add(mul(Q(k),c.log6Upper),rooted?mul(Q(k-1n),c.log56Upper):Q(0n)));
 return {edges:k,rooted,minimumDistinctBadFaces:(k+3n)/4n,guaranteedEligibleFaces:witnesses,animalDegreeUpper:14,animalBaseUpper:56,...dyadicBound(raw),scope:rooted?"fixed-root component of weak staple fields; unconditional periodic Wilson law":"specified distinct links all have weak staple fields; unconditional periodic Wilson law"};
}

export function annealedBudget(c,distanceSum){
 distanceSum=nonnegative(distanceSum);const tail=c.oneWeakFieldTail,k=tail.probabilityDyadicExponent;
 const bad=tail.probabilityUpper??Q(1n,1n<<BigInt(c.bits)),linear=mul(mul(c.beta,c.transport.combinedCoefficientUpper),distanceSum),exception=min(Q(2n),mul(Q(4n),bad));
 return {distanceSum,linearTerm:linear,exceptionTerm:exception,badFieldDyadicExponent:k,expectedOneLinkWassersteinUpper:min(Q(2n),add(linear,exception)),conditionalOnCouplingMarginals:true,volumeUniformLatticeGapCertified:false,continuumCertified:false,scope:"two configurations with actual full periodic Wilson marginals under any coupling; additive exceptional term cannot be iterated as a multiplicative contraction"};
}

export function rareChain(p,epsilon){
 p=positive(p);epsilon=positive(epsilon);if(cmp(p,Q(1n))>=0||cmp(epsilon,Q(1n))>0)throw Error("p in (0,1), epsilon in (0,1]");
 const mu=[sub(Q(1n),p),p],r=sub(Q(1n),epsilon),P=mu.map((_,i)=>mu.map((m,j)=>add(i===j?r:Q(0n),mul(epsilon,m))));
 const rows=[];let total=Q(0n),middleOne=Q(0n);
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){
  const zero=mul(mu[i],mul(P[i][0],P[0][j])),one=mul(mu[i],mul(P[i][1],P[1][j])),mass=add(zero,one);rows.push({left:i,right:j,mass,oneProbability:div(one,mass)});total=add(total,mass);middleOne=add(middleOne,one);
 }
 let avg=Q(0n);for(const a of rows)for(const b of rows){const diff=max(sub(a.oneProbability,b.oneProbability),sub(b.oneProbability,a.oneProbability));avg=add(avg,mul(mul(a.mass,b.mass),diff))}
 return {p,epsilon,stationary:mu,transition:P,excitedRatio:r,bridgeMass:total,middleOneProbability:middleOne,averageBridgeWasserstein:avg,averageBridgeWassersteinUpper:mul(Q(2n),p),dimensionlessGapUpperForEpsilonHalf:cmp(epsilon,Q(1n,2n))<=0?mul(Q(2n),epsilon):null,scope:"two-state reversible positive Markov model, rare state; not a Wilson Gibbs law"};
}

export function unit(q){return Array.isArray(q)&&q.length===4&&q.every(Number.isFinite)&&Math.abs(qDot(q,q)-1)<=1e-9}

export function numericGraph(shape){
 if(!Array.isArray(shape)||shape.length!==4||shape.some(n=>!Number.isSafeInteger(n)||n<4)||shape.reduce((a,b)=>a*b,1)>16384)throw Error("four numeric extents >=4 and <=16384 sites required");
 return lattice(shape);
}

export function incidentFaces(L,e){
 if(L.dim!==4||!Number.isSafeInteger(e)||e<0||e>=L.edges)throw Error("invalid four-dimensional link");
 const x=Math.floor(e/4),mu=e%4,out=[];
 for(let nu=0;nu<4;nu++)if(nu!==mu)for(const b of [x,shift(L,x,nu,-1)]){
  const p=[b,Math.min(mu,nu),Math.max(mu,nu)],ids=plaquetteEdges(L,...p),index=ids.indexOf(e);
  if(index<0||new Set(ids).size!==4)throw Error("face incidence failed");
  out.push({face:p,ids,index});
 }
 return out;
}

export function stapleField(L,U,e,beta=1){
 if(!Array.isArray(U)||U.length!==L.edges||!Number.isFinite(beta)||beta<=0)throw Error("unit field and positive beta required");
 const rows=incidentFaces(L,e),staples=[];
 for(const a of rows){let R=[1,0,0,0];for(let j=1;j<=3;j++){const k=(a.index+j)%4,u=U[a.ids[k]];if(!unit(u))throw Error("invalid unit quaternion");R=qMul(R,k<2?u:qConj(u))}
  staples.push(a.index<2?qConj(R):R);
 }
 const h=[0,0,0,0];staples.forEach(v=>v.forEach((x,i)=>h[i]+=beta*x));
 return {rows,staples,h,H:Math.hypot(...h),neighbors:[...new Set(rows.flatMap(a=>a.ids.filter(i=>i!==e)))]};
}

export function momentDiagnostic(H,points=8192){
 if(!Number.isFinite(H)||H<0||H>1000000||!Number.isSafeInteger(points)||points<128||points>32768)throw Error("numeric H in [0,1e6] and quadrature points in [128,32768]");
 let z=0,d1=0,d2=0,d3=0,th1=0,th2=0,td=0;
 for(let i=0;i<points;i++){
  const t=Math.PI*(i+.5)/points,d=2*Math.sin(t/2)**2,w=Math.exp(-H*d)*Math.sin(t)**2;
  z+=w;d1+=w*d;d2+=w*d*d;d3+=w*d*d*d;th1+=w*t;th2+=w*t*t;td+=w*t*d;
 }
 if(!(z>0))throw Error("quadrature underflow");
 const mean=d1/z,angle=th1/z,cov=td/z-angle*mean;
 return {H,points,defectMean:mean,defectSecond:d2/z,defectThird:d3/z,meanAlignment:1-mean,angularMean:angle,angularSecond:th2/z,radialMeanDerivativeMagnitude:Math.abs(cov),scope:"midpoint quadrature diagnostic; not an interval certificate"};
}

export function stapleAudit(shape=[4,4,4,4],target=0,seed=30){
 const L=numericGraph(shape),r=rng(seed),U=field(L,r),g=Array.from({length:L.sites},()=>haar(r)),W=gaugeTransform(L,U,g),a=stapleField(L,U,target),b=stapleField(L,W,target),x=Math.floor(target/4),y=shift(L,x,target%4);
 const diff=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i])),traceError=Math.max(...a.rows.map((v,i)=>Math.abs(qDot(U[target],a.staples[i])-plaquette(L,U,...v.face)[0])));
 const covarianceError=Math.max(...a.staples.map((v,i)=>diff(b.staples[i],qMul(qMul(g[x],v),qConj(g[y]))))),changed=[...U];changed[target]=haar(r);
 const independentError=diff(a.h,stapleField(L,changed,target).h);
 return {shape,target,neighbors:a.neighbors.length,faces:a.rows.length,traceError,covarianceError,independentError,magnitudeError:Math.abs(a.H-b.H)};
}

export function frustratedAudit(shape=[4,4,4,4],target=0){
 const L=numericGraph(shape),U=field(L),x=Math.floor(target/4),mu=target%4;
 const opposite=[];for(let nu=0;nu<4;nu++)if(nu!==mu)for(const s of [-1,1])opposite.push(edge(L,shift(L,x,nu,s),mu));
 for(const e of opposite.slice(0,3))U[e]=[-1,0,0,0];
 const a=stapleField(L,U,target);
 return {target,oppositeLinks:opposite,stapleScalars:a.staples.map(v=>v[0]),fieldMagnitude:a.H,neighbors:a.neighbors.length};
}

export function coldDiagnostic(beta,t=1e-4,shape=[4,4,4,4]){
 if(!Number.isFinite(beta)||beta<=0||beta>100000||!Number.isFinite(t)||t<=0||t>.1)throw Error("numeric diagnostic beta/t budget");
 const L=numericGraph(shape),U=field(L),e=0,A=stapleField(L,U,e,beta),r0=momentDiagnostic(A.H).meanAlignment,b0=[r0,0,0,0],v=[Math.cos(t),Math.sin(t),0,0],chord=2*Math.sin(t/2),slopes=[];
 for(const j of A.neighbors){U[j]=v;const h=stapleField(L,U,e,beta),r=momentDiagnostic(h.H,2048).meanAlignment,b=h.h.map(a=>a*r/h.H);slopes.push(Math.hypot(...b.map((x,i)=>x-b0[i]))/chord);U[j]=[1,0,0,0]}
 return {beta,t,neighbors:A.neighbors.length,expectedLimit:r0/6,minimumSlope:Math.min(...slopes),maximumSlope:Math.max(...slopes),sumSlopes:slopes.reduce((a,b)=>a+b,0),scope:"numerical first-moment transport lower-bound diagnostic, not W1 computation"};
}
