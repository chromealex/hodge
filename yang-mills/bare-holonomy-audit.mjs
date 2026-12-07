import {Q,add,sub,mul,div,cmp,pow,neg,min,max,abs,serialize} from "./two-plaquettes.mjs";
import {uvCertificate,logBounds} from "./uv-bridge.mjs";
import {lattice,shift,plaquetteEdges} from "./lattice.mjs";
import {qmul,unitQuaternion,basisQuat} from "./vacuum-renormalization.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nonnegative(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative rational required");return x}

export function positive(x){x=rat(x);if(x[0]<=0n)throw Error("positive rational required");return x}

export function integer(n,lo=0n){if(typeof n!=="bigint"||n<lo)throw Error("invalid BigInt integer");return n}

export function ceilQ(x){x=nonnegative(x);return (x[0]+x[1]-1n)/x[1]}

export function ceilLog2(n){integer(n,1n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

export function dyadicUpper(k){if(typeof k!=="bigint")throw Error("integer exponent required");if(k< -256n)return null;if(k<0n)return Q(1n<<(-k));return Q(1n,1n<<(k>256n?256n:k))}

export function cappedDyadic(k){return k<=0n?Q(1n):dyadicUpper(k)}

export function checkBeta(beta){beta=positive(beta);if(cmp(beta,Q(1n))<0)throw Error("beta >=1 required");return beta}

export function damping(beta,n){beta=checkBeta(beta);integer(n,1n);return Q(n*(n+2n)*beta[1],12n*beta[0]+(2n*n+1n)*beta[1])}

export function geometricTail(p){p=nonnegative(p);if(cmp(p,Q(1n))>=0)throw Error("p <1");return sub(div(add(Q(1n),p),pow(sub(Q(1n),p),3)),Q(1n))}

export function pathBudget(beta,b,m=1n){
 beta=checkBeta(beta);integer(b,1n);integer(m,1n);
 const scale=add(mul(Q(4n),beta),Q(1n)),x=div(Q(b),scale),k=x[0]/x[1],M=ceilLog2(m),base={beta,b,m,scale,scaledLength:x,dampingFloor:k,countLog2Upper:M,physicalGapCertified:false,continuumCertified:false};
 if(k<4n)return {...base,certified:false,reason:"path too short for the selected dyadic density certificate"};
 const deltaExp=k-3n,qExp=k-4n-M,tvExp=k-2n-M,oscExp=k-5n-M,normExp=oscExp-2n*m,delta=dyadicUpper(deltaExp),exactTail=k<=128n?geometricTail(Q(1n,1n<<k)):null;
 return {...base,certified:true,conditionalDensityDeviationDyadicExponent:deltaExp,conditionalDensityDeviationUpper:exactTail===null?delta:min(delta,exactTail),conditionalDensityLower:sub(Q(1n),exactTail===null?delta:min(delta,exactTail)),conditionalDensityUpper:add(Q(1n),exactTail===null?delta:min(delta,exactTail)),marginalTVDyadicExponent:tvExp,marginalTVUpper:cappedDyadic(tvExp),maximalCorrelationDyadicExponent:qExp,maximalCorrelationUpper:cappedDyadic(qExp),jointLogDensityOscillationDyadicExponent:oscExp,jointLogDensityOscillationUpper:dyadicUpper(oscExp),singleSupportInteractionNormDyadicExponent:normExp,singleSupportInteractionNormUpper:dyadicUpper(normExp),staticStage16HalfBallCertified:normExp>=6n,scope:"actual raw straight-path marginals of Wilson law (or spatial paths in auxiliary cyclic/stationary law), m is number of paths on ONE side; uniform exterior bound; finite-box single-support norm only"};
}

export function verifyPath(beta,b,m,c){try{return serialize(c)===serialize(pathBudget(beta,b,m))}catch{return false}}

export function requiredBlock(beta,m,target=40n,kind="correlation"){
 beta=checkBeta(beta);integer(m,1n);integer(target,1n);if(!["correlation","static-norm","tv"].includes(kind))throw Error("kind correlation, static-norm or tv required");
 const M=ceilLog2(m),k=maxBig(4n,target+M+(kind==="correlation"?4n:kind==="tv"?2n:5n+2n*m)),b=ceilQ(mul(Q(k),add(mul(Q(4n),beta),Q(1n)))),c=pathBudget(beta,b,m);
 return {beta,m,target,kind,requiredDampingFloor:k,sufficientPathLength:b,certificate:c,verified:true};
}

export function maxBig(a,b){return a>b?a:b}

export function visibility(beta,b,m,a,E,B=1n){
 a=positive(a);E=nonnegative(E);integer(B,1n);const c=pathBudget(beta,b,m),base={certificate:c,a,E,B,conditionalOnNonemptyLowEnergyBand:true,physicalGapCertified:false,continuumCertified:false};
 if(!c.certified)return {...base,certified:false,reason:c.reason};
 const aE=mul(a,E),penalty=ceilQ(mul(Q(2n),aE)),pExp=c.maximalCorrelationDyadicExponent-penalty,p=cappedDyadic(pExp),BaE=mul(Q(B),aE),decay=max(max(Q(0n),sub(Q(1n),BaE)),expLowerDyadic(ceilQ(mul(Q(2n),BaE)))),omitted=mul(decay,sub(Q(1n),p));
 return {...base,certified:true,oneStepCompressedRatioUpper:c.maximalCorrelationUpper,lowBandOverlapSquaredDyadicExponent:pExp,lowBandOverlapSquaredUpper:p,timePowerExponentLower:decay,omittedCompressionNormLowerIfBandNonempty:omitted,scope:"actual spectral overlap bound for bare coarse single-slice functions; lower bound on omitted compression conditional on existence of a centered excitation with energy <=E"};
}

export function expLowerDyadic(k){integer(k);return k<=4096n?Q(1n,1n<<k):Q(0n)}

export function verifyVisibility(beta,b,m,a,E,B,c){try{return serialize(c)===serialize(visibility(beta,b,m,a,E,B))}catch{return false}}

export function uvAudit(beta0,beta,D,m,target=40n,K=24){
 beta=checkBeta(beta);integer(m,1n);integer(target,1n);
 const u=uvCertificate(beta0,beta,D,K),base={beta0,beta,D,m,target,K,conditionalOnUV:true,actualTrajectoryCertified:false,physicalGapCertified:false,continuumCertified:false};
 if(!u.certified)return {...base,certified:false,reason:u.reason};
 const [klo,khi]=u.dyadicLevelInterval,cor=requiredBlock(beta,m,target,"correlation"),stat=requiredBlock(beta,m,target,"static-norm"),scale=add(mul(Q(4n),beta),Q(1n)),log2=logBounds(Q(2n),K),logScaledLower=sub(mul(Q(klo),log2[0]),logBounds(scale,K)[1]);
 return {...base,certified:true,dyadicLevelInterval:[klo,khi],pathLengthLower:klo<=4096n?1n<<klo:null,pathLengthUpper:khi<=4096n?1n<<khi:null,logPathLengthOverFieldScaleLower:logScaledLower,correlationRequiredLength:cor.sufficientPathLength,staticNormRequiredLength:stat.sufficientPathLength,correlationTargetCertified:klo>=ceilLog2(cor.sufficientPathLength),staticFiniteBoxTargetCertified:klo>=ceilLog2(stat.sufficientPathLength),scope:"conditional Stage 17 scale, b=2^k giving fixed nonzero physical path length up to factor two; m fixed or explicitly supplied; no actual running coupling or full uniform-in-volume RG entrance"};
}

export function verifyUV(b0,b,D,m,target,c){try{return serialize(c)===serialize(uvAudit(b0,b,D,m,target,c.K))}catch{return false}}

export function geometryAudit(shape,b){
 if(!Array.isArray(shape)||![3,4].includes(shape.length)||!Number.isSafeInteger(b)||b<2||shape.some(n=>!Number.isSafeInteger(n)||n<2*b||n%b)||shape.reduce((a,b)=>a*b,1)>16384)throw Error("compatible 3D/4D torus and geometry budget");
 const L=lattice(shape),owner=new Map(),paths=[];
 for(let x=0;x<L.sites;x++)if(shape.every((n,mu)=>Math.floor(x/L.strides[mu])%n%b===0))for(let mu=0;mu<L.dim;mu++){const ids=Array.from({length:b},(_,j)=>L.dim*shift(L,x,mu,j)+mu);for(const e of ids){if(owner.has(e))throw Error("paths overlap");owner.set(e,paths.length)}paths.push(ids)}
 let faces=0,maxSame=0;for(let x=0;x<L.sites;x++)for(let mu=0;mu<L.dim;mu++)for(let nu=mu+1;nu<L.dim;nu++){const ids=plaquetteEdges(L,x,mu,nu),counts=new Map();for(const e of ids)if(owner.has(e)){const r=owner.get(e);counts.set(r,(counts.get(r)||0)+1)}for(const c of counts.values())maxSame=Math.max(maxSame,c);faces++}
 if(maxSame!==1||paths.length!==L.dim*shape.reduce((p,n)=>p*n/b,1))throw Error("straight path geometry invariant");
 return {shape,b,paths:paths.length,coveredFineLinks:owner.size,faces,maximumSamePathLinksPerFace:maxSame,verified:true};
}

export function sum(v){return v.reduce(add,Q(0n))}

export function tiltMomentAudit(fields){
 if(!Array.isArray(fields)||!fields.length||fields.length>4||fields.some(f=>!f||!unitQuaternion(f.direction)||cmp(abs(rat(f.alpha)),Q(1n))>0))throw Error("1..4 polynomial Haar tilts");
 const basis=Array.from({length:8},(_,i)=>basisQuat(i%4).map(x=>i>=4?neg(x):x)),zero=()=>Array(4).fill(Q(0n)),one=basisQuat(0),expected=fields.reduce((s,f)=>qmul(s,f.direction.map(v=>mul(v,div(f.alpha,Q(4n))))),one),actual=zero();
 function rec(i,prod,w){if(i===fields.length){for(let j=0;j<4;j++)actual[j]=add(actual[j],mul(w,prod[j]));return}const f=fields[i];for(const u of basis){const dot=sum(u.map((x,j)=>mul(x,f.direction[j]))),p=div(add(Q(1n),mul(f.alpha,dot)),Q(8n));rec(i+1,qmul(prod,u),mul(w,p))}}
 rec(0,one,Q(1n));if(actual.some((x,i)=>cmp(x,expected[i])!==0))throw Error("noncentral product moment failed");
 return {fields,actual,expected,samples:8**fields.length,verified:true,scope:"exact polynomial tilted-Haar first moments (not exponential Wilson integrals)"};
}

export function binaryMinorantAudit(table,delta){
 delta=nonnegative(delta);if(cmp(delta,Q(1n))>=0||!Array.isArray(table)||table.length!==2||table.some(r=>!Array.isArray(r)||r.length!==2))throw Error("positive binary table and delta <1 required");
 const A=table.map(r=>r.map(positive)),rows=A.map(sum),cols=[add(A[0][0],A[1][0]),add(A[0][1],A[1][1])],Z=sum(rows),lo=sub(Q(1n),delta),hi=add(Q(1n),delta),alpha=div(lo,hi),q=sub(Q(1n),alpha);
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){const h=div(mul(Q(2n),A[i][j]),rows[i]);if(cmp(h,lo)<0||cmp(h,hi)>0||cmp(div(A[i][j],rows[i]),mul(alpha,div(cols[j],Z)))<0)throw Error("minorant hypothesis failed")}
 const r2=div(pow(sub(mul(A[0][0],A[1][1]),mul(A[0][1],A[1][0])),2),mul(mul(rows[0],rows[1]),mul(cols[0],cols[1])));
 if(cmp(r2,pow(q,2))>0)throw Error("maximal correlation comparison failed");
 return {table,delta,minorant:alpha,correlationUpper:q,actualSquaredCorrelation:r2,verified:true,scope:"exact finite conditional minorant diagnostic"};
}
