import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {qmul,qconj,basisQuat,unitQuaternion,diagnosticField} from "./vacuum-renormalization.mjs";
import {entropy,historyFromB} from "./flow-probability.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative rational required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive rational required");return x}

export function count(n,lo=1n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt count");return n}

export function ceilQ(x){x=nn(x);return (x[0]+x[1]-1n)/x[1]}

export function ceilLog2(n){count(n);return BigInt((n-1n).toString(2).length)-(n===1n?1n:0n)}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function shapeCheck(s){if(!Array.isArray(s)||s.length!==3||s.some(n=>typeof n!=="bigint"||n<1n))throw Error("three positive BigInt extents required");return [...s]}

export function rankBudget(ell,shape=[ell,ell,ell]){
 count(ell);shape=shapeCheck(shape);if(shape.some(n=>n>ell))throw Error("block extents <=ell");
 const V=shape.reduce((a,b)=>a*b,1n),trace=shape.map(n=>add(Q(1n),Q(n,2n*ell))).reduce(mul,Q(1n)),raw=mul(Q(9n),trace),rank=raw[0]/raw[1]<3n*V?raw[0]/raw[1]:3n*V;
 return {ell,shape,vertices:V,cutoff:Q(1n,ell*ell),scalarHeatTraceUpper:trace,oneColorFieldRankUpper:rank,threeCurvatureComponentsRankUpper:3n*rank,smoothFilterTraceSquaredUpper:min(Q(15n),Q(3n*V)),actualGaugeCovariantBlock:true,quantumSpectrumCertified:false,continuumCertified:false,scope:"one adjoint SU(2) field has three real color components; open block covariant Laplacian, arbitrary connection"};
}

export function layout(shape,ell){
 shape=shapeCheck(shape);count(ell);const blocks=shape.map(n=>(n+ell-1n)/ell),B=blocks.reduce((a,b)=>a*b,1n),V=shape.reduce((a,b)=>a*b,1n);
 return {shape,ell,blocks,blockCount:B,curvatureCoordinatesUpper:B*90n<9n*V?B*90n:9n*V,rawCurvatureCoordinates:9n*V,scope:"partition into boxes, including shortened boundary boxes; ranks of field-dependent linear spaces, not a fixed physical Hilbert-space rank"};
}

export function approximation(ell,energy,squaredNorm){
 count(ell);energy=nn(energy);squaredNorm=nn(squaredNorm);const x=mul(Q(ell*ell),energy);
 return {ell,energy,squaredNorm,sharpResidualSquaredUpper:min(squaredNorm,x),smoothResidualSquaredUpper:min(squaredNorm,div(x,Q(4n))),scope:"sharp low projection or smooth resolvent applied to the same curvature field"};
}

export function lowCapture(ell,lambda){
 count(ell);lambda=nn(lambda);const x=mul(Q(ell*ell),lambda);
 return {ell,lambda,discardedNormSquaredUpper:min(Q(1n),x),retainedNormSquaredLower:max(Q(0n),sub(Q(1n),x)),injectiveOnGlobalLowSector:cmp(x,Q(1n))<0,quantumLowEnergyCoverageCertified:false};
}

export function smoothStability(ell,delta){
 count(ell);delta=nn(delta);if(cmp(delta,Q(2n))>0)throw Error("unit quaternion chord <=2");
 return {ell,delta,operatorDifferenceUpper:min(Q(1n),mul(Q(4n*ell),delta)),scope:"two connections in a common gauge on the same block; smooth resolvent only, not a sharp moving spectral projector"};
}

export function expBound(rate, beta,ell){
 rate=max(Q(0n),rat(rate));const k=rate[0]/rate[1],cap=256n+2n*ceilLog2(ceilQ(beta))+4n*ceilLog2(ell),m=k<cap?k:cap,b=m<16384n?m:16384n;
 return {rateLower:rate,dyadicExponent:k,materializedExponent:b,upper:min(Q(1n,1n<<b),div(Q(1n),add(Q(1n),rate)))};
}

export function averageBudget(beta,ell,T,delta,t0=Q(0n),K=24){
 beta=pos(beta);count(ell);T=pos(T);delta=pos(delta);t0=nn(t0);if(cmp(beta,Q(8n))<0||cmp(delta,Q(2n))>0||cmp(t0,T)>=0)throw Error("beta>=8, chord <=2, 0<=t0<T required");
 const n=((ell+3n)/4n)*4n,e=entropy(beta,[n,n,n],K),B=e.entropyUpper,eps=min(Q(2n),div(add(mul(Q(768n),B),Q(32n)),mul(Q(7n),beta))),h=historyFromB(beta,B,T,delta),bad=expBound(h.singleFace.rateLower,beta,ell),duration=sub(T,t0),dissipation=div(eps,duration),cubic=mul(Q(8n),mul(delta,eps)),quartic=mul(Q(150n),mul(pow(delta,2),eps)),rare=mul(Q(1232n),bad.upper),raw=mul(Q(ell*ell),sum([dissipation,cubic,quartic,rare])),rel=div(raw,eps);
 return {beta,ell,T,t0,delta,K,minimumTorusExtent:n,entropyUpper:B,initialMeanDefectUpper:eps,badHistory:bad,duration,meanGradientTerms:{dissipation,cubic,quartic,rare},rawFastResidualUpper:raw,sharpMeanResidualUpper:min(mul(Q(2n),eps),raw),smoothMeanResidualUpper:min(mul(Q(2n),eps),div(raw,Q(4n))),sharpRelativeToInitialUpper:min(Q(2n),rel),smoothRelativeToInitialUpper:min(Q(2n),div(rel,Q(4n))),rawRelativeUpper:rel,actualStationaryWilsonBound:true,globalVolumeFactorAbsent:true,fixedPhysicalFlowCertified:false,quantumSpectrumCertified:false,continuumCertified:false,scope:"mean per base face (three dual fields) averaged over [t0,T], for any specified open block of extents <=ell in an allowed torus; normalization is an upper on initial mean defect, NOT the actual mean"};
}

export function verifyAverage(beta,ell,T,delta,t0,c){try{return serialize(c)===serialize(averageBudget(beta,ell,T,delta,t0,c.K))}catch{return false}}

export function mesoscopic(m,K=24){
 count(m,2n);const N=m*m,beta=Q(N**12n),T=Q(N*N),delta=Q(1n,N**3n),c=averageBudget(beta,m,T,delta,div(T,Q(2n)),K);
 return {m,N,certificate:c,asymptoticDissipationRelative:Q(2n,m*m),asymptoticCubicRelative:Q(8n,m**4n),asymptoticQuarticRelative:Q(150n,m**10n),conditionalUVPhysicalTimeVanishes:true,fixedPhysicalFlowCertified:false,continuumCertified:false};
}

export function randomTimeTail(c,target){
 target=pos(target);return {target,probabilityUpper:min(Q(1n),div(c.sharpRelativeToInitialUpper,target)),scope:"Markov bound for random uniform time in specified interval, normalized by certified initial mean defect upper"};
}

export function zeros(n,m=n){return Array.from({length:n},()=>Array(m).fill(Q(0n)))}

export function eye(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Q(i===j?1n:0n)))}

export function transpose(A){return A[0].map((_,j)=>A.map(r=>r[j]))}

export function plus(A,B){return A.map((r,i)=>r.map((v,j)=>add(v,B[i][j])))}

export function minus(A,B){return A.map((r,i)=>r.map((v,j)=>sub(v,B[i][j])))}

export function scaleM(A,s){return A.map(r=>r.map(v=>mul(v,s)))}

export function mm(A,B){const C=transpose(B);return A.map(r=>C.map(c=>sum(r.map((v,i)=>mul(v,c[i])))))}

export function mv(A,v){return A.map(r=>sum(r.map((x,i)=>mul(x,v[i]))))}

export function dot(a,b){return sum(a.map((x,i)=>mul(x,b[i])))}

export function eqM(A,B){return A.length===B.length&&A.every((r,i)=>r.length===B[i].length&&r.every((x,j)=>cmp(x,B[i][j])===0))}

export function inv(A){
 const n=A.length,W=A.map((r,i)=>[...r,...eye(n)[i]]);
 for(let k=0;k<n;k++){let j=k;while(j<n&&!W[j][k][0])j++;if(j===n)throw Error("singular");[W[k],W[j]]=[W[j],W[k]];const p=W[k][k];W[k]=W[k].map(x=>div(x,p));for(let i=0;i<n;i++)if(i!==k&&W[i][k][0]){const a=W[i][k];W[i]=W[i].map((x,j)=>sub(x,mul(a,W[k][j])))}}
 return W.map(r=>r.slice(n));
}

export function blockGeometry(shape){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<1)||shape.reduce((a,b)=>a*b,1)>27)throw Error("small open block geometry budget");
 const [a,b,c]=shape,S=[1,a,a*b],V=a*b*c,edges=[];
 for(let x=0;x<V;x++)for(let mu=0;mu<3;mu++)if(Math.floor(x/S[mu])%shape[mu]+1<shape[mu])edges.push([x,x+S[mu],mu]);
 return {shape:[...shape],V,edges}
}

export function adjointMatrix(u){return transpose([1,2,3].map(k=>qmul(qmul(u,basisQuat(k)),qconj(u)).slice(1)))}

export function covariantBlock(shape,U){
 const G=blockGeometry(shape),n=G.V;if(!Array.isArray(U)||U.length!==G.edges.length||U.some(u=>!unitQuaternion(u)))throw Error("one rational unit quaternion per internal edge");
 const scalar=zeros(n),D=zeros(3*G.edges.length,3*n);
 G.edges.forEach(([x,y],i)=>{const a=adjointMatrix(U[i]);scalar[x][x]=add(scalar[x][x],Q(1n));scalar[y][y]=add(scalar[y][y],Q(1n));scalar[x][y]=sub(scalar[x][y],Q(1n));scalar[y][x]=sub(scalar[y][x],Q(1n));for(let k=0;k<3;k++){D[3*i+k][3*x+k]=Q(-1n);for(let l=0;l<3;l++)D[3*i+k][3*y+l]=a[k][l]}});
 const L=D.length?mm(transpose(D),D):zeros(3*n);return {G,D,L,scalar};
}

export function psd3(A){
 for(let i=0;i<3;i++){if(A[i][i][0]<0n)return false;for(let j=i+1;j<3;j++)if(cmp(mul(A[i][i],A[j][j]),pow(A[i][j],2))<0)return false}
 const d=add(sub(mul(A[0][0],sub(mul(A[1][1],A[2][2]),pow(A[1][2],2))),mul(A[0][1],sub(mul(A[0][1],A[2][2]),mul(A[0][2],A[1][2])))),mul(A[0][2],sub(mul(A[0][1],A[1][2]),mul(A[0][2],A[1][1]))));
 return d[0]>=0n;
}

export function heatAudit(shape,order=3){
 if(!Number.isSafeInteger(order)||order<0||order>5)throw Error("power order 0..5");
 const G=blockGeometry(shape);if(G.V>8)throw Error("heat power budget <=8 sites");const {L,scalar}=covariantBlock(shape,diagnosticField(G.edges.length)),n=G.V,A=minus(scaleM(eye(3*n),Q(6n)),L),S=minus(scaleM(eye(n),Q(6n)),scalar);
 let X=eye(3*n),Y=eye(n),checked=0;
 for(let k=0;k<=order;k++){for(let i=0;i<n;i++)for(let j=0;j<n;j++){const B=X.slice(3*i,3*i+3).map(r=>r.slice(3*j,3*j+3)),C=minus(scaleM(eye(3),pow(Y[i][j],2)),mm(transpose(B),B));if(Y[i][j][0]<0n||!psd3(C))throw Error("heat power domination");checked++}
 if(k<order){X=mm(X,A);Y=mm(Y,S)}}
 return {shape,order,checkedBlocks:checked,verified:true,scope:"exact positive-coefficient power domination; no numerical matrix exponential"};
}

export function resolventAudit(shape,ell,kind="general"){
 count(ell);const G=blockGeometry(shape);if(G.V>8||shape.some(n=>BigInt(n)>ell)||!["general","flat","parallel"].includes(kind))throw Error("small resolvent audit budget");
 const U=kind==="general"?diagnosticField(G.edges.length):Array(G.edges.length).fill(basisQuat(kind==="flat"?0:1)),{L,D}=covariantBlock(shape,U),n=3*G.V,I=eye(n),A=plus(I,scaleM(L,Q(ell*ell))),R=inv(A),R2=mm(R,R),trace=sum(R2.map((r,i)=>r[i])),f=Array.from({length:n},(_,i)=>kind==="parallel"?Q(i%3===0?1n:0n):Q(BigInt(i%7-3),3n)),r=mv(R,f),err=f.map((x,i)=>sub(x,r[i])),K=dot(f,mv(L,f)),b=approximation(ell,K,dot(f,f)),res=dot(err,err);
 if(!eqM(mm(A,R),I)||!eqM(R,transpose(R))||cmp(trace,rankBudget(ell,shape.map(BigInt)).smoothFilterTraceSquaredUpper)>0||cmp(res,b.smoothResidualSquaredUpper)>0||cmp(K,D.length?dot(mv(D,f),mv(D,f)):Q(0n)))throw Error("resolvent identity, trace or residual bound");
 const gauges=diagnosticField(G.V),U2=G.edges.map(([x,y],i)=>qmul(qmul(gauges[x],U[i]),qconj(gauges[y]))),L2=covariantBlock(shape,U2).L,Rnew=inv(plus(I,scaleM(L2,Q(ell*ell)))),P=zeros(n);
 gauges.forEach((g,x)=>{const M=adjointMatrix(g);for(let i=0;i<3;i++)for(let j=0;j<3;j++)P[3*x+i][3*x+j]=M[i][j]});
 if(!eqM(L2,mm(P,mm(L,transpose(P))))||!eqM(Rnew,mm(P,mm(R,transpose(P)))))throw Error("block gauge covariance");
 if(kind==="parallel"&&(K[0]||res[0]))throw Error("parallel mode lost");
 return {shape,ell,kind,traceSquared:trace,gradientEnergy:K,residualSquared:res,residualUpper:b.smoothResidualSquaredUpper,gaugeCovarianceVerified:true,parallelModePreserved:kind==="parallel",verified:true,scope:"exact rational small-block matrices; no Wilson ensemble or quantum Hamiltonian diagonalization"};
}
