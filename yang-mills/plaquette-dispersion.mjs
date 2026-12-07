import {Q,add,sub,mul,div,cmp,pow,neg,min,max,abs,J,serialize} from "./two-plaquettes.mjs";
import {lattice,shift,plaquetteEdges} from "./lattice.mjs";
import {basisQuat,faceTrace,diagnosticField} from "./vacuum-renormalization.mjs";
import {firstBand} from "./dynamic-hamiltonian.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nonnegative(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative rational required");return x}

export function positive(x){x=rat(x);if(x[0]<=0n)throw Error("positive rational required");return x}

export function shapeCheck(shape){if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>typeof n!=="bigint"||n<6n))throw Error("three BigInt extents >=6 required");return [...shape]}

export function params(){return {diskT:Q(21n,2048n),rhoAtDisk:Q(1n,4n),epsilonAtDisk:Q(1n,8n),zDiskRadius:Q(3n,2n),correctionNormAtDisk:Q(3n),quadraticDerivativeUpper:Q(8192n,9n),diagonal:Q(-11n,420n),adjacent:Q(-1n,84n),symbolConstant:Q(3n,140n),quadraticNormUpper:Q(71n,420n),orderedMatchRadiusFactor:Q(15n)}}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function coefficients(){
 const vacuum=Q(1n,12n),selfHigh=Q(-1n,20n),self=add(vacuum,selfHigh),disjoint=Q(-1n,12n),adjLow=Q(-1n,24n),adjHigh=Q(-3n,56n),adj=add(adjLow,adjHigh),hopping=add(vacuum,adj),diagonal=add(add(self,vacuum),mul(Q(12n),sub(adj,disjoint)));
 return {vacuum,selfHigh,self,disjoint,adjLow,adjHigh,adj,disjointHopping:add(vacuum,disjoint),hopping,diagonal,degree:12,lowest: add(diagonal,mul(Q(12n),hopping)),upper:sub(diagonal,mul(Q(4n),hopping)),scope:"dimensionless second-order perturbation of A-2tV after subtracting the vacuum energy; extents >=6"};
}

export function diagonalAtVolume(P){if(typeof P!=="bigint"||P<13n)throw Error("plaquette count >=13 required");const c=coefficients();return add(add(add(c.self,mul(Q(12n),c.adj)),mul(Q(P-13n),c.disjoint)),Q(P,12n))}

export function transpose(A){return A[0].map((_,j)=>A.map(r=>r[j]))}

export function mm(A,B){return A.map(row=>B[0].map((_,j)=>sum(row.map((v,i)=>mul(v,B[i][j])))))}

export function mv(A,x){return A.map(r=>sum(r.map((v,j)=>mul(v,x[j]))))}

export function same(A,B){return A.length===B.length&&A.every((v,i)=>cmp(v,B[i])===0)}

export function symbol(cosines){
 if(!Array.isArray(cosines)||cosines.length!==3)throw Error("three values 2 cos(k_mu/2) required");const [a,b,c]=cosines.map(rat);if([a,b,c].some(x=>cmp(abs(x),Q(2n))>0))throw Error("cosine outside [-2,2]");
 const O=Q(0n),B=[[b,c,O],[a,O,c],[O,a,b]],G=mm(transpose(B),B),K=G.map((r,i)=>r.map((v,j)=>sub(i===j?Q(3n,140n):O,div(v,Q(84n)))));
 return {cosines:[a,b,c],incidence:B,gram:G,quadraticSymbol:K,globalCoefficientInterval:[Q(-71n,420n),Q(3n,140n)],scope:"real symbol after unitary row/column phase changes of the unsigned link-plaquette incidence matrix"};
}

export function localTail(t,shape,R=8){
 t=nonnegative(t);shape=shapeCheck(shape);if(!Number.isSafeInteger(R)||R<0||R>512)throw Error("range in 0..512");
 const P=params(),even=shape.every(n=>n%2n===0n),u=div(t,P.diskT),base={t,shape,R,even,ratio:u,parameters:P,fullHamiltonianRGCertified:false,continuumCertified:false};
 if(cmp(u,Q(1n))>0)return {...base,certified:false,reason:"outside uniform analytic disk"};
 let first=Math.max(2,R);if(even&&first%2)first++;
 return {...base,certified:true,firstPossibleOmittedOrder:first,discardedColumnNormUpper:mul(P.correctionNormAtDisk,pow(u,first)),scope:"actual Schur correction entries at plaquette-graph distance >R, uniformly for complex |z-12|<=3/2; not full-space locality of every spectral projection"};
}

export function verifyLocal(t,shape,c){try{return serialize(c)===serialize(localTail(t,shape,c.R))}catch{return false}}

export function dispersion(kappa,lambda,shape=[6n,6n,6n],bits=64){
 kappa=positive(kappa);lambda=nonnegative(lambda);shape=shapeCheck(shape);const t=mul(kappa,lambda),P=params(),u=div(t,P.diskT),even=shape.every(n=>n%2n===0n),vac=firstBand(kappa,lambda,shape,8,bits),base={kappa,lambda,shape,t,bits,even,ratio:u,parameters:P,stage47:vac,fullSpatialRGCertified:false,weakSpatialCouplingGapCertified:false,continuumCertified:false};
 if(cmp(u,Q(1n,4n))>0||!vac.certified)return {...base,certified:false,reason:"ordered dispersion enclosure requires t<=T/4 and Stage 47 band"};
 const first=even?4:3,stride=even?2:1,w=mul(Q(4n),pow(u,2)),tail=div(mul(Q(3n),pow(u,first)),sub(Q(1n),pow(u,stride))),zError=mul(P.quadraticDerivativeUpper,mul(pow(t,2),w)),eta=add(tail,zError),radius=mul(Q(3n),eta),match=mul(Q(5n),radius),center=mul(P.quadraticNormUpper,pow(t,2));
 if(u[0]&&cmp(add(center,radius),w)>=0)throw Error("contour margin invariant");
 const minShift=mul(P.diagonal,pow(t,2)),lowestShift=mul(Q(-71n,420n),pow(t,2)),upperShift=mul(Q(3n,140n),pow(t,2)),twoEta=mul(Q(2n),eta),scale=mul(Q(2n),kappa),lower=max(mul(vac.bandPhysicalLower,scale),sub(add(Q(12n),lowestShift),twoEta)),cubic=shape.every(n=>n===shape[0]),upper=min(mul(vac.bandPhysicalUpper,scale),add(add(Q(12n),lowestShift),cubic?eta:match));
 return {...base,certified:true,firstOmittedTaylorOrder:first,complexEnergyWindowRadius:w,taylorRemainderUpper:tail,energyDependenceErrorUpper:zError,coefficientColumnErrorUpper:eta,momentumOperatorErrorUpper:twoEta,contourRadius:radius,orderedBranchErrorUpper:div(match,scale),allBandDistanceUpper:div(twoEta,scale),momentumRank:3,bandRank:vac.rank,leadingShiftInterval:[lowestShift,upperShift],zeroMomentumOtherShift:minShift,physicalGapInterval:[div(lower,scale),div(upper,scale)],cubicInvariantBranch:cubic,scope:"actual isolated first band, three ordered energies per lattice momentum, approximated by eigenvalues of 12I+t^2 K_2; conservative uniform error, even tori have O(t^4), other tori O(t^3)"};
}

export function verifyDispersion(kappa,lambda,shape,c){try{return serialize(c)===serialize(dispersion(kappa,lambda,shape,c.bits))}catch{return false}}

export function geometryAudit(shape){
 if(!Array.isArray(shape)||shape.length!==3||shape.some(n=>!Number.isSafeInteger(n)||n<6)||shape.reduce((a,b)=>a*b,1)>4096)throw Error("geometry audit budget: extents >=6, <=4096 vertices");
 const L=lattice(shape),faces=[],incident=Array.from({length:L.edges},()=>[]);
 for(let x=0;x<L.sites;x++)for(let mu=0;mu<3;mu++)for(let nu=mu+1;nu<3;nu++){const ids=plaquetteEdges(L,x,mu,nu),idx=faces.length;faces.push(ids);for(const e of ids)incident[e].push(idx)}
 const adj=faces.map((ids,i)=>ids.flatMap(e=>incident[e].filter(j=>j!==i))),degree=adj[0].length;
 if(incident.some(v=>v.length!==4)||adj.some((v,i)=>v.length!==12||new Set(v).size!==12||v.some(j=>!adj[j].includes(i))))throw Error("plaquette incidence invariant");
 const signs=Array.from({length:L.edges},(_,e)=>{const x=Math.floor(e/3),mu=e%3;let p=0;for(let nu=0;nu<mu;nu++)p+=Math.floor(x/L.strides[nu])%shape[nu];return p%2?-1:1});
 const flipped=faces.filter(ids=>ids.reduce((a,e)=>a*signs[e],1)===-1).length,even=shape.every(n=>n%2===0);
 if(even&&flipped!==faces.length)throw Error("even-torus sign conjugacy failed");
 return {shape,vertices:L.sites,plaquettes:faces.length,degree,maximumPairOverlap:1,allPlaquetteSignFlipVerified:flipped===faces.length,flipped,even,verified:true};
}

export function pairHaar(kind="adjacent"){
 const L=lattice([6,6,6]),p=plaquetteEdges(L,0,0,1),q=kind==="adjacent"?plaquetteEdges(L,shift(L,0,0),0,1):kind==="disjoint"?plaquetteEdges(L,shift(L,0,2,2),0,1):null;
 if(!q)throw Error("adjacent or disjoint required");
 const field=diagnosticField(L.edges),shared=p.filter(e=>q.includes(e)),a=p.find(e=>!q.includes(e)),b=q.find(e=>!p.includes(e)),product=()=>mul(Q(2n),mul(faceTrace(field,p),faceTrace(field,q)));
 if(shared.length>1)throw Error("pair geometry");
 let total=Q(0n),low=Q(0n),conditionalTotals=[];
 // Each private pivot occurs once in each corresponding trace. Its square is
 // integrated exactly by averaging the four coordinate basis quaternions.
 const samples=shared.length?4:1,old=shared.length?field[shared[0]]:null;
 for(let h=0;h<samples;h++){
  if(shared.length)field[shared[0]]=basisQuat(h);
  let val=Q(0n);
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){field[a]=basisQuat(i);field[b]=basisQuat(j);val=add(val,pow(product(),2))}
  val=div(val,Q(16n));conditionalTotals.push(val);total=add(total,val);
 }
 total=div(total,Q(BigInt(samples)));
 if(shared.length){
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){field[a]=basisQuat(i);field[b]=basisQuat(j);let z=Q(0n);for(let h=0;h<4;h++){field[shared[0]]=basisQuat(h);z=add(z,product())}low=add(low,pow(div(z,Q(4n)),2))}
  low=div(low,Q(16n));field[shared[0]]=old;
 }
 const hi=sub(total,low),ok=conditionalTotals.every(v=>cmp(v,Q(1n,4n))===0)&&cmp(total,Q(1n,4n))===0&&(!shared.length||cmp(low,Q(1n,16n))===0);
 if(!ok)throw Error("exact pair Haar identity failed");
 return {kind,shared:shared.length,conditionalTotals,totalNormSquared:total,sharedZeroNormSquared:low,sharedTwoOrDisjointNormSquared:hi,casimirs:shared.length?[18,26]:[24],verified:true,scope:"rational quaternion integration of private-link quadratic moments and shared-link projection; identities independent of fixed remaining unit quaternions by Haar invariance"};
}

export function selfHaar(){const mean=mul(Q(2n),J(2,0)),total=mul(Q(4n),J(4,0)),zero=pow(mean,2),high=sub(total,zero);if(cmp(zero,Q(1n,4n))||cmp(high,Q(1n,4n)))throw Error("self Haar norm");return {mean,totalNormSquared:total,vacuumNormSquared:zero,adjointNormSquared:high,casimirs:[0,32],verified:true}}
