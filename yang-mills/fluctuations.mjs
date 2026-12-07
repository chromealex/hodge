import { Q, add, sub, mul, div, cmp, pow, min, max, isqrt, sqrtUpper, serialize } from "./two-plaquettes.mjs";
import {piBounds,logBounds} from "./uv-bridge.mjs";
import { shift, plaquetteEdges, plaquette, rng } from "./lattice.mjs";
import {openGeometry,expImag} from "./weak-fields.mjs";

export function rational(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair with positive denominator required");return Q(x[0],x[1])}

export function shapeCheck(shape,dim){if(!Array.isArray(shape)||shape.length!==dim||shape.some(n=>typeof n!=="bigint"||n<2n))throw Error("expected BigInt extents >=2");return [...shape]}

export function precision(K,bits=64){if(!Number.isSafeInteger(K)||K<2||K>64||!Number.isSafeInteger(bits)||bits<16||bits>256)throw Error("precision K in [2,64], bits in [16,256] required")}

export function floorDyadic(x,bits){if(x[0]<0n)throw Error("nonnegative dyadic input");const D=1n<<BigInt(bits);return Q(x[0]*D/x[1],D)}

export function ceilDyadic(x,bits){if(x[0]<0n)throw Error("nonnegative dyadic input");const D=1n<<BigInt(bits);return Q((x[0]*D+x[1]-1n)/x[1],D)}

export function piDyadic(K,bits){precision(K,bits);const p=piBounds(K);return [floorDyadic(p[0],bits),ceilDyadic(p[1],bits)]}

export function sinPoint(x,K){
 if(cmp(x,Q(0n))<0||cmp(x,Q(2n))>0)throw Error("sine Taylor argument in [0,2]");
 let term=x,s=Q(0n);const x2=pow(x,2);
 for(let i=0;i<K;i++){s=i%2?sub(s,term):add(s,term);term=div(mul(term,x2),Q(BigInt((2*i+2)*(2*i+3))))}
 const next=K%2?sub(s,term):add(s,term);return [min(s,next),max(s,next)];
}

export function sinePiRatio(j,d,K=16,bits=64){
 precision(K,bits);
 if(typeof j!=="bigint"||typeof d!=="bigint"||d<1n||j<0n||2n*j>d)throw Error("angle ratio in [0,1/2]");
 if(j===0n)return [Q(0n),Q(0n)];if(2n*j===d)return [Q(1n),Q(1n)];
 const p=piDyadic(K,bits),r=Q(j,d),lo=mul(r,p[0]),hi=mul(r,p[1]),s=sinPoint(lo,K);
 // sin is increasing up to pi/2; the upper bound uses its global Lipschitz constant 1.
 return [max(mul(Q(2n),r),floorDyadic(max(Q(0n),s[0]),bits)),min(Q(1n),min(hi,ceilDyadic(max(Q(0n),add(s[1],sub(hi,lo))),bits)))];
}

export function modeTerm(n,k,periodic=false,K=16,bits=64){
 if(typeof n!=="bigint"||typeof k!=="bigint"||n<2n||k<0n||k>=n||typeof periodic!=="boolean")throw Error("invalid mode");
 const j=periodic?(k<=n-k?k:n-k):k,d=periodic?n:2n*n,s=sinePiRatio(j,d,K,bits);
 return s.map(a=>mul(Q(4n),pow(a,2)));
}

export function openCounts(shape){
 const s=shapeCheck(shape,4),V=s.reduce((a,b)=>a*b,1n),E=s.reduce((a,n)=>a+(V/n)*(n-1n),0n),F=s.reduce((a,n,i)=>a+s.slice(i+1).reduce((b,m)=>b+V/n/m*(n-1n)*(m-1n),0n),0n);
 return {shape:s,vertices:V,edges:E,faces:F,gradientDimension:V-1n,harmonicDimension:0n,transverseDimension:E-V+1n,colorTransverseDimension:3n*(E-V+1n)};
}

export function openCertificate(shape,K=16,bits=64){
 precision(K,bits);const G=openCounts(shape),ranked=G.shape.map((n,i)=>({n,i})).sort((a,b)=>a.n>b.n?-1:a.n<b.n?1:a.i-b.i),[n,m]=ranked.slice(0,2).map(x=>x.n),a=modeTerm(n,1n,false,K,bits),b=modeTerm(m,1n,false,K,bits),gap=a.map((x,i)=>add(x,b[i])),p=piDyadic(K,bits),geom=add(Q(1n,n*n),Q(1n,m*m));
 return {geometry:G,K,bits,minimizingAxes:ranked.slice(0,2).map(x=>x.i),smallestPositiveInterval:gap,elementaryLower:mul(Q(4n),geom),elementaryUpper:mul(pow(p[1],2),geom),operatorNormUpper:Q(16n),exactFormula:"sum of the two smallest 4 sin^2(pi/(2 L_i))",physicalGapCertified:false,continuumCertified:false,scope:"open bare quadratic Hessian on orthogonal complement of linear gradients, one color"};
}

export function verifyOpen(shape,c){try{return serialize(c)===serialize(openCertificate(shape,c.K,c.bits))}catch{return false}}

export function hessianCertificate(shape,t,K=16,bits=64){
 t=rational(t);if(cmp(t,Q(0n))<0)throw Error("nonnegative field radius required");
 const free=openCertificate(shape,K,bits),lam=free.smallestPositiveInterval[0],error=mul(Q(96n),t),lower=sub(lam,error),relative=div(error,lam);
 return {free,t,hessianOperatorErrorUpper:error,relativeErrorUpper:relative,restrictedHessianLower:lower,restrictedHessianUpper:add(free.operatorNormUpper,error),strictConvexityOnLinearSlice:cmp(lower,Q(0n))>0,sufficientRadiusStrictUpper:div(lam,Q(96n)),physicalGapCertified:false,continuumCertified:false,scope:"bare open Wilson action Hessian in exponential coordinates restricted to the linear Coulomb slice; not the nonlinear gauge-fixed Gibbs law"};
}

export function verifyHessian(shape,t,c){try{return serialize(c)===serialize(hessianCertificate(shape,t,c.free.K,c.free.bits))}catch{return false}}

export function sqrtLower(x,bits){const D=1n<<BigInt(bits);return Q(isqrt(x[0]*D*D/x[1]),D)}

export function oscillatorEnergy(lambda,K,bits){
 const lo=lambda[0],hi=lambda[1],a=mul(lo,add(lo,Q(4n))),b=mul(hi,add(hi,Q(4n)));
 const zlo=add(Q(1n),div(add(lo,sqrtLower(a,bits)),Q(2n))),zhi=add(Q(1n),div(add(hi,sqrtUpper(b,bits)),Q(2n)));
 return [logBounds(zlo,K)[0],logBounds(zhi,K)[1]];
}

export function gaussianCertificate(shape,a=Q(1n),K=16,bits=64){
 shape=shapeCheck(shape,3);a=rational(a);precision(K,bits);if(cmp(a,Q(0n))<=0)throw Error("positive temporal lattice spacing required");
 const V=shape.reduce((x,y)=>x*y,1n),L=shape.reduce((x,y)=>x>y?x:y),lambda=modeTerm(L,1n,true,K,bits),w=oscillatorEnergy(lambda,K,bits),p=piDyadic(K,bits);
 const energy=w.map(x=>div(x,a)),singlet=energy.map(x=>mul(Q(2n),x)),upper=div(mul(Q(4n),p[1]),mul(a,Q(L)));
 return {shape,a,K,bits,maxExtent:L,vertices:V,transverseOscillatorsOneColor:2n*(V-1n),colorOscillators:6n*(V-1n),removedHarmonicModes:9n,spatialLaplacianInterval:lambda,oneQuantumEnergyInterval:energy,globalColorSingletGapInterval:singlet,elementarySingletGapUpper:upper,physicalGapCertified:false,continuumCertified:false,scope:"free linearized spatial SU(2)-color Gaussian theory, harmonic modes removed, residual global color singlet; not the full Yang-Mills physical spectrum"};
}

export function verifyGaussian(shape,a,c){try{return serialize(c)===serialize(gaussianCertificate(shape,a,c.K,c.bits))}catch{return false}}

export function enumerateModes(shape,periodic=false){
 if(!Array.isArray(shape)||shape.length!==4||shape.some(n=>!Number.isSafeInteger(n)||n<2)||shape.reduce((a,b)=>a*b,1)>100000||typeof periodic!=="boolean")throw Error("4D mode diagnostic budget");
 const rows=[];const k=Array(4).fill(0);
 function visit(i){if(i===4){const active=k.filter(x=>x!==0).length,mult=periodic?(active?3:0):Math.max(0,active-1);if(mult)rows.push({k:[...k],multiplicity:mult,eigenvalue:k.reduce((s,j,mu)=>s+4*Math.sin(Math.PI*j/(shape[mu]*(periodic?1:2)))**2,0)});return}for(let j=0;j<shape[i];j++){k[i]=j;visit(i+1)}}
 visit(0);const dim=rows.reduce((s,r)=>s+r.multiplicity,0),trace=rows.reduce((s,r)=>s+r.multiplicity*r.eigenvalue,0),smallest=rows.reduce((s,r)=>Math.min(s,r.eigenvalue),Infinity);
 return {shape:[...shape],periodic,dimension:dim,trace,smallestPositive:smallest,harmonicDimension:periodic?4:0,rows};
}

export function incidenceAudit(shape){
 const G=openGeometry(shape),L=G.L,vertices=L.sites,E=G.open.length,F=G.faces.length,free=G.free.length;
 let chainOK=true,trace=0,maxLinkFaces=0;const faceDegree=new Map(G.open.map(e=>[e,0]));
 for(const p of G.faces){
  const row=plaquetteEdges(L,...p),v=new Map();
  row.forEach((e,i)=>{const s=i<2?1:-1,x=Math.floor(e/4),mu=e%4,y=shift(L,x,mu);v.set(x,(v.get(x)||0)-s);v.set(y,(v.get(y)||0)+s);if(!faceDegree.has(e))throw Error("non-open edge in open face");faceDegree.set(e,faceDegree.get(e)+1);trace+=s*s;});
  if([...v.values()].some(x=>x!==0))chainOK=false;
 }
 for(const v of faceDegree.values())maxLinkFaces=Math.max(v,maxLinkFaces);
 return {vertices,edges:E,faces:F,treeRank:vertices-1,transverseDimension:free,chainOK,trace,maxLinkFaces};
}

export function hessianDiagnostic(shape,scale){
 if(!Number.isFinite(scale)||scale<0||scale>1)throw Error("diagnostic radius in [0,1]");
 const G=openGeometry(shape),r=rng(173),A=Array.from({length:G.L.edges},()=>[scale*(r()-.5),scale*(r()-.5),scale*(r()-.5)]),B=Array.from({length:G.L.edges},()=>[r()-.5,r()-.5,r()-.5]),h=1e-4;
 const norm2=G.open.reduce((s,e)=>s+B[e].reduce((x,y)=>x+y*y,0),0),radius=G.open.reduce((s,e)=>Math.max(s,Math.hypot(...A[e])),0);
 const energy=s=>{const U=A.map((a,i)=>expImag(a.map((x,j)=>x+s*B[i][j])));return G.faces.reduce((sum,p)=>sum+1-plaquette(G.L,U,...p)[0],0)};
 const zeroHessian=G.faces.reduce((s,p)=>{const ids=plaquetteEdges(G.L,...p),v=[0,0,0];ids.forEach((e,i)=>B[e].forEach((x,j)=>v[j]+=(i<2?1:-1)*x));return s+v.reduce((a,b)=>a+b*b,0)},0);
 const observed=(energy(h)+energy(-h)-2*energy(0))/(h*h),bound=96*radius*norm2;
 return {shape,scale,radius,norm2,observedSecondDerivative:observed,zeroHessian,analyticErrorUpper:bound,smokePass:Math.abs(observed-zeroHessian)<=bound+0.0001,scope:"floating point finite difference diagnostic only"};
}
