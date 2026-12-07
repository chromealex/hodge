import {Q,add,sub,mul,div,cmp,pow,neg,min,max,abs,serialize} from "./two-plaquettes.mjs";
import {vacuumCertificate} from "./vacuum-renormalization.mjs";
import {lattice,plaquetteEdges} from "./lattice.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nonnegative(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative rational required");return x}

export function positive(x){x=rat(x);if(x[0]<=0n)throw Error("positive rational required");return x}

export function integer(n,lo=0n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt integer")}

export function shapeCheck(shape){if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>typeof n!=="bigint"||n<2n))throw Error("three BigInt extents >=2 required");return [...shape]}

export function spectrumCertificate(kappa,lambda,shape=[6n,6n,6n],bits=64){
 shape=shapeCheck(shape);const c=vacuumCertificate(kappa,lambda,bits),g=shape.reduce((a,b)=>a<b?a:b,4n),free=3n*g,base={vacuum:c,shape,girth:g,freeCasimirGap:free,fullSpacetimeContinuumCertified:false,weakSpatialCouplingGapCertified:false};
 if(!c.certified)return {...base,certified:false,reason:"Stage 45 vacuum disk exceeded"};
 const epsilon=div(c.rhoUpper,Q(2n)),scale=mul(Q(2n),c.kappa),lower=mul(Q(free),sub(Q(1n),epsilon));
 return {...base,certified:true,volumeUniformHamiltonianGapCertified:true,driftRelativeBound:epsilon,dimensionlessPhysicalGapLower:lower,physicalGapLower:div(lower,scale),scope:"actual Hamiltonian on finite spatial tori, Haar-Fourier representation of the ground-state transformed operator modulo constants"};
}

export function verifySpectrum(kappa,lambda,shape,c){try{return serialize(c)===serialize(spectrumCertificate(kappa,lambda,shape,c.vacuum.bits))}catch{return false}}

export function eliminationBudget(epsilon,lowMax,highMin,z,order=8){
 epsilon=nonnegative(epsilon);lowMax=positive(lowMax);highMin=positive(highMin);z=nonnegative(z);
 if(cmp(epsilon,Q(1n))>=0||cmp(lowMax,highMin)>=0||!Number.isSafeInteger(order)||order<0||order>512)throw Error("strict relative bound, ordered cutoffs and order 0..512 required");
 const b=sub(Q(1n),div(z,highMin)),margin=sub(b,epsilon),base={epsilon,lowMax,highMin,z,order,certified:false,continuumCertified:false};
 if(margin[0]<=0n)return {...base,reason:"energy outside certified complement resolvent region"};
 const ratio=div(epsilon,b),resolvent=div(Q(1n),mul(highMin,margin)),Ares=div(Q(1n),margin),memory=mul(mul(pow(epsilon,2),lowMax),Ares);
 return {...base,certified:true,complementInvertibilityThreshold:mul(highMin,sub(Q(1n),epsilon)),neumannRatioUpper:ratio,complementResolventUpper:resolvent,energyWeightedResolventUpper:Ares,schurMemoryNormUpper:memory,discardedVectorRelativeNormUpper:mul(mul(epsilon,lowMax),resolvent),schurTailUpper:mul(memory,pow(ratio,order)),scope:"operator norm on absolute Haar Fourier coefficient sums (not stationary L2); energy-dependent exact Schur complement"};
}

export function verifyElimination(e,L,H,z,c){try{return serialize(c)===serialize(eliminationBudget(e,L,H,z,c.order))}catch{return false}}

export function firstBand(kappa,lambda,shape=[6n,6n,6n],order=8,bits=64){
 const s=spectrumCertificate(kappa,lambda,shape,bits),base={spectrum:s,order,strictProductThreshold:Q(3n,200n),certified:false,fullSpatialRGCertified:false,continuumCertified:false};
 if(!s.certified||shape.some(n=>n<6n))return {...base,reason:"vacuum disk and spatial extents >=6 required"};
 const e=s.driftRelativeBound,lo=mul(Q(12n),sub(Q(1n),e)),hi=mul(Q(12n),add(Q(1n),e)),next=mul(Q(18n),sub(Q(1n),e));
 if(cmp(hi,next)>=0)return {...base,reason:"available spectral intervals overlap"};
 const m=eliminationBudget(e,Q(12n),Q(18n),hi,order),tail=max(Q(0n),sub(s.vacuum.rhoUpper,s.vacuum.sourceNormUpper)),driftFirst=mul(Q(6n),tail),width=min(mul(Q(12n),e),add(driftFirst,m.schurMemoryNormUpper)),scale=mul(Q(2n),s.vacuum.kappa),n=3n*shape.reduce((a,b)=>a*b,1n);
 return {...base,certified:true,rank:n,freeBandCasimir:Q(12n),nextFreeCasimir:Q(18n),firstOrderRetainedDriftZero:true,rawBand:[lo,hi],bandSeparator:div(add(hi,next),Q(2n)),nextSpectrumLower:next,quadraticDriftRemainderUpper:driftFirst,elimination:m,bandHalfWidthUpper:width,bandPhysicalLower:div(sub(Q(12n),width),scale),bandPhysicalUpper:div(add(Q(12n),width),scale),nextPhysicalEnergyLower:div(next,scale),scope:"exact number of physical eigenvalues counted with multiplicity; isolated plaquette band and Fourier-space Schur kernel, not a local real-space Hamiltonian closure"};
}

export function verifyBand(kappa,lambda,shape,c){try{return serialize(c)===serialize(firstBand(kappa,lambda,shape,c.order,c.spectrum.vacuum.bits))}catch{return false}}

export function plaquetteParityAudit(shape){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<6)||shape.reduce((a,b)=>a*b,1)>512)throw Error("geometry audit budget: extents >=6 and <=512 vertices");
 const L=lattice(shape),faces=[];
 for(let x=0;x<L.sites;x++)for(let mu=0;mu<3;mu++)for(let nu=mu+1;nu<3;nu++)faces.push(plaquetteEdges(L,x,mu,nu).sort((a,b)=>a-b));
 const S=new Set(faces.map(a=>a.join(","))),N=faces.length;let maxOverlap=0,minNonzeroParity=Infinity;
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const c=faces[i].filter(e=>faces[j].includes(e)).length;maxOverlap=Math.max(c,maxOverlap);minNonzeroParity=Math.min(minNonzeroParity,8-2*c)}
 if(S.size!==N||maxOverlap>1||minNonzeroParity<6||N!==3*L.sites)throw Error("plaquette parity geometry invariant");
 return {shape:[...shape],sites:L.sites,rank:N,maxOverlap,minNonzeroParity,firstOrderRetainedDriftZero:true,verified:true};
}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function eye(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Q(i===j?1n:0n)))}

export function plus(A,B){return A.map((r,i)=>r.map((v,j)=>add(v,B[i][j])))}

export function minus(A,B){return A.map((r,i)=>r.map((v,j)=>sub(v,B[i][j])))}

export function scale(A,s){return A.map(r=>r.map(v=>mul(v,s)))}

export function mm(A,B){return A.map(r=>B[0].map((_,j)=>sum(r.map((v,i)=>mul(v,B[i][j])))))}

export function block(A,i,j,k,l){return A.slice(i,j).map(r=>r.slice(k,l))}

export function norm(A){return A[0].map((_,j)=>sum(A.map(r=>abs(r[j])))).reduce(max,Q(0n))}

export function diag(d){return d.map((v,i)=>d.map((_,j)=>i===j?v:Q(0n)))}

export function equalMatrix(A,B){return A.length===B.length&&A.every((r,i)=>r.length===B[i].length&&r.every((v,j)=>cmp(v,B[i][j])===0))}

export function inv(A){
 const n=A.length,B=A.map((r,i)=>[...r,...eye(n)[i]]);
 for(let k=0;k<n;k++){let j=k;while(j<n&&!B[j][k][0])j++;if(j===n)throw Error("singular matrix");[B[k],B[j]]=[B[j],B[k]];const p=B[k][k];B[k]=B[k].map(x=>div(x,p));for(let i=0;i<n;i++)if(i!==k){const a=B[i][k];B[i]=B[i].map((x,j)=>sub(x,mul(a,B[k][j])))}}
 return B.map(r=>r.slice(n));
}

export function det(A){
 const B=A.map(r=>[...r]);let d=Q(1n);
 for(let k=0;k<B.length;k++){let j=k;while(j<B.length&&!B[j][k][0])j++;if(j===B.length)return Q(0n);if(j!==k){[B[k],B[j]]=[B[j],B[k]];d=neg(d)}const p=B[k][k];d=mul(d,p);for(let i=k+1;i<B.length;i++){const a=div(B[i][k],p);for(let j=k+1;j<B.length;j++)B[i][j]=sub(B[i][j],mul(a,B[k][j]));B[i][k]=Q(0n)}}
 return d;
}

export function finiteAudit(energies,drift,split,z,epsilon,order=8){
 if(!Array.isArray(energies)||energies.length<2||energies.length>12||!Number.isSafeInteger(split)||split<1||split>=energies.length||!Array.isArray(drift)||drift.length!==energies.length||drift.some(r=>!Array.isArray(r)||r.length!==energies.length)||!Number.isSafeInteger(order)||order<0||order>32)throw Error("finite matrix budget");
 energies=energies.map(positive);drift=drift.map(r=>r.map(rat));epsilon=nonnegative(epsilon);z=nonnegative(z);const n=energies.length,L=energies.slice(0,split).reduce(max),H=energies.slice(split).reduce(min);
 const b=eliminationBudget(epsilon,L,H,z,order);if(!b.certified)throw Error("complement threshold not certified");
 const relative=norm(mm(drift,diag(energies.map(x=>div(Q(1n),x)))));if(cmp(relative,epsilon)>0)throw Error("supplied relative drift bound false");
 const M=plus(diag(energies.map(x=>sub(x,z))),drift),LL=block(M,0,split,0,split),LH=block(M,0,split,split,n),HL=block(M,split,n,0,split),HH=block(M,split,n,split,n),R=inv(HH),Ainv=diag(energies.slice(split).map(x=>div(Q(1n),sub(x,z)))),D=block(drift,split,n,split,n),N=scale(mm(D,Ainv),Q(-1n)),S=eye(n-split);
 let P=S,acc=scale(S,Q(0n));for(let i=0;i<order;i++){acc=plus(acc,P);P=mm(P,N)}
 const approx=mm(Ainv,acc),memory=mm(LH,mm(R,HL)),memoryApprox=mm(LH,mm(approx,HL)),effective=minus(LL,memory),lift=scale(mm(R,HL),Q(-1n)),err=norm(minus(memory,memoryApprox)),verified=equalMatrix(mm(HH,R),S)&&equalMatrix(plus(HL,mm(HH,lift)),scale(HL,Q(0n)))&&cmp(det(M),mul(det(HH),det(effective)))===0&&cmp(norm(R),b.complementResolventUpper)<=0&&cmp(norm(mm(diag(energies.slice(split)),R)),b.energyWeightedResolventUpper)<=0&&cmp(norm(memory),b.schurMemoryNormUpper)<=0&&cmp(norm(lift),b.discardedVectorRelativeNormUpper)<=0&&cmp(err,b.schurTailUpper)<=0;
 if(!verified)throw Error("Schur, lift or norm identity failed");
 return {energies,drift,split,z,relative,budget:b,effective,resolvent:R,memory,memoryApprox,lift,error:err,determinant:det(M),effectiveDeterminant:det(effective),verified,scope:"exact rational finite-matrix diagnostic including nonsymmetric matrices; not a computation of the Wilson effective matrix"};
}

export function toy(order=8){
 return finiteAudit([Q(12n),Q(18n),Q(24n)],[[Q(0n),Q(5n,2n),Q(0n)],[Q(5n,8n),Q(0n),Q(0n)],[Q(0n),Q(0n),Q(1n)]],1,Q(47n,4n),Q(1n,6n),order);
}
