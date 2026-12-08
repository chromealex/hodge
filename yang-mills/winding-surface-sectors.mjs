import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive");return x}

export function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("integer budget");return x}

export function ceilQ(x){x=nn(x);return (x[0]+x[1]-1n)/x[1]}

export function sum(x){return x.reduce(add,Q(0n))}

export function parity(x){let z=0;while(x){z^=1;x&=x-1n}return z}

export function span(rows){let S=new Set([0n]);for(const x of rows)for(const y of [...S])S.add(x^y);return S}

export function solve(rows,edgeCount,bits){
 if(!Number.isSafeInteger(edgeCount)||edgeCount<0||edgeCount>10000||!Number.isSafeInteger(bits)||bits<1||bits>3)throw Error("linear algebra budget");
 const piv=new Map(),rest=[];
 for(const raw of rows){let {edge,twist,rhs}=raw;if(typeof edge!=="bigint"||edge<0n||(edge>>BigInt(edgeCount))||typeof twist!=="bigint"||twist<0n||twist>=(1n<<BigInt(bits))||![0,1].includes(rhs))throw Error("invalid F2 row");
 while(edge){const i=edge.toString(2).length-1;if(!piv.has(i)){piv.set(i,{edge,twist,rhs});break}const p=piv.get(i);edge^=p.edge;twist^=p.twist;rhs^=p.rhs}
 if(!edge)rest.push({twist,rhs})}
 const H=span(rest.map(r=>r.twist)),allowed=[];for(let t=0n;t<(1n<<BigInt(bits));t++)if(rest.every(r=>parity(t&r.twist)===r.rhs))allowed.push(t);
 const multiplicity=1n<<BigInt(edgeCount-piv.size),characters=Array.from({length:1<<bits},(_,i)=>allowed.reduce((a,t)=>a+(parity(BigInt(i)&t)?-1n:1n),0n)*multiplicity);
 return {rank:piv.size,homology:[...H].sort((a,b)=>a<b?-1:a>b?1:0),allowed,multiplicity,characters,compatible:allowed.length>0};
}

export function lattice(shape){
 if(!Array.isArray(shape)||shape.length<2||shape.length>4||shape.some(x=>!Number.isSafeInteger(x)||x<2)||shape.reduce((a,b)=>a*b,1)>512)throw Error("geometry budget");
 const d=shape.length,t=d-1,V=shape.reduce((a,b)=>a*b,1),stride=shape.map((_,i)=>shape.slice(0,i).reduce((a,b)=>a*b,1)),coord=(x,i)=>Math.floor(x/stride[i])%shape[i],step=(x,i)=>coord(x,i)===shape[i]-1?x-(shape[i]-1)*stride[i]:x+stride[i],faces=[];
 for(let x=0;x<V;x++)for(let i=0;i<d;i++)for(let j=i+1;j<d;j++){const edges=[d*x+i,d*step(x,i)+j,d*step(x,j)+i,d*x+j],edge=edges.reduce((a,e)=>a^(1n<<BigInt(e)),0n),twist=j===t&&coord(x,t)===shape[t]-1&&coord(x,i)===shape[i]-1?1n<<BigInt(i):0n;faces.push({x,i,j,edges,edge,twist,coords:shape.map((_,k)=>coord(x,k))})}
 return {shape,d,t,V,edgeCount:d*V,faces}
}

export function geometryAudit(shape){
 const G=lattice(shape),{d,t,V,edgeCount,faces}=G,inc=Array.from({length:edgeCount},()=>[]);
 for(let n=0;n<faces.length;n++){const f=faces[n];if(new Set(f.edges).size!==4)throw Error("degenerate plaquette");for(const e of f.edges)inc[e].push(n)}
 let degree=0;for(let n=0;n<faces.length;n++){const neigh=new Set(faces[n].edges.flatMap(e=>inc[e]));neigh.delete(n);degree=Math.max(degree,neigh.size)}
 if(degree>4*(2*(d-1)-1)||inc.some(a=>a.length!==2*(d-1)))throw Error("incidence");
 const surfaces=[];
 for(let i=0;i<t;i++){
 const sheet=faces.filter(f=>f.i===i&&f.j===t&&f.coords.every((c,j)=>j===i||j===t||c===0)),boundary=sheet.reduce((a,f)=>a^f.edge,0n),winding=sheet.reduce((a,f)=>a^f.twist,0n);
 if(boundary||winding!==(1n<<BigInt(i))||sheet.length!==shape[i]*shape[t])throw Error("flat winding sheet");
 // Each translated seam cocycle differs from the original by an edge coboundary.
 for(let v=0;v<shape[t];v++)for(let u=0;u<shape[i];u++){
 const rows=faces.map(f=>({edge:f.edge,twist:0n,rhs:Number(Boolean(f.twist&(1n<<BigInt(i))))^Number(f.i===i&&f.j===t&&f.coords[t]===v&&f.coords[i]===u)}));
 if(!solve(rows,edgeCount,1).compatible)throw Error("translated seam not cohomologous");
 }
 const rows=sheet.map(f=>({edge:f.edge,twist:f.twist,rhs:0})),H=solve(rows,edgeCount,t).homology;
 if(H.length!==2||!H.includes(1n<<BigInt(i)))throw Error("sheet homology");
 surfaces.push({direction:i,minimumArea:sheet.length,seamArea:V/sheet.length,translatedSeams:shape[i]*shape[t],homology:H});
 }
 return {shape,vertices:V,edges:edgeCount,plaquettes:faces.length,faceConflictDegree:degree,surfaces,verified:true};
}

export function surfaceBudget(beta,shape,chi,a=Q(1n),K=24){
 beta=nn(beta);a=pos(a);if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>typeof x!=="bigint"||x<2n)||typeof chi!=="bigint"||chi<1n||chi>7n)throw Error("three spatial extents and nonzero character");if(!Number.isSafeInteger(K)||K<4||K>64)throw Error("log precision");
 const V=shape.reduce((x,y)=>x*y,1n),k=ceilQ(div(mul(Q(2n),beta),logBounds(Q(2n),K)[0])),p=k<=4096n?min(mul(Q(2n),beta),sub(Q(1n),Q(1n,1n<<k))):Q(1n),z=mul(Q(80n),p),subcritical=cmp(z,Q(1n))<0;
 const directions=shape.flatMap((L,i)=>{if(!(chi&(1n<<BigInt(i))))return [];const A=V/L,e=k*A,cut=e<=4096n?div(Q(L,1n<<e),a):null,area=subcritical?div(mul(Q(L),sub(Q(1n),z)),a):null;return [{direction:i,length:L,transverseArea:A,missingCellExponent:e,minimumAreaPerTime:L,cutGapLower:cut,cutGapExpression:`${L} * 2^(-${e}) / a`,connectedSurfaceGapLower:area}]});
 const available=directions.flatMap(x=>[x.cutGapLower,x.connectedSurfaceGapLower]).filter(x=>x!==null),best=available.reduce(max,Q(0n));
 return {beta,shape,chi,a,K,occupationUpper:p,connectedSetGrowth:80,subcritical,directions,physicalOddSectorGapLower:best,actualFiniteWilsonSectorBound:true,uniformWeakCouplingCertified:false,fullYangMillsGapCertified:false,scope:"actual finite-volume odd center sectors only; conservative Bernoulli domination; no even-sector or continuum bound"};
}

export function verifyBudget(beta,shape,chi,a,c){try{return serialize(c)===serialize(surfaceBudget(beta,shape,chi,a,c.K))}catch{return false}}

export function finiteExpansionAudit(){
 const G=lattice([2,2]),{faces,edgeCount}=G,v=[Q(1n,2n),Q(2n,3n),Q(3n,2n),Q(5n,4n)],rhs=[0,1,0,0],direct=[Q(0n),Q(0n)],expanded=[Q(0n),Q(0n)];let occWeight=Q(0n),fullHWeight=Q(0n),signedFull=Q(0n);
 for(let t=0n;t<2n;t++)for(let s=0n;s<(1n<<BigInt(edgeCount));s++){
 let w=Q(1n);for(let j=0;j<faces.length;j++){const f=faces[j];if((parity(f.edge&s)^parity(f.twist&t))===rhs[j])w=mul(w,add(Q(1n),v[j]))}
 direct[0]=add(direct[0],w);direct[1]=add(direct[1],t?neg(w):w);
 }
 const weights=[];
 for(let m=0;m<1<<faces.length;m++){let w=Q(1n);const rows=[];for(let j=0;j<faces.length;j++)if(m&(1<<j)){w=mul(w,v[j]);rows.push({...faces[j],rhs:rhs[j]})}const c=solve(rows,edgeCount,1),even=mul(w,Q(c.characters[0])),odd=mul(w,Q(c.characters[1]));expanded[0]=add(expanded[0],even);expanded[1]=add(expanded[1],odd);occWeight=add(occWeight,even);
 if(c.homology.includes(1n)){fullHWeight=add(fullHWeight,even);signedFull=add(signedFull,odd)}else if(odd[0])throw Error("nonwinding contributes");
 weights.push(even);
 }
 for(let m=0;m<weights.length;m++)for(let j=0;j<faces.length;j++)if(!(m&(1<<j))){const z=add(weights[m],weights[m|(1<<j)]);if(z[0]&&cmp(div(weights[m|(1<<j)],z),div(v[j],add(Q(1n),v[j])))>0)throw Error("conditional domination")}
 if(direct.some((x,i)=>cmp(x,expanded[i]))||cmp(signedFull,expanded[1])||cmp(max(expanded[1],neg(expanded[1])),fullHWeight)>0||expanded[1][0]>=0n)throw Error("signed surface expansion");
 return {geometry:G.shape,direct,expanded,windingProbability:div(fullHWeight,occWeight),signedRatio:div(expanded[1],expanded[0]),verified:true,scope:"exact signed finite 2D plaquette algebra with fixed couplings; may be negative before averaging continuous Wilson fields"};
}
