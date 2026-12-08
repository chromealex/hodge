import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {entropy,conditionalBudget} from "./component-decimation.mjs";
export function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("integer budget");return x}

export function shapeCheck(s,b){count(b,2n);if(!Array.isArray(s)||s.length!==4||s.some(x=>typeof x!=="bigint"||x<2n*b||x%b))throw Error("four extents divisible by b and >=2b");return [...s]}

export function counts(b){count(b,2n);const cellEdges=4n*b*(b+1n)**3n,deleted=4n*b*(b-1n)**3n,faces=6n*b*b*(b-1n)**2n;return {b,deletedPerCell:deleted,affectedFacesPerCell:faces,boundaryEdgesPerClosedCell:cellEdges-deleted,retainedFraction:Q(b**3n-(b-1n)**3n,b**3n),coarsePathFraction:Q(1n,b**3n),localAffectedFacesUpper:2n*faces+4n,cellFactorsPerBoundaryLinkUpper:2n,fullYangMillsGapCertified:false}}

export function budget(beta,b,j,K=24){const c=counts(b);count(j);const e=entropy(beta,c.deletedPerCell,K),p=conditionalBudget(beta,[c.deletedPerCell,c.deletedPerCell],4n,j);const n=[1n,(16n*beta[0]+beta[1]-1n)/beta[1],BigInt((c.localAffectedFacesUpper-1n).toString(2).length)+j+1n].reduce((a,b)=>a>b?a:b);return {...c,beta,j,K,componentEntropyUpper:e.entropyUpper,singleLinkTaylorDegree:n-1n,conservativeStage86Degree:p.firstOmittedDegree-1n,actualExactBlockMarginal:true,scope:"boundary skeleton at fixed b; per-cell entropy and single-retained-link conditional integration tolerance; no full marginal spectral comparison"}}

export function hierarchy(shape,b,B){shape=shapeCheck(shape,b);shapeCheck(shape,B);if(B%b)throw Error("nested aligned scales require b divides B");const c=counts(b),d=counts(B),V=shape.reduce((x,y)=>x*y,1n),n=V/b**4n,N=V/B**4n;return {shape,b,B,V,smallCells:n,largeCells:N,smallCellsPerLarge:(B/b)**4n,previousDeleted:n*c.deletedPerCell,finalDeleted:N*d.deletedPerCell,newDeleted:N*d.deletedPerCell-n*c.deletedPerCell,finalAffectedFaces:N*d.affectedFacesPerCell,retainedFraction:d.retainedFraction,scope:"exact nesting via Fubini; no claim uniform in growing block size"}}

export function obstruction(shape,b){shape=shapeCheck(shape,b);const V=shape.reduce((a,x)=>a*x,1n);return {shape,b,nonpathConnectedComponentLower:3n*V/shape.reduce((a,x)=>a<x?a:x),coarseLinks:4n*V/b**4n,coarsePathEdges:4n*V/b**3n,scope:"original conflict component contains all three tangential directions of a noncoarse coordinate hyperplane; not a no-go for other RG methods"}}

export function lattice(shape,b){
 if(!Number.isSafeInteger(b)||b<2||!Array.isArray(shape)||shape.length!==4||shape.some(x=>!Number.isSafeInteger(x)||x<2*b||x%b)||shape.reduce((a,x)=>a*x,1)>4096)throw Error("finite geometry budget");
 const V=shape.reduce((a,x)=>a*x,1),N=4*V,S=shape.map((_,i)=>shape.slice(0,i).reduce((a,x)=>a*x,1)),coord=(x,i)=>Math.floor(x/S[i])%shape[i],step=(x,i)=>coord(x,i)===shape[i]-1?x-(shape[i]-1)*S[i]:x+S[i],r=(x,i)=>[0,1,2,3].filter(j=>j!==i&&coord(x,j)%b===0).length,cell=x=>[0,1,2,3].map(i=>Math.floor(coord(x,i)/b)).join(","),edges=Array.from({length:N},(_,e)=>({id:e,base:Math.floor(e/4),dir:e%4,r:r(Math.floor(e/4),e%4),cell:cell(Math.floor(e/4))})),faces=[];
 for(let x=0;x<V;x++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)faces.push({base:x,i,j,cell:cell(x),ids:[4*x+i,4*step(x,i)+j,4*step(x,j)+i,4*x+j]});
 return {shape,b,V,N,S,coord,step,edges,faces,cell};
}

export function geometryAudit(shape,b){
 const g=lattice(shape,b),c=counts(BigInt(b)),blocks=new Map(),cellFor=x=>{if(!blocks.has(x))blocks.set(x,{deleted:0,faces:0,boundary:new Set()});return blocks.get(x)},touch=Array.from({length:g.N},()=>new Set()),untouched=Array(g.N).fill(0);
 for(const e of g.edges)if(!e.r)cellFor(e.cell).deleted++;
 for(const f of g.faces){const D=f.ids.filter(e=>!g.edges[e].r);if(D.length){if(D.some(e=>g.edges[e].cell!==f.cell))throw Error("cross-cell deleted face");const C=cellFor(f.cell);C.faces++;for(const e of f.ids)if(g.edges[e].r){C.boundary.add(e);touch[e].add(f.cell)}}else for(const e of f.ids)untouched[e]++}
 if(blocks.size!==g.V/b**4||[...blocks.values()].some(C=>BigInt(C.deleted)!==c.deletedPerCell||BigInt(C.faces)!==c.affectedFacesPerCell||BigInt(C.boundary.size)>c.boundaryEdgesPerClosedCell))throw Error("cell count");
 for(const e of g.edges)if(e.r){if(touch[e.id].size!==(e.r===1?2:0)||untouched[e.id]!==(e.r===1?4:6))throw Error("boundary incidence")}
 const removed=g.edges.filter(e=>!e.r).length,path=g.edges.filter(e=>e.r===3).length;
 if(cmp(Q(BigInt(g.N-removed),BigInt(g.N)),c.retainedFraction)||cmp(Q(BigInt(path),BigInt(g.N)),c.coarsePathFraction))throw Error("fractions");
 // Nonpath tangential hyperplane connectivity, direct graph traversal on plaquette conflict.
 const k=shape.indexOf(Math.min(...shape)),slice=new Set(g.edges.filter(e=>e.dir!==k&&g.coord(e.base,k)===1).map(e=>e.id)),adj=new Map([...slice].map(e=>[e,new Set()]));
 for(const f of g.faces)if(f.i!==k&&f.j!==k&&g.coord(f.base,k)===1)for(const e of f.ids)for(const v of f.ids)if(e!==v)adj.get(e).add(v);
 const queue=[[...slice][0]],seen=new Set(queue);for(let i=0;i<queue.length;i++)for(const v of adj.get(queue[i]))if(!seen.has(v)){seen.add(v);queue.push(v)}
 if(seen.size!==slice.size||[...slice].some(e=>g.edges[e].r===3)||BigInt(slice.size)!==obstruction(shape.map(BigInt),BigInt(b)).nonpathConnectedComponentLower)throw Error("coarse complement obstruction");
 // An untouched plaquette outside the path graph; a center flip on one of its nonpath edges changes its holonomy.
 const witness=g.faces.find(f=>f.ids.every(e=>g.edges[e].r>0)&&f.ids.some(e=>g.edges[e].r<3));if(!witness)throw Error("missing skeleton loop");
 const edge=witness.ids.find(e=>g.edges[e].r<3);
 // Center flip across each spatial seam: coarse straight products wind exactly once.
 for(let i=0;i<4;i++){const N=shape[i]/b;for(let x=0;x<g.V;x++)if([0,1,2,3].every(j=>g.coord(x,j)%b===0)){let v=x,hits=0;for(let n=0;n<b;n++){const e=4*v+i;if(g.edges[e].r!==3)throw Error("missing path");if(g.coord(v,i)===shape[i]-1)hits++;v=g.step(v,i)}if(hits!==Number(g.coord(x,i)/b===N-1))throw Error("center covariance")}}
 return {shape,b,vertices:g.V,cells:blocks.size,removed,retained:g.N-removed,coarsePathEdges:path,maxCellFactorsPerLink:Math.max(...touch.map(s=>s.size)),maxAffectedFacesPerCell:Number(c.affectedFacesPerCell),connectedNonpathWitness:slice.size,skeletonLoopWitness:{face:witness.ids,flippedEdge:edge,coarsePathsUnchanged:true},verified:true};
}

export function centerAudit(){ // integer quaternion path products, gauge transforms and seam sign
 const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]],conj=a=>[a[0],-a[1],-a[2],-a[3]],I=[1,0,0,0],A=[0,1,0,0],B=[0,0,1,0],C=[0,0,0,1],p=[A,B,C],g=[B,C,A,I],prod=x=>x.reduce(mul,I),u=prod(p),v=prod(p.map((q,i)=>mul(mul(g[i],q),conj(g[i+1])))),expected=mul(mul(g[0],u),conj(g[3])),flipped=prod(p.map((q,i)=>i===1?q.map(x=>-x):q));
 if(v.some((x,i)=>x!==expected[i])||flipped.some((x,i)=>x!==-u[i]))throw Error("path covariance");return {u,v,expected,flipped,verified:true};
}
