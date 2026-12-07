import {Q,add,sub,mul,div,cmp,pow,neg,min,max,abs,isqrt,serialize} from "./two-plaquettes.mjs";
import {vacuumCertificate,sqrtLo} from "./vacuum-renormalization.mjs";

export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nonnegative(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative rational required");return x}

export function shapeCheck(s){if(!Array.isArray(s)||s.length!==3||s.some(n=>typeof n!=="bigint"||n<9n))throw Error("three BigInt extents >=9 required");return [...s]}

export function ranks(shape){
 shape=shapeCheck(shape);const V=shape.reduce((a,b)=>a*b,1n),P=3n*V,pairs=P*(P-1n)/2n,even=shape.every(n=>n%2n===0n);
 return {shape,V,P,even,onePlaquette:P,sixRectangle:6n*V,sixChair:12n*V,sixTwisted:4n*V,sixTotal:22n*V,eightSimple:207n*V,edgeDisjointPairs:pairs-18n*V,vertexTouchPairs:30n*V,eightTotal:pairs+219n*V,thetaTotal:18n*V,nextFreeCasimir:even?28n:27n,scope:"free physical spaces, including all center sectors; extents >=9"};
}

export function pairSectors(kind){
 if(kind==="adjacent")return {kind,components:[{casimir:18,weight:Q(1n,4n)},{casimir:26,weight:Q(3n,4n)}],norm:Q(1n),meanCasimir:Q(24n)};
 if(kind==="disjoint")return {kind,components:[{casimir:24,weight:Q(1n)}],norm:Q(1n),meanCasimir:Q(24n)};
 if(kind==="self")return {kind,components:[{casimir:0,weight:Q(1n)},{casimir:32,weight:Q(1n)}],norm:Q(2n),meanCasimir:Q(16n)};
 throw Error("adjacent, disjoint or self required")
}

export function threshold(e){e=nonnegative(e);if(cmp(e,Q(1n,2n))>=0)throw Error("epsilon <1/2");return mul(Q(3n,128n),sub(Q(1n),pow(sub(Q(1n),mul(Q(2n),e)),2)))}

export function bands(kappa,lambda,shape=[10n,10n,10n],bits=64){
 const r=ranks(shape),v=vacuumCertificate(kappa,lambda,bits),base={ranks:r,vacuum:v,certified:false,fullSpatialRGCertified:false,weakSpatialCouplingGapCertified:false,continuumCertified:false};
 if(!v.certified)return {...base,reason:"vacuum disk exceeded"};
 const e=div(v.rhoUpper,Q(2n)),scale=mul(Q(2n),v.kappa),C=[12n,18n,24n,26n,r.nextFreeCasimir],counts=[r.onePlaquette,r.sixTotal,r.eightTotal,r.thetaTotal],bounds=C.map(c=>[mul(Q(c),sub(Q(1n),e)),mul(Q(c),add(Q(1n),e))]),gaps=bounds.slice(0,-1).map((b,i)=>sub(bounds[i+1][0],b[1])),rows=C.slice(0,-1).map((c,i)=>({casimir:c,rank:counts[i],dimensionlessInterval:bounds[i],physicalInterval:bounds[i].map(x=>div(x,scale)),isolated:(i===0||gaps[i-1][0]>0n)&&gaps[i][0]>0n,sufficientProductThreshold:threshold(Q(C[i+1]-c,C[i+1]+c))}));
 const separation=sub(mul(Q(2n),bounds[0][0]),bounds[1][1]);
 return {...base,certified:true,epsilon:e,bands:rows,allFourIsolated:rows.every(b=>b.isolated),twoPlaquetteEnergySeparationLower:div(max(Q(0n),separation),scale),sixBandBelowTwiceFirstGapCertified:separation[0]>0n&&rows[0].isolated&&rows[1].isolated,scope:"finite-volume cluster counts only when isolated; not an infinite-volume scattering theorem"};
}

export function verifyBands(k,l,s,c){try{return serialize(c)===serialize(bands(k,l,s,c.vacuum.bits))}catch{return false}}

export function params(){const T=Q(45n,8192n);return {diskT:T,epsilonAtDisk:Q(1n,16n),energyDiskRadius:Q(1n),correctionNormAtDisk:Q(2n),subbandProductUpper:div(pow(T,2),Q(128n)),matrixInverseNormFactor:Q(4n)}}

export function sixSubbands(kappa,lambda,shape=[10n,10n,10n],bits=64){
 const b=bands(kappa,lambda,shape,bits),p=params(),base={bands:b,parameters:p,certified:false,continuumCertified:false,fullSpatialRGCertified:false};
 if(!b.certified)return {...base,reason:"vacuum disk unavailable"};
 const t=b.vacuum.t,u=div(t,p.diskT);
 if(cmp(t,p.subbandProductUpper)>0||!b.bands[1].isolated)return {...base,t,u,reason:"outside sufficient separated-subband interval"};
 const eta=div(mul(Q(2n),pow(u,2)),sub(Q(1n),u)),rad=mul(Q(8n),eta),root=sqrtLo(Q(3n),bits),rootHi=add(root,Q(1n,1n<<BigInt(bits))),scale=mul(Q(2n),b.vacuum.kappa),centers=[neg(rootHi),Q(-1n),Q(0n),Q(1n),root],upper=[neg(root),Q(-1n),Q(0n),Q(1n),rootHi],mult=[1n,3n,14n,3n,1n],rows=centers.map((x,i)=>({slopeInterval:[x,upper[i]],rank:mult[i]*b.ranks.V,dimensionlessInterval:[sub(add(Q(18n),mul(t,x)),rad),add(add(Q(18n),mul(t,upper[i])),rad)],physicalInterval:[div(sub(add(Q(18n),mul(t,x)),rad),scale),div(add(add(Q(18n),mul(t,upper[i])),rad),scale)]}));
 if(t[0]&&!(cmp(rad,div(t,Q(4n)))<0&&cmp(add(mul(Q(2n),t),rad),Q(1n))<0))throw Error("contour margin invariant");
 return {...base,certified:true,t,u,taylorRemainderUpper:eta,dimensionlessRadius:rad,physicalRadius:div(rad,scale),subbands:rows,distinctSubbands:t[0]>0n,scope:"actual first-order six-loop subclusters with quadratic error; at t=0 only total rank"};
}

export function verifySix(k,l,s,c){try{return serialize(c)===serialize(sixSubbands(k,l,s,c.bands.vacuum.bits))}catch{return false}}

export function key(x){return x.join(",")}

export function coords(x){return x.split(",").map(Number)}

export function lex(a,b){return a[0]-b[0]||a[1]-b[1]||a[2]-b[2]}

export function plus(a,b){return a.map((v,i)=>v+b[i])}

export function minus(a,b){return a.map((v,i)=>v-b[i])}

export function directions(){return [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]}

export function spans(p){return [0,1,2].map(i=>Math.max(...p.map(x=>x[i]))-Math.min(...p.map(x=>x[i])))}

export function origin(p){return [0,1,2].map(i=>Math.min(...p.map(x=>x[i])))}

export function cycles(len){
 if(![4,6,8].includes(len))throw Error("cycle length 4,6,8 required");
 const rows=[],start=[0,0,0],seen=new Set([key(start)]),dirs=directions();
 function rec(path){const x=path.at(-1),d=x.reduce((s,v)=>s+Math.abs(v),0);if(d>len-path.length+1)return;if(path.length===len){if(d===1&&lex(path[1],x)<0)rows.push(path);return}for(const v of dirs){const y=plus(x,v),k=key(y);if(lex(y,start)>0&&!seen.has(k)){seen.add(k);rec([...path,y]);seen.delete(k)}}}
 rec([start]);return rows
}

export function edges(path){
 return path.map((x,i)=>{const y=path[(i+1)%path.length],p=lex(x,y)<0,mu=x.findIndex((v,j)=>v!==y[j]);if(mu<0||x.reduce((s,v,j)=>s+Math.abs(v-y[j]),0)!==1)throw Error("unit loop edge required");return {k:key(p?x:y)+":"+mu,a:key(p?x:y),b:key(p?y:x),s:p?1:-1}})
}

export function loopKey(path){return edges(path).map(e=>e.k).sort().join("|")}

export function cubeKey(p){return loopKey(p.map(x=>minus(x,origin(p))))}

export function loopType(path){
 const s=spans(path);if(s.includes(0))return "rectangle";
 const set=new Set(path.map(key)),min=origin(path),missing=[];for(let i=0;i<8;i++){const x=min.map((v,j)=>v+((i>>j)&1));if(!set.has(key(x)))missing.push(x)}
 if(missing.length!==2)throw Error("six loop cube classification");
 return missing[0].reduce((s,v,j)=>s+Math.abs(v-missing[1][j]),0)===1?"chair":"twisted"
}

export function loopFrom(es){
 const M=new Map();for(const e of es)for(const [a,b] of [[e.a,e.b],[e.b,e.a]]){if(!M.has(a))M.set(a,[]);M.get(a).push(b)}
 if(!M.size||M.size!==es.length||[...M.values()].some(v=>v.length!==2))return null;
 const root=[...M.keys()][0],path=[root];let prev=null,x=root;while(true){const y=M.get(x).find(y=>y!==prev);if(y===root)break;if(path.includes(y))return null;path.push(y);prev=x;x=y}
 return path.length===es.length?path.map(coords):null
}

export function flips(path){
 const E=edges(path),M=new Map(E.map(e=>[e.k,e])),faces=new Map(),dirs=directions();
 for(const e of E){const x=coords(e.a),mu=Number(e.k.split(":")[1]);for(let nu=0;nu<3;nu++)if(nu!==mu)for(const s of [-1,1]){const u=dirs[2*mu],v=dirs[2*nu+(s===-1?1:0)],p=[x,plus(x,u),plus(plus(x,u),v),plus(x,v)],ed=edges(p);faces.set(loopKey(p),{p,ed})}}
 const out=[];for(const {p,ed} of faces.values()){const common=ed.filter(e=>M.has(e.k));if(common.length!==2)continue;const diff=[...E.filter(e=>!ed.some(f=>f.k===e.k)),...ed.filter(e=>!M.has(e.k))],newp=loopFrom(diff);if(newp)out.push({p,newp,sharedAdjacent:common[0].a===common[1].a||common[0].a===common[1].b||common[0].b===common[1].a||common[0].b===common[1].b})}return out
}

export function haarLoops(paths){
 const loops=paths.map(edges),all=new Map(),count=new Map();for(const e of loops.flat()){all.set(e.k,e);count.set(e.k,(count.get(e.k)||0)+1)}
 if([...count.values()].some(n=>n!==2))throw Error("each link must occur twice");
 const parent=new Map(),root=x=>{if(!parent.has(x))parent.set(x,x);while(parent.get(x)!==x)x=parent.get(x);return x},vals=new Map(),free=[];
 for(const e of all.values()){const x=root(e.a),y=root(e.b);if(x===y)free.push(e.k);else {parent.set(x,y);vals.set(e.k,1)}}
 if(free.length>8)throw Error("quadrature budget");
 const mult=[[1,2,3,4],[2,-1,4,-3],[3,-4,-1,2],[4,3,-2,-1]],qmul=(a,b)=>Math.sign(a)*Math.sign(b)*mult[Math.abs(a)-1][Math.abs(b)-1],inv=a=>Math.abs(a)===1?a:-a;let sum=0;
 function rec(i){if(i===free.length){let p=1;for(const loop of loops){let q=1;for(const e of loop){const a=vals.get(e.k);q=qmul(q,e.s===1?a:inv(a))}p*=Math.abs(q)===1?q:0}sum+=p;return}for(let j=1;j<=4;j++){vals.set(free[i],j);rec(i+1)}}
 rec(0);return {integral:Q(BigInt(sum),4n**BigInt(free.length)),cycleRank:free.length,quadraticSamples:4**free.length}
}

export function geometryAudit(){
 const hist={},templates={};for(const n of [4,6,8]){const a=cycles(n),h={};for(const p of a){const k=spans(p).sort((a,b)=>a-b).join(",");h[k]=(h[k]||0)+1}hist[n]={count:a.length,spans:h};templates[n]=a}
 const six=templates[6],chairs=six.filter(p=>loopType(p)==="chair"),twists=six.filter(p=>loopType(p)==="twisted"),rect=six.filter(p=>loopType(p)==="rectangle"),lookup=new Map(twists.map((p,i)=>[cubeKey(p),i])),B=chairs.map(()=>Array(4).fill(0));
 let checked=0;for(const p of six){const type=loopType(p),f=flips(p),expected=type==="chair"?2:type==="twisted"?6:0;if(f.length!==expected)throw Error("six flip degree");
 for(const {p:face,newp,sharedAdjacent} of f){const val=haarLoops([p,face,newp]);if(!sharedAdjacent||key(origin(p))!==key(origin(newp))||loopType(newp)!==(type==="chair"?"twisted":"chair")||cmp(val.integral,Q(1n,16n))!==0)throw Error("flip geometry/Haar coefficient");checked++;if(type==="chair"){const i=chairs.indexOf(p),j=lookup.get(cubeKey(newp));if(j===undefined||B[i][j])throw Error("cube index");B[i][j]=1}}
 }
 const G=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>B.reduce((s,row)=>s+row[i]*row[j],0)));
 if(hist[4].count!==3||hist[6].count!==22||hist[8].count!==207||chairs.length!==12||twists.length!==4||rect.length!==6||G.some((r,i)=>r.some((v,j)=>v!==(i===j?6:2))))throw Error("cycle or Gram count");
 return {hist,sixTypes:{rectangle:rect.length,chair:chairs.length,twisted:twists.length},verifiedDirectedFlips:checked,incidence:B,gram:G,firstOrderHopping:Q(-1n,2n),verified:true}
}

export function square(x,y=0,z=0){return [[x,y,z],[x+1,y,z],[x+1,y+1,z],[x,y+1,z]]}

export function resonanceAudit(){
 const p=square(0),q=square(2),r=square(1),loop=[[0,0,0],[1,0,0],[2,0,0],[3,0,0],[3,1,0],[2,1,0],[1,1,0],[0,1,0]],val=haarLoops([p,q,r,loop]),matrixElement=mul(Q(-16n),val.integral);
 if(cmp(matrixElement,Q(-1n,4n))!==0)throw Error("two-particle resonance coefficient");
 return {input:"two edge-disjoint fundamental plaquettes",output:"single fundamental 1x3 rectangular loop",bothCasimir:24,interveningPlaquette:r,haarNormalizedTraceIntegral:val.integral,dimensionlessFirstOrderMatrixElement:matrixElement,verified:true}
}
