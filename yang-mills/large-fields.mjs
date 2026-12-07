import { Q, add, sub, mul, div, cmp, pow, max, serialize } from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
import {certificate as weakCertificate} from "./weak-fields.mjs";
import { lattice, shift, edge, plaquette, field, rng, haar } from "./lattice.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(x[0],x[1])}

export function positiveCount(n){if(typeof n!=="bigint"||n<1n)throw Error("positive BigInt count required");return n}

export function expBound(x){
 x=max(Q(0n),rat(x));const k=x[0]/x[1];
 return {exponentialRateLower:x,dyadicExponent:k,probabilityUpper:k<=4096n?Q(1n,1n<<k):null};
}

export function certificate(beta,shape,delta,K=24){
 delta=rat(delta);
 if(cmp(delta,Q(0n))<=0||cmp(delta,Q(2n))>0||!Array.isArray(shape)||shape.length!==4||shape.some(n=>typeof n!=="bigint"||n<4n||n%4n))throw Error("chord in (0,2]; four extents divisible by four required");
 const weak=weakCertificate(beta,shape,K),V=weak.geometry.sites,tiles=V/16n,defect=div(pow(delta,2),Q(2n)),cost=mul(weak.chernoffSlope,defect),entropy=mul(Q(96n),weak.logRatioPerFaceUpper),R=max(Q(0n),sub(cost,entropy)),animalLog=logBounds(Q(80n),K)[1],clusterRate=sub(div(R,Q(4n)),animalLog);
 return {beta:weak.beta,shape:[...shape],delta,K,weak,tiles,faces:weak.geometry.faces,eligibleFacesPerTile:24,eligibleOriginsPerFace:4,originCount:16,defectLower:defect,costPerFace:cost,entropyPerTileUpper:entropy,jointRatePerFour:R,animalLogUpper:animalLog,clusterRateLower:clusterRate,nontrivialJoint:cmp(R,Q(0n))>0,exponentialClusterSuppression:cmp(clusterRate,Q(0n))>0,conditionalSuppressionCertified:false,physicalGapCertified:false,continuumCertified:false,scope:"unconditional full periodic Wilson Gibbs measure; reflection through sites"};
}

export function verify(beta,shape,delta,c){try{return serialize(c)===serialize(certificate(beta,shape,delta,c.K))}catch{return false}}

export function tileRate(c,j){
 if(!Number.isSafeInteger(j)||j<0||j>24)throw Error("tile count in [0,24] required");
 return max(Q(0n),sub(mul(Q(BigInt(j)),c.costPerFace),c.entropyPerTileUpper));
}

export function jointTail(c,k){
 k=positiveCount(k);if(k>c.faces)throw Error("set exceeds number of faces");const eligible=(k+3n)/4n;
 return {faces:k,guaranteedEligibleFaces:eligible,...expBound(mul(Q(eligible),c.jointRatePerFour)),scope:"any fixed distinct plaquette set; no independence or conditional bound"};
}

export function connectedTail(c,k,anywhere=false){
 k=positiveCount(k);if(k>c.faces||typeof anywhere!=="boolean")throw Error("invalid cluster size or anywhere flag");
 const raw=sub(jointTail(c,k).exponentialRateLower,mul(Q(k-1n),c.animalLogUpper));
 const union=anywhere?logBounds(Q(c.faces),c.K)[1]:Q(0n),bound=expBound(sub(raw,union));
 return {faces:k,anywhere,rootedAnimalDegreeUpper:20,rootedAnimalBase:80,rawRateLower:raw,volumeLogUpper:union,...bound,scope:"existence of a connected bad cluster of at least k faces; root is fixed unless anywhere=true"};
}

export function mod(a,n){return ((a%n)+n)%n}

export function numericShape(shape){
 if(!Array.isArray(shape)||shape.length!==4||shape.some(n=>!Number.isSafeInteger(n)||n<4||n%4))throw Error("four numeric extents divisible by four required");return [...shape];
}

export function canonical(shape,f){
 if(!Array.isArray(f)||f.length!==6||f.some(x=>!Number.isSafeInteger(x)))throw Error("face [x0,x1,x2,x3,mu,nu] required");
 let [mu,nu]=f.slice(4);if(mu<0||nu>3||mu>=nu)throw Error("ordered face axes required");
 return [...f.slice(0,4).map((x,i)=>mod(x,shape[i])),mu,nu];
}

export function tileOf(shape,f,origin){
 const d=f.slice(0,4).map((x,i)=>mod(x-origin[i],shape[i])),mu=f[4],nu=f[5];
 if(d.some((x,i)=>i!==mu&&i!==nu&&x%2!==1))return null;
 return d.map(x=>Math.floor(x/2)).join(",");
}

export function plan(shape,faces){
 shape=numericShape(shape);if(!Array.isArray(faces)||!faces.length||faces.length>100000)throw Error("nonempty bounded face list required");
 const F=faces.map(f=>canonical(shape,f));if(new Set(F.map(f=>f.join(","))).size!==F.length)throw Error("duplicate periodic face");
 const all=[];let best=null;
 for(let mask=0;mask<16;mask++){
  const origin=Array.from({length:4},(_,i)=>(mask>>i)&1),tiles=new Map();let count=0;
  for(const f of F){const key=tileOf(shape,f,origin);if(key===null)continue;tiles.set(key,(tiles.get(key)||0)+1);count++}
  const entries=[...tiles].sort(([a],[b])=>a<b?-1:a>b?1:0);
  if(entries.some(([,n])=>n>24))throw Error("eligible tile capacity violated");
  const row={origin,count,tiles:entries};
  all.push(row);if(!best||count>best.count)best=row;
 }
 if(all.reduce((a,b)=>a+b.count,0)!==4*F.length||best.count<Math.ceil(F.length/4))throw Error("origin counting invariant failed");
 return {shape,faceCount:F.length,allOrigins:all.map(({origin,count})=>({origin,count})),best};
}

export function plannedTail(c,faces){
 if(c.shape.some(n=>n>BigInt(Number.MAX_SAFE_INTEGER)))throw Error("geometry exceeds numeric budget");
 const P=plan(c.shape.map(Number),faces),rate=P.best.tiles.reduce((s,[,j])=>add(s,tileRate(c,j)),Q(0n));
 return {plan:P,...expBound(rate),scope:"actual origin and per-tile counts; unconditional"};
}

export function tileFaces(shape,origin,tile){
 shape=numericShape(shape);
 if(![origin,tile].every(a=>Array.isArray(a)&&a.length===4&&a.every(Number.isSafeInteger))||origin.some(x=>x<0||x>1)||tile.some((x,i)=>x<0||x>=shape[i]/2))throw Error("invalid tile or origin");
 const base=tile.map((x,i)=>2*x+origin[i]),out=[];
 for(let mu=0;mu<4;mu++)for(let nu=mu+1;nu<4;nu++)for(let a=0;a<2;a++)for(let b=0;b<2;b++){
  const x=base.map((v,i)=>v+(i===mu?a:i===nu?b:1));out.push(canonical(shape,[...x,mu,nu]))
 }
 return out;
}

export function reflectInTile(shape,f,origin,tile,axis){
 if(!Number.isSafeInteger(axis)||axis<0||axis>3||tileOf(shape,f,origin)!==tile.join(","))throw Error("face not eligible in tile");
 const y=[...f],base=origin[axis]+2*tile[axis],v=mod(f[axis]-base,shape[axis]);
 y[axis]=mod(base+2-v-(f[4]===axis||f[5]===axis?1:0),shape[axis]);
 return y;
}

export function frustratedExterior(shape=[4,4,4,4],targetDirection=1,side=1){
 shape=numericShape(shape);if(shape.reduce((a,b)=>a*b,1)>100000||!Number.isSafeInteger(targetDirection)||targetDirection<1||targetDirection>3||![1,-1].includes(side))throw Error("frustration diagnostic budget");
 const L=lattice(shape),U=field(L),x=0,e=edge(L,x,0),staples=[];
 for(let nu=1;nu<4;nu++)for(const d of [1,-1]){
  const other=edge(L,shift(L,x,nu,d),0),target=nu===targetDirection&&d===side;U[other]=[target?1:-1,0,0,0];staples.push({face:[d===1?x:shift(L,x,nu,-1),0,nu],opposite:other,target});
 }
 return {L,U,e,staples};
}

export function frustrationAudit(shape=[4,4,4,4],targetDirection=1,side=1){
 const G=frustratedExterior(shape,targetDirection,side),r=rng(931),samples=[[1,0,0,0],[-1,0,0,0],[0,1,0,0],...Array.from({length:12},()=>haar(r))];
 let maxError=0;
 for(const u of samples){G.U[G.e]=u;const values=G.staples.map(s=>({target:s.target,value:plaquette(G.L,G.U,...s.face)[0]}));maxError=Math.max(maxError,Math.abs(values.reduce((a,b)=>a+b.value,0)+4*u[0]),...values.map(v=>Math.abs(v.value-(v.target?1:-1)*u[0])))}
 return {stapleCount:G.staples.length,distinctOppositeLinks:new Set(G.staples.map(s=>s.opposite)).size,maxError,conditionalField:"-4 beta times scalar direction",targetDefect:"1-q0"};
}

export function frustrationBound(beta){
 beta=rat(beta);if(cmp(beta,Q(0n))<=0)throw Error("positive beta required");
 // P(q0>0 | exterior)<=4 exp(-2 beta); e^-x<=2^-floor(x).
 const x=mul(Q(2n),beta),k=x[0]/x[1],effective=k>2n?k-2n:0n;
 return {beta,goodEventUpperExpression:"min(1,4 exp(-2 beta))",goodDyadicExponent:effective,goodProbabilityUpper:effective<=4096n?Q(1n,1n<<effective):null,badProbabilityLower:effective<=4096n?sub(Q(1n),Q(1n,1n<<effective)):null,scope:"explicit single-free-link fixed exterior; bad event is target defect >=1; not a claim about all fully interior block events"};
}
