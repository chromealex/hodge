import { Q, add, sub, mul, div, cmp, pow, neg, min, isqrt, serialize } from "./two-plaquettes.mjs";
import { shift, field, qDot, gaugeTransform } from "./lattice.mjs";
import {openGeometry,expImag} from "./weak-fields.mjs";
import {certificate as largeCertificate,jointTail} from "./large-fields.mjs";

export function nonnegative(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational required");return Q(x[0],x[1])}

export function geometryCounts(shape){
 if(!Array.isArray(shape)||shape.length!==4||shape.some(n=>typeof n!=="bigint"||n<2n))throw Error("four BigInt extents >=2 required");
 const V=shape.reduce((a,b)=>a*b,1n),E=shape.reduce((s,n)=>s+(V/n)*(n-1n),0n),L=shape.reduce((a,b)=>a>b?a:b),s=isqrt(E),C=s*s===E?s:s+1n;
 return {shape:[...shape],vertices:V,edges:E,longestExtent:L,sqrtEdgesUpper:C,orbitDimension:3n*(V-1n),sliceDimension:3n*(E-V+1n),selectedPlaquettes:E-V+1n,scalarGapLower:Q(4n,L*L),axialDepth:shape.slice(1).reduce((a,b)=>a+b-1n,0n)};
}

export function jacobianCertificate(shape,t){
 t=nonnegative(t);if(cmp(t,Q(2n))>0)throw Error("chord radius <=2 required");
 const G=geometryCounts(shape),eta=add(div(pow(t,2),Q(2n)),mul(Q(2n*G.longestExtent),t)),base={geometry:G,t,relativeFaddeevPopovError:eta,physicalGapCertified:false,continuumCertified:false};
 if(cmp(t,Q(1n))>=0||cmp(eta,Q(1n))>=0)return {...base,certified:false,reason:"positive hemisphere or relative determinant bound not established"};
 const m=Q(G.orbitDimension),traceLower=neg(mul(m,div(pow(t,2),Q(2n)))),logDetLower=sub(traceLower,div(mul(m,pow(eta,2)),mul(Q(2n),sub(Q(1n),eta)))),haarLogUpper=div(mul(Q(G.edges),pow(t,2)),mul(Q(2n),sub(Q(1n),pow(t,2))));
 return {...base,certified:true,relativeEigenvalueInterval:[sub(Q(1n),eta),add(Q(1n),eta)],relativeTraceInterval:[traceLower,Q(0n)],relativeLogDetInterval:[logDetLower,Q(0n)],haarLogInterval:[Q(0n),haarLogUpper],relativeLogJacobianInterval:[logDetLower,haarLogUpper],linearTraceCancellation:true,reason:"on the divergence-free positive-hemisphere slice; relative to flat local chart"};
}

export function gaugeCertificate(shape,u){
 u=nonnegative(u);if(cmp(u,Q(2n))>0)throw Error("chord bound <=2 required");
 const G=geometryCounts(shape),l=G.scalarGapLower,r=div(l,Q(128n)),uMax=min(div(l,Q(64n)),div(pow(l,2),Q(1024n*G.sqrtEdgesUpper))),q=div(mul(Q(16n),add(u,mul(Q(2n),r))),l),res=div(mul(Q(4n*G.sqrtEdgesUpper),u),l),base={geometry:G,u,radius:r,sufficientInputChordUpper:uMax,contractionFactorUpper:q,initialResidualAfterInverseUpper:res,physicalGapCertified:false,continuumCertified:false};
 if(cmp(q,Q(1n,2n))>0||cmp(res,div(r,Q(2n)))>0)return {...base,certified:false,reason:"fixed point ball criterion failed; no assertion of nonexistence"};
 const omega=div(res,sub(Q(1n),q)),t=add(u,mul(Q(2n),omega)),j=jacobianCertificate(shape,t);
 if(!j.certified)throw Error("internal chart positivity invariant failed");
 return {...base,certified:true,meanZeroGaugeNormUpper:omega,outputChordUpper:t,jacobian:j,reason:"unique mean-zero exponential gauge parameter in the stated local ball; no global orbit uniqueness"};
}

export function axialEntry(shape,delta){
 delta=nonnegative(delta);if(cmp(delta,Q(0n))<=0||cmp(delta,Q(2n))>0)throw Error("positive plaquette chord threshold <=2 required");
 const G=geometryCounts(shape),u=min(Q(2n),mul(Q(G.axialDepth),delta)),c=gaugeCertificate(shape,u);
 return {shape:[...shape],delta,selectedPlaquettes:G.selectedPlaquettes,axialChordUpper:u,sufficientPlaquetteChordUpper:div(c.sufficientInputChordUpper,Q(G.axialDepth)),gauge:c,certified:c.certified,scope:"deterministic consequence of selected open plaquettes all having chord <= delta"};
}

export function ceilLog2(n){if(typeof n!=="bigint"||n<1n)throw Error("positive integer required");return BigInt((n-1n).toString(2).length)-(n===1n?1n:0n)}

export function periodicEntry(beta,torus,block,delta,K=24){
 const a=axialEntry(block,delta),large=largeCertificate(beta,torus,delta,K);
 if(block.some((n,i)=>n>torus[i]))throw Error("open block must fit periodic lattice");
 const tail=jointTail(large,1n),n=a.selectedPlaquettes,k=tail.dyadicExponent>ceilLog2(n)?tail.dyadicExponent-ceilLog2(n):0n,bad=k<=4096n?Q(1n,1n<<k):null;
 return {beta:large.beta,torus:[...torus],block:[...block],delta:a.delta,K,axial:a,large,oneFaceRate:tail.exponentialRateLower,badBlockDyadicExponent:k,badBlockProbabilityUpper:bad,goodGaugeEventLower:a.certified&&bad!==null?sub(Q(1n),bad):null,goodGaugeEventSymbolic:a.certified?"at least 1-2^(-badBlockDyadicExponent)":null,certified:a.certified,physicalGapCertified:false,continuumCertified:false,scope:"unconditional periodic good-block event; not an arbitrary fixed-exterior estimate"};
}

export function verifyGauge(shape,u,c){try{return serialize(c)===serialize(gaugeCertificate(shape,u))}catch{return false}}

export function verifyJacobian(shape,t,c){try{return serialize(c)===serialize(jacobianCertificate(shape,t))}catch{return false}}

export function verifyEntry(beta,torus,block,delta,c){try{return serialize(c)===serialize(periodicEntry(beta,torus,block,delta,c.K))}catch{return false}}

export function makeGraph(shape){
 if(!Array.isArray(shape)||shape.length!==4||shape.some(n=>!Number.isSafeInteger(n)||n<2)||shape.reduce((a,b)=>a*b,1)>4096)throw Error("open diagnostic budget 4096 vertices");
 const G=openGeometry(shape);return {...G,V:G.L.sites,ends:G.open.map(e=>{const x=Math.floor(e/4);return {e,x,y:shift(G.L,x,e%4)}})};
}

export function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0)}

export function norm(a){return Math.sqrt(dot(a,a))}

export function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}

export function center(a,V){const m=[0,0,0];for(let x=0;x<V;x++)for(let k=0;k<3;k++)m[k]+=a[3*x+k]/V;return a.map((v,i)=>v-m[i%3])}

export function dStar(G,X){
 const out=Array(3*G.V).fill(0);
 for(const {e,x,y} of G.ends)for(let k=0;k<3;k++){const a=X[e][k];out[3*x+k]-=a;out[3*y+k]+=a}
 return out;
}

export function lap(G,a){
 const b=Array(3*G.V).fill(0);
 for(const {x,y} of G.ends)for(let k=0;k<3;k++){const z=a[3*y+k]-a[3*x+k];b[3*x+k]-=z;b[3*y+k]+=z}
 return b;
}

export function poisson(G,b,tol=1e-12){
 if(!Array.isArray(b)||b.length!==3*G.V||b.some(x=>!Number.isFinite(x))||!Number.isFinite(tol)||tol<=0)throw Error("invalid Poisson data");
 b=center(b,G.V);let x=Array(b.length).fill(0),r=[...b],p=[...b],rs=dot(r,r),target=Math.max(1e-15,tol*Math.sqrt(rs)),iterations=0;
 while(Math.sqrt(rs)>target&&iterations<4*G.V+32){
  const Ap=lap(G,p),den=dot(p,Ap);if(!(den>0))break;const a=rs/den;x=x.map((v,i)=>v+a*p[i]);r=r.map((v,i)=>v-a*Ap[i]);const next=dot(r,r),ratio=next/rs;p=r.map((v,i)=>v+ratio*p[i]);rs=next;iterations++;
 }
 x=center(x,G.V);const residual=norm(lap(G,x).map((v,i)=>v-b[i]));
 if(residual>10*target)throw Error("numerical Poisson solve failed");
 return {x,residual,iterations};
}

export function maxChord(G,U){return G.open.reduce((s,e)=>Math.max(s,Math.hypot(U[e][0]-1,...U[e].slice(1))),0)}

export function numeric(x){const v=Number(x[0])/Number(x[1]);if(!Number.isFinite(v))throw Error("floating diagnostic conversion failed");return v}

export function applyGauge(G,U,w){const g=Array.from({length:G.V},(_,i)=>expImag(w.slice(3*i,3*i+3)));return gaugeTransform(G.L,U,g)}

export function gaugeResidual(G,U){return dStar(G,U.map(q=>q.slice(1))).map(x=>-x)}

export function solveGauge(shape,U,uBound){
 const G=makeGraph(shape),u=nonnegative(uBound),cert=gaugeCertificate(shape.map(BigInt),u);
 if(!cert.certified)throw Error("input bound outside certified gauge chart");
 if(!Array.isArray(U)||U.length!==G.L.edges||U.some(q=>!Array.isArray(q)||q.length!==4||q.some(x=>!Number.isFinite(x))||Math.abs(qDot(q,q)-1)>1e-9)||maxChord(G,U)>numeric(u)+1e-14)throw Error("field does not meet diagnostic input bound");
 let w=Array(3*G.V).fill(0),W=applyGauge(G,U,w),res=norm(gaugeResidual(G,W)),it=0;
 while(res>1e-13&&it<64){const p=poisson(G,gaugeResidual(G,W)).x;w=center(w.map((x,i)=>x-p[i]),G.V);W=applyGauge(G,U,w);res=norm(gaugeResidual(G,W));it++}
 return {G,field:W,omega:w,certificate:cert,initialChord:maxChord(G,U),outputChord:maxChord(G,W),omegaNorm:norm(w),residual:res,iterations:it,converged:res<=1e-13,scope:"floating point diagnostic; existence certificate is analytical"};
}

export function fpApply(G,U,w){
 const X=Array.from({length:G.L.edges},()=>[0,0,0]);
 for(const {e,x,y} of G.ends){const a=w.slice(3*x,3*x+3),b=w.slice(3*y,3*y+3),c=U[e][0],v=U[e].slice(1),z=cross(a.map((x,i)=>x+b[i]),v);X[e]=a.map((x,i)=>c*(b[i]-x)-z[i])}
 return dStar(G,X);
}

export function helmert(V){
 const out=[];
 for(let j=1;j<V;j++){const d=Math.sqrt(j*(j+1));for(let c=0;c<3;c++){const a=Array(3*V).fill(0);for(let i=0;i<j;i++)a[3*i+c]=1/d;a[3*j+c]=-j/d;out.push(a)}}
 return out;
}

export function logDet(M){
 const A=M.map(r=>[...r]),n=A.length;let sign=1,logAbs=0;
 for(let k=0;k<n;k++){let j=k;for(let i=k+1;i<n;i++)if(Math.abs(A[i][k])>Math.abs(A[j][k]))j=i;
  if(Math.abs(A[j][k])<1e-14)return {sign:0,logAbs:null};
  if(j!==k){[A[j],A[k]]=[A[k],A[j]];sign=-sign}
  const v=A[k][k];sign*=Math.sign(v);logAbs+=Math.log(Math.abs(v));
  for(let i=k+1;i<n;i++){const f=A[i][k]/v;for(let l=k+1;l<n;l++)A[i][l]-=f*A[k][l]}
 }
 return {sign,logAbs};
}

export function jacobianDiagnostic(shape,U,tBound){
 const G=makeGraph(shape),t=nonnegative(tBound),cert=jacobianCertificate(shape.map(BigInt),t);
 if(G.V>81||!cert.certified||!Array.isArray(U)||U.length!==G.L.edges||U.some(q=>!Array.isArray(q)||q.length!==4||q.some(x=>!Number.isFinite(x))||Math.abs(qDot(q,q)-1)>1e-9)||maxChord(G,U)>numeric(t)+1e-13||norm(gaugeResidual(G,U))>1e-10)throw Error("small divergence-free unit field and <=81 vertices required");
 const basis=helmert(G.V),matrix=apply=>{const cols=basis.map(apply);return basis.map(a=>cols.map(b=>dot(a,b)))},F=matrix(a=>fpApply(G,U,a)),L=matrix(a=>lap(G,a)),f=logDet(F),l=logDet(L),symmetry=F.reduce((s,row,i)=>Math.max(s,...row.map((v,j)=>Math.abs(v-F[j][i]))),0);
 if(f.sign!==1||l.sign!==1)throw Error("diagnostic determinant not positive");
 const relativeLogDet=f.logAbs-l.logAbs,haarLog=G.open.reduce((s,e)=>s-Math.log(U[e][0]),0),relativeLogJacobian=relativeLogDet+haarLog;
 const bounds=cert.relativeLogJacobianInterval.map(numeric),detBounds=cert.relativeLogDetInterval.map(numeric);
 return {relativeLogDet,haarLog,relativeLogJacobian,symmetryError:symmetry,certificate:cert,insideJacobianInterval:relativeLogJacobian>=bounds[0]-1e-9&&relativeLogJacobian<=bounds[1]+1e-9,insideDetInterval:relativeLogDet>=detBounds[0]-1e-9&&relativeLogDet<=detBounds[1]+1e-9,scope:"floating determinant on orthonormal mean-zero basis; not an interval determinant proof"};
}
