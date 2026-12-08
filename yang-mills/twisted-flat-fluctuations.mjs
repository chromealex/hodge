import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {parity} from "./winding-surface-sectors.mjs";
export function shapeCheck(s){if(!Array.isArray(s)||s.length!==4||s.some(x=>typeof x!=="bigint"||x<2n))throw Error("four BigInt extents >=2 required");return [...s]}

export function twistCheck(t){if(typeof t!=="bigint"||t<0n||t>7n)throw Error("three-bit electric twist");return t}

export function shifts(t){twistCheck(t);if(!t)return [0n,0n,0n];return [8n,t,t|8n]}

export function dimensions(shape,t,regular=false){
 shape=shapeCheck(shape);twistCheck(t);if(typeof regular!=="boolean"||regular&&t)throw Error("regular commuting flag only for untwisted vacuum");
 const V=shape.reduce((x,y)=>x*y,1n),h=t?0n:regular?1n:3n,maxL=shape.reduce((a,b)=>a>b?a:b);
 return {shape,t,V,regularUntwisted:regular,adjointShiftMasks:regular?null:shifts(t),parallelColorModes:h,rawDimension:12n*V,gaugeOrbitDimension:3n*V-h,harmonicDimension:4n*h,hessianRank:9n*V-3n*h,zeroDimension:3n*V+3n*h,twistedNormalGapLower:t?Q(4n,maxL*maxL):null,scope:"exact classical corrected-flat Wilson Hessian, not quantum physical energy"};
}

export function laplaceBudget(shape,t){
 twistCheck(t);if(!t)throw Error("nonzero twist");const tw=dimensions(shape,t),un=dimensions(shape,0n,true);
 return {shape:tw.shape,t,twistedRank:tw.hessianRank,untwistedRegularRank:un.hessianRank,twistedIntegralPower:Q(tw.hessianRank,2n),untwistedIntegralLowerPower:Q(un.hessianRank,2n),ratioDecayPower:Q(tw.hessianRank-un.hessianRank,2n),requiresFixedFiniteFourTorus:true,constantsUniformInVolume:false,actualAsymptoticPaperBound:true,fullYangMillsGapCertified:false,scope:"Z(t)/Z(0)=O_shape(beta^-3/2) at fixed finite FOUR-torus; constants not evaluated; not fixed-spacing long-time sector gap"};
}

export function rankMod(A,p=1009){
 const W=A.map(r=>r.map(x=>((x%p)+p)%p));let rank=0;
 for(let j=0;j<W[0].length&&rank<W.length;j++){let i=rank;while(i<W.length&&!W[i][j])i++;if(i===W.length)continue;[W[i],W[rank]]=[W[rank],W[i]];let inv=1,b=W[rank][j],n=p-2;while(n){if(n%2)inv=inv*b%p;b=b*b%p;n=Math.floor(n/2)}for(let l=j;l<W[rank].length;l++)W[rank][l]=W[rank][l]*inv%p;for(let k=rank+1;k<W.length;k++){const a=W[k][j];if(a)for(let l=j;l<W[k].length;l++)W[k][l]=(W[k][l]-a*W[rank][l]%p+p)%p}rank++}
 return rank;
}

export function geometry(shape){
 if(!Array.isArray(shape)||shape.length!==4||shape.some(x=>!Number.isSafeInteger(x)||x<2)||shape.reduce((a,b)=>a*b,1)>128)throw Error("small 4D geometry only");
 const V=shape.reduce((a,b)=>a*b,1),S=shape.map((_,i)=>shape.slice(0,i).reduce((a,b)=>a*b,1)),coord=(x,i)=>Math.floor(x/S[i])%shape[i],step=(x,i)=>coord(x,i)===shape[i]-1?x-(shape[i]-1)*S[i]:x+S[i];return {V,S,coord,step};
}

export function signedComplex(shape,mask){
 const {V,coord,step}=geometry(shape);if(typeof mask!=="bigint"||mask<0n||mask>15n)throw Error("four-bit mask");
 const sign=(x,i)=>coord(x,i)===shape[i]-1&&(mask&(1n<<BigInt(i)))?-1:1,grad=[],curl=[];
 for(let x=0;x<V;x++)for(let i=0;i<4;i++){const row=Array(V).fill(0);row[x]=-1;row[step(x,i)]+=sign(x,i);grad.push(row)}
 for(let x=0;x<V;x++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const row=Array(4*V).fill(0);row[4*step(x,i)+j]+=sign(x,i);row[4*x+j]--;row[4*step(x,j)+i]-=sign(x,j);row[4*x+i]++;curl.push(row)}
 const rg=rankMod(grad),rc=rankMod(curl),h=mask?0:1;
 if(rg!==V-h||rc!==3*(V-h))throw Error("signed ranks");
 for(const row of curl){const v=Array(V).fill(0);for(let i=0;i<row.length;i++)if(row[i])for(let j=0;j<V;j++)v[j]+=row[i]*grad[i][j];if(v.some(Boolean))throw Error("curl grad")}
 return {mask,V,gradientRank:rg,curlRank:rc,harmonicDimension:4*V-rg-rc,verified:true,scope:"integer signed cubical complex; ranks mod 1009 match Fourier theorem, d1*d0=0 exactly"};
}

export function detBareiss(A){
 const W=A.map(r=>r.map(BigInt));let d=1n,sgn=1n;for(let k=0;k<W.length-1;k++){let i=k;while(i<W.length&&!W[i][k])i++;if(i===W.length)return 0n;if(i!==k){[W[k],W[i]]=[W[i],W[k]];sgn=-sgn}const p=W[k][k];for(let j=k+1;j<W.length;j++)for(let l=k+1;l<W.length;l++){const n=W[j][l]*p-W[j][k]*W[k][l];if(n%d)throw Error("Bareiss division");W[j][l]=n/d}for(let j=k+1;j<W.length;j++)W[j][k]=0n;d=p}return sgn*W[W.length-1][W.length-1];
}

export function determinantAudit(mask){
 if(typeof mask!=="bigint"||mask<1n||mask>15n)throw Error("nonzero mask");const s=[2,2,2,2],{V,coord,step}=geometry(s),A=Array.from({length:V},()=>Array(V).fill(0));
 for(let x=0;x<V;x++)for(let i=0;i<4;i++){const y=step(x,i),z=coord(x,i)===1&&(mask&(1n<<BigInt(i)))?-1:1;A[x][x]++;A[y][y]++;A[x][y]-=z;A[y][x]-=z}
 const spectrum=Array.from({length:16},(_,k)=>[0,1,2,3].reduce((a,i)=>a+((mask&(1n<<BigInt(i)))?2:((k>>i)&1)*4),0)),expected=spectrum.reduce((a,b)=>a*BigInt(b),1n),actual=detBareiss(A);if(actual!==expected||actual<=0n)throw Error("signed determinant");
 return {mask,spectrum,determinant:actual,transverseHessianDeterminant:actual**3n,verified:true,scope:"one-color exact finite signed Laplacian determinant, not Wilson partition function"};
}

export function holonomyAudit(t){
 twistCheck(t);if(!t)throw Error("nonzero twist");let checked=0,allowed=0;
 // Holonomies in a fixed canonical frame H_time=j, spatial twisted = +/-i, others = +/-1.
 const I=[1,0,0,0],A=[0,1,0,0],B=[0,0,1,0];
 const qm=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
 for(let signs=0;signs<16;signs++){const H=[0,1,2,3].map(i=>(i===3?B:(t&(1n<<BigInt(i)))?A:I).map(x=>(signs&(1<<i))?-x:x));for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const u=qm(H[i],H[j]),v=qm(H[j],H[i]),z=j===3&&(t&(1n<<BigInt(i)))?-1:1;if(u.some((x,k)=>x!==z*v[k]))throw Error("projectively flat holonomies");checked++}allowed++}
 return {t,canonicalSignedTuples:allowed,pairRelationsChecked:checked,continuousModuliAfterConjugation:0,verified:true,scope:"canonical representatives; signs may be conjugate, not a count of distinct orbits"};
}

export function traceRatioBound(e){
 if(!Array.isArray(e)||e.length!==7)throw Error("seven nonzero twist ratio upper bounds");e=e.map(x=>{if(!Array.isArray(x)||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n||x[0]<0n||x[0]>x[1])throw Error("ratio in [0,1]");return Q(...x)});
 const total=e.reduce(add,Q(0n));return Array.from({length:7},(_,i)=>{const chi=BigInt(i+1),bad=e.reduce((a,x,j)=>parity(chi&BigInt(j+1))?add(a,x):a,Q(0n));return {chi,sectorRatioLower:max(Q(0n),sub(Q(1n),mul(Q(2n),bad))),sectorRatioUpper:Q(1n),totalTwistRatioUpper:total,scope:"fixed circumference only; lower from exact Fourier identity, not sector gap upper uniform in time"}});
}
