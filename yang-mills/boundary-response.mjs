import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function count(x,lo=2n){if(typeof x!=="bigint"||x<lo)throw Error("integer budget");return x}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function dimensions(b){
 count(b);const m=4n*b*(b-1n)**3n,v=(b-1n)**4n;
 return {b,deletedLinks:m,internalGaugeVertices:v,rawInteriorDimension:3n*m,gaugeTangentDimension:3n*v,normalDimension:3n*(m-v),boundaryResponseLimit:"fixed b, beta -> infinity",uniformInGrowingBlocks:false,fullYangMillsGapCertified:false};
}

export function responseBounds(b){
 count(b);return {b,tangentialEigenvalueLower:Q(8n,b*b),tangentialEigenvalueUpper:Q(20n,b*b),normalizedOppositeFaceMagnitudeLower:Q(1n,243n*b),normalizedOppositeFaceMagnitudeUpper:Q(1n,b),unnormalizedMagnitudeLower:Q(b*b,972n),unnormalizedMagnitudeUpper:Q(b*b,4n),conditionalOnFixedBlockLowTemperatureLimit:true,fullYangMillsGapCertified:false,scope:"actual limiting Hessian at identity; not a correlation or a physical energy"};
}

export function recurrence(b,mu){
 count(b);mu=nn(mu);if(b>4096n)throw Error("materialized recurrence <=4096");let u=Q(0n),v=Q(1n);
 for(let i=1n;i<b;i++){const w=sub(mul(add(Q(2n),mu),v),u);u=v;v=w}
 return {b,mu,Rb:v,responseMagnitude:div(Q(1n),v)};
}

export function exactMode(b){
 count(b);if(b!==2n&&b!==3n)throw Error("rational exact sine eigenvalue available for b=2,3");
 const mu=b===2n?Q(4n):Q(2n),r=recurrence(b,mu),c=responseBounds(b);
 if(cmp(r.responseMagnitude,c.normalizedOppositeFaceMagnitudeLower)<0||cmp(r.responseMagnitude,c.normalizedOppositeFaceMagnitudeUpper)>0)throw Error("mode bounds");
 return {...r,unnormalizedMagnitude:mul(r.responseMagnitude,Q(b**3n,4n)),verified:true};
}

export function derivativeBudget(beta,sharedFace=0n){
 beta=nn(beta);if(typeof sharedFace!=="bigint"||sharedFace<0n||sharedFace>1n)throw Error("shared face flag");
 return {beta,sharedFace,oneCellFirstDerivativeUpper:beta,oneCellMixedDerivativeUpper:add(mul(beta,Q(sharedFace)),pow(beta,2)),scope:"distinct unit boundary-link tangent directions in one cell; each active link is in only one affected face"};
}

export function boxGeometry(b){
 if(!Number.isSafeInteger(b)||b<2||b>4)throw Error("box diagnostic b=2..4");
 const L=b+1,V=L**4,coord=x=>[0,1,2,3].map(i=>Math.floor(x/L**i)%L),edges=[],idx=new Map(),interiorVertices=[];
 for(let x=0;x<V;x++){const c=coord(x);if(c.every(z=>z>0&&z<b))interiorVertices.push(x);for(let i=0;i<4;i++)if(c[i]<b){const inside=c.every((z,j)=>j===i||(z>0&&z<b));idx.set(`${x},${i}`,edges.length);edges.push({x,i,c,inside})}}
 const faces=[];
 for(let x=0;x<V;x++){const c=coord(x);for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(c[i]<b&&c[j]<b){
 const ids=[idx.get(`${x},${i}`),idx.get(`${x+L**i},${j}`),idx.get(`${x+L**j},${i}`),idx.get(`${x},${j}`)];
 const inside=ids.some(e=>edges[e].inside);if(inside!==c.every((z,k)=>k===i||k===j||(z>0&&z<b)))throw Error("face classification");faces.push({x,i,j,ids,inside})}}
 const d=dimensions(BigInt(b)),internal=edges.filter(e=>e.inside),inc=Array(edges.length).fill(0);
 for(const f of faces)if(f.inside)for(const e of f.ids)inc[e]++;
 if(BigInt(internal.length)!==d.deletedLinks||BigInt(interiorVertices.length)!==d.internalGaugeVertices||edges.some((e,i)=>!e.inside&&inc[i]>1))throw Error("box incidence");
 return {b,L,V,edges,idx,faces,interiorVertices,inc};
}

export function rankMod(A,p=1009){
 if(!A.length)return 0;const W=A.map(r=>r.map(x=>((x%p)+p)%p));let rank=0;
 for(let j=0;j<W[0].length&&rank<W.length;j++){let i=rank;while(i<W.length&&!W[i][j])i++;if(i===W.length)continue;[W[i],W[rank]]=[W[rank],W[i]];let u=1,x=W[rank][j],n=p-2;while(n){if(n%2)u=u*x%p;x=x*x%p;n=Math.floor(n/2)}for(let l=j;l<W[rank].length;l++)W[rank][l]=W[rank][l]*u%p;for(let k=rank+1;k<W.length;k++){const a=W[k][j];if(a)for(let l=j;l<W[k].length;l++)W[k][l]=(W[k][l]-a*W[rank][l]%p+p)%p}rank++}
 return rank;
}

export function complexAudit(b=2){
 if(b>3)throw Error("rank diagnostic b<=3");const g=boxGeometry(b),I=g.edges.map((e,i)=>e.inside?i:-1).filter(i=>i>=0),J=new Map(I.map((e,i)=>[e,i])),vmap=new Map(g.interiorVertices.map((x,i)=>[x,i])),D0=I.map(e=>{const E=g.edges[e],r=Array(vmap.size).fill(0);if(vmap.has(E.x))r[vmap.get(E.x)]--;const y=E.x+g.L**E.i;if(vmap.has(y))r[vmap.get(y)]++;return r}),D1=g.faces.filter(f=>f.inside).map(f=>{const r=Array(I.length).fill(0);f.ids.forEach((e,i)=>{if(J.has(e))r[J.get(e)]+=i<2?1:-1});return r});
 for(const r of D1)for(let j=0;j<vmap.size;j++){let x=0;for(let i=0;i<I.length;i++)x+=r[i]*D0[i][j];if(x)throw Error("relative d1 d0")}
 const grad=rankMod(D0),curl=rankMod(D1);if(grad!==vmap.size||curl!==I.length-vmap.size)throw Error("relative ranks");
 return {b,internalLinks:I.length,internalVertices:vmap.size,oneColorGradientRank:grad,oneColorCurlRank:curl,oneColorHarmonicDimension:I.length-grad-curl,verified:true,scope:"modular rank diagnostic; exact chain identity, not Wilson partition integration"};
}

export function scalarProfileAudit(b){
 if(b!==2&&b!==3)throw Error("exact profile b=2 or 3");const g=boxGeometry(b),mu=b===2?Q(4n):Q(2n),r=recurrence(BigInt(b),mu),R=n=>n===0?Q(0n):recurrence(BigInt(Math.max(2,n)),mu).Rb; // R_1 is handled explicitly below
 const seq=[Q(0n),Q(1n)];for(let j=1;j<b;j++)seq.push(sub(mul(add(Q(2n),mu),seq[j]),seq[j-1]));
 const u=seq.map(x=>div(x,seq[b])),v=[...u].reverse();
 // Use unnormalized rational sine shape (all interior entries 1 for b=2,3).
 const phi=k=>k>0&&k<b?Q(1n):Q(0n);
 const field=w=>g.edges.map(e=>e.i===0?mul(w[e.c[1]],mul(phi(e.c[2]),phi(e.c[3]))):Q(0n));
 const U=field(u),V=field(v),curl=(f,X)=>sub(add(X[f.ids[0]],X[f.ids[1]]),add(X[f.ids[2]],X[f.ids[3]]));
 const forms=(X,Y)=>sum(g.faces.filter(f=>f.inside).map(f=>mul(curl(f,X),curl(f,Y))));
 for(const X of [U,V]){const divs=g.edges.map(()=>Q(0n));for(const f of g.faces.filter(f=>f.inside)){const c=curl(f,X);f.ids.forEach((e,i)=>divs[e]=add(divs[e],i<2?c:neg(c)))}if(g.edges.some((e,i)=>e.inside&&divs[i][0]))throw Error("harmonic extension not stationary");}
 const mixed=forms(U,V),norm=Q(BigInt(b*(b-1)**2)),expected=neg(mul(norm,r.responseMagnitude));if(cmp(mixed,expected))throw Error("cross response");
 return {b,mu,normalizedMixedResponse:div(mixed,norm),oppositeFaceSquaredNorm:norm,mixedResponse:mixed,expected,verified:true,scope:"exact rational classical Wilson Hessian on actual cubical geometry; one color, not quantum spectrum"};
}
