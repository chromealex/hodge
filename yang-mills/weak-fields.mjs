import {Q,add,sub,mul,div,cmp,pow,min,max,serialize} from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
import {lattice,shift,edge,plaquetteEdges,plaquette,field,qMul,qDot,gaugeTransform} from "./lattice.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(x[0],x[1])}

export function sizes(shape){if(!Array.isArray(shape)||shape.length!==4||shape.some(n=>typeof n!=="bigint"||n<2n))throw Error("four BigInt extents >=2 required");return [...shape]}

export function counts(shape){
 shape=sizes(shape);
 const V=shape.reduce((a,b)=>a*b,1n),wrap=shape.reduce((a,b)=>a+V/b,0n),openLinks=4n*V-wrap,openFaces=shape.reduce((s,n,i)=>s+shape.slice(i+1).reduce((a,m)=>a+V/n/m*(n-1n)*(m-1n),0n),0n);
 return {shape,sites:V,links:4n*V,faces:6n*V,treeLinks:V-1n,freeLinks:3n*V+1n,wrapLinks:wrap,openLinks,openFaces,independentFaces:openLinks-V+1n,isotropic:shape.every(n=>n===shape[0])};
}

export function certificate(beta,shape,K=24){
 beta=rat(beta);if(cmp(beta,Q(8n))<0||!Number.isSafeInteger(K)||K<1||K>128)throw Error("beta >=8 and log precision 1..128 required");
 const G=counts(shape),l2=logBounds(Q(2n),K)[1],lscale=logBounds(div(beta,Q(8n)),K)[1];
 const budget=add(Q(1n),add(mul(Q(12n*G.freeLinks,G.faces),l2),mul(Q(3n*G.wrapLinks,2n*G.faces),lscale)));
 const slope=mul(Q(7n,8n),beta),uncapped=div(budget,slope),mean=min(Q(2n),uncapped),oneFace=min(Q(2n),mul(Q(G.isotropic?1n:6n),mean));
 return {beta,K,geometry:G,logRatioPerFaceUpper:budget,chernoffSlope:slope,meanDefectUpper:mean,oneFaceDefectUpper:oneFace,thermodynamicMeanDefectUpper:min(Q(2n),div(add(Q(1n),mul(Q(6n),l2)),slope)),physicalGapCertified:false,continuumCertified:false,scope:"unconditional periodic Wilson Gibbs estimate; thermodynamic bound for the mean when all extents diverge, individual face bound uses isotropic symmetry or factor six"};
}

export function verify(beta,shape,c){try{return serialize(c)===serialize(certificate(beta,shape,c.K))}catch{return false}}

export function densityTail(c,u){
 u=rat(u);if(cmp(u,Q(0n))<0||cmp(u,Q(2n))>0)throw Error("defect density in [0,2] required");
 const excess=sub(mul(c.chernoffSlope,u),c.logRatioPerFaceUpper);
 const exponent=mul(Q(c.geometry.faces),max(Q(0n),excess)),k=exponent[0]/exponent[1];
 return {threshold:u,exponentialRateLower:exponent,dyadicExponent:k,probabilityUpper:k<=4096n?Q(1n,1n<<k):null,scope:"volume-wide mean defect event; not a conditional bound on a connected bad cluster"};
}

export function badFractionTail(c,chord,fraction){
 chord=rat(chord);fraction=rat(fraction);if(cmp(chord,Q(0n))<=0||cmp(chord,Q(2n))>0||cmp(fraction,Q(0n))<0||cmp(fraction,Q(1n))>0)throw Error("chord in (0,2], fraction in [0,1]");
 return {...densityTail(c,mul(fraction,div(pow(chord,2),Q(2n)))),chord,fraction,scope:"probability that at least this fraction of faces has chord >= threshold; not sparse-cluster suppression"};
}

export function blockBound(c,shape,chord){
 const G=counts(shape);chord=rat(chord);if(shape.some((n,i)=>n>c.geometry.shape[i])||cmp(chord,Q(0n))<=0||cmp(chord,Q(2n))>0)throw Error("open block must fit torus and chord in (0,2]");
 const S=shape.slice(1).reduce((a,n)=>a+n-1n,0n),H=shape.slice(1).reduce((a,n)=>a*n,1n),C=S*H;
 const perFace=min(Q(1n),div(mul(Q(2n),c.oneFaceDefectUpper),pow(chord,2))),failure=min(Q(1n),mul(Q(G.independentFaces),perFace)),linkChord=min(Q(2n),mul(Q(S),chord));
 const chart=cmp(linkChord,Q(1n))<=0,base={block:G,chord,selectedFaceCount:G.independentFaces,axialDepth:S,fiberSize:H,quadraticCoercivityConstant:C,badFaceProbabilityUpper:perFace,badBlockProbabilityUpper:failure,goodBlockProbabilityLower:sub(Q(1n),failure),linkChordUpper:linkChord,smallLogChartCertified:chart,physicalGapCertified:false};
 if(!chart)return {...base,reason:"link chord estimate does not enter the chosen log chart"};
 const t=mul(Q(2n),linkChord),per=mul(Q(32n),pow(t,3)),rel=mul(Q(96n*C),t);
 return {...base,logNormUpper:t,defectQuadraticErrorPerFaceUpper:per,blockActionErrorUpper:mul(mul(Q(G.openFaces),c.beta),per),relativeQuadraticErrorUpper:rel,positiveQuadraticComparison:cmp(rel,Q(1n))<0,reason:"deterministic on selected-plaquette good event; its probability bound can be vacuous"};
}

export function coords(L,x){return L.shape.map((n,i)=>Math.floor(x/L.strides[i])%n)}

export function openGeometry(shape){
 if(!Array.isArray(shape)||shape.length!==4||shape.some(n=>!Number.isSafeInteger(n)||n<2)||shape.reduce((a,b)=>a*b,1)>100000)throw Error("four extents >=2 and open diagnostic budget <=100000 sites required");
 const L=lattice(shape),tree=[],parents=Array(L.sites).fill(null),open=[],faces=[],selected=[],relation=new Map();
 for(let x=1;x<L.sites;x++){const c=coords(L,x);let nu=3;while(!c[nu])nu--;const y=x-L.strides[nu],e=edge(L,y,nu);tree.push(e);parents[x]={y,e}}
 const treeSet=new Set(tree);
 for(let x=0;x<L.sites;x++){const c=coords(L,x);for(let mu=0;mu<4;mu++){
  if(c[mu]===shape[mu]-1)continue;const e=edge(L,x,mu);open.push(e);
  if(!treeSet.has(e)){let nu=3;while(nu>mu&&!c[nu])nu--;if(nu<=mu)throw Error("non-tree link without transverse predecessor");const y=x-L.strides[nu],p=[y,mu,nu],prev=edge(L,y,mu);selected.push(p);relation.set(e,{prev,p})}
  for(let nu=mu+1;nu<4;nu++)if(c[nu]<shape[nu]-1)faces.push([x,mu,nu])
 }}
 return {L,tree,treeSet,parents,open,faces,selected,relation,free:open.filter(e=>!treeSet.has(e))};
}

export function chord(q){return Math.hypot(q[0]-1,...q.slice(1))}

export function qdist(a,b){return Math.hypot(...a.map((v,i)=>v-b[i]))}

export function axialGauge(G,U){
 if(!Array.isArray(U)||U.length!==G.L.edges||U.some(q=>!Array.isArray(q)||q.length!==4||q.some(x=>!Number.isFinite(x))||Math.abs(qDot(q,q)-1)>1e-9))throw Error("unit quaternion torus field required; open calculation ignores seams");
 const g=Array(G.L.sites);g[0]=[1,0,0,0];for(let x=1;x<G.L.sites;x++){const {y,e}=G.parents[x];g[x]=qMul(g[y],U[e])}
 return gaugeTransform(G.L,U,g);
}

export function axialAudit(G,U){
 const V=axialGauge(G,U),error=Array(G.L.edges).fill(0);let identityError=0,maxLinkChord=0,maxPathBudget=0,maxSelectedChord=0,maxDepth=0,relationError=0,violations=0;
 for(const e of G.tree)identityError=Math.max(identityError,chord(V[e]));
 for(const e of G.free){const {prev,p}=G.relation.get(e),d=chord(plaquette(G.L,U,...p)),gd=chord(plaquette(G.L,V,...p));error[e]=error[prev]+d;maxSelectedChord=Math.max(maxSelectedChord,d);relationError=Math.max(relationError,Math.abs(qdist(V[e],V[prev])-gd));let a=e,n=0;while(G.relation.has(a)){n++;a=G.relation.get(a).prev}maxDepth=Math.max(maxDepth,n);maxPathBudget=Math.max(maxPathBudget,error[e]);if(chord(V[e])>error[e]+1e-9)violations++}
 for(const e of G.open)maxLinkChord=Math.max(maxLinkChord,chord(V[e]));
 return {identityError,relationError,maxLinkChord,maxPathBudget,maxSelectedChord,maxDepth,violations,selectedCount:G.selected.length};
}

export function expImag(a){const n=Math.hypot(...a),s=n===0?1:Math.sin(n)/n;return [Math.cos(n),...a.map(v=>v*s)]}

export function quadraticAudit(G,A){
 if(!Array.isArray(A)||A.length!==G.L.edges||A.some(a=>!Array.isArray(a)||a.length!==3||a.some(x=>!Number.isFinite(x)))||G.tree.some(e=>Math.hypot(...A[e])>1e-14))throw Error("real algebra field with zero open tree links required");
 const U=A.map(expImag),S=G.L.shape.slice(1).reduce((s,n)=>s+n-1,0),H=G.L.shape.slice(1).reduce((s,n)=>s*n,1),C=S*H;
 let exact=0,quadratic=0,fieldNorm=0,t=0,maxError=0,violations=0;
 for(const e of G.open){const r=Math.hypot(...A[e]);fieldNorm+=r*r;t=Math.max(t,r)}
 for(const p of G.faces){const ids=plaquetteEdges(G.L,...p),v=[0,0,0];let sum=0;ids.forEach((e,i)=>{sum+=Math.hypot(...A[e]);for(let k=0;k<3;k++)v[k]+=(i<2?1:-1)*A[e][k]});
  const d=1-plaquette(G.L,U,...p)[0],q=v.reduce((s,x)=>s+x*x/2,0),err=Math.abs(d-q);exact+=d;quadratic+=q;maxError=Math.max(maxError,err);if(err>sum**3/2+1e-12)violations++;
 }
 return {exact,quadratic,fieldNorm,maxLogNorm:t,coercivityConstant:C,coercivityOK:fieldNorm<=2*C*quadratic+1e-10,relativeErrorUpper:96*C*t,relativeErrorOK:Math.abs(exact-quadratic)<=96*C*t*quadratic+1e-10,maxError,violations};
}

export function flatHolonomy(shape){
 const G=openGeometry(shape),L=G.L,U=field(L),q=[0,1,0,0];
 for(let x=0;x<L.sites;x++)if(coords(L,x)[0]===shape[0]-1)U[edge(L,x,0)]=q.slice();
 let maxPlaquetteChord=0;for(let x=0;x<L.sites;x++)for(let mu=0;mu<4;mu++)for(let nu=mu+1;nu<4;nu++)maxPlaquetteChord=Math.max(maxPlaquetteChord,chord(plaquette(L,U,x,mu,nu)));
 let w=[1,0,0,0];for(let k=0;k<shape[0];k++)w=qMul(w,U[edge(L,shift(L,0,0,k),0)]);
 return {maxPlaquetteChord,windingHolonomy:w,windingChord:chord(w),scope:"flat periodic connection need not be gauge-equivalent to identity"};
}
