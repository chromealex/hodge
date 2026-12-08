function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nonneg(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function metrics(shape,kappa=Q(1n),lambda=Q(1n)){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>typeof x!=="bigint"||x<3n))throw Error("three extents >=3");kappa=nonneg(kappa);lambda=nonneg(lambda);if(!kappa[0])throw Error("kappa>0");const V=shape.reduce((a,b)=>a*b,1n),kin=div(Q(1n),mul(Q(2n),kappa));return {shape,V,kappa,lambda,kineticCoefficient:kin,axes:shape.map(L=>({L,area:V/L,fixedCurvatureRawMetric:Q(V/L),fixedCurvatureInverseLower:Q(L,V),centralHorizontalMetric:Q(V,L*L),centralHorizontalInverse:Q(L*L,V),holonomyOnlyCometric:Q(L),fixedToHolonomyCometricRatio:Q(V),centralToHolonomyCometricRatio:Q(V,L)})),defectCompressionConstant:mul(lambda,Q(3n*V)),offDiagonalCouplingNormSquared:mul(mul(lambda,lambda),Q(3n*V,4n)),scope:"actual fixed-spatial continuous-time lattice Hamiltonian, Haar projection; not isotropic transfer or curvature-integrated effective Hamiltonian",physicalMassGapEstablished:false}}

function geometry(shape){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>!Number.isSafeInteger(x)||x<3)||shape.reduce((a,b)=>a*b,1)>512)throw Error("small geometry <=512 vertices");const V=shape.reduce((a,b)=>a*b,1),str=[1,shape[0],shape[0]*shape[1]],co=(v,i)=>Math.floor(v/str[i])%shape[i],step=(v,i)=>v+(co(v,i)===shape[i]-1?1-shape[i]:1)*str[i],loops=new Set(),faces=[];for(let i=0;i<3;i++){let x=0;for(let t=0;t<shape[i];t++){loops.add(3*x+i);x=step(x,i)}if(x!==0)throw Error("loop")}
for(let x=0;x<V;x++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){const edges=[3*x+i,3*step(x,i)+j,3*step(x,j)+i,3*x+j];faces.push(edges)}
let minimumPrivate=4,maximumIntersection=0;const faceAt=Array.from({length:3*V},()=>[]);for(let n=0;n<faces.length;n++){const f=faces[n];if(new Set(f).size!==4)throw Error("repeated edge");minimumPrivate=Math.min(minimumPrivate,f.filter(e=>!loops.has(e)).length);for(const e of f)faceAt[e].push(n)}
for(let n=0;n<faces.length;n++){const m=new Map();for(const e of faces[n])for(const j of faceAt[e])if(j!==n)m.set(j,(m.get(j)||0)+1);for(const k of m.values())maximumIntersection=Math.max(maximumIntersection,k)}
const central=[];for(let axis=0;axis<3;axis++){const L=shape[axis];let norm=Q(0n),raw=Q(0n),orthogonal=true;const w=Array(3*V).fill(0n),D=Array(3*V).fill(0n),horizontal=Array(3*V).fill(0n),divergence=Array(V).fill(0n);for(let x=0;x<V;x++)for(let i=0;i<3;i++){const e=3*x+i,y=step(x,i);w[e]=i===axis&&co(x,i)===L-1?BigInt(L):0n;D[e]=BigInt(co(x,axis)-co(y,axis));horizontal[e]=w[e]-D[e];if(horizontal[e]!==BigInt(i===axis?1:0))throw Error("sawtooth");norm=add(norm,Q(horizontal[e]**2n,BigInt(L)**2n));raw=add(raw,Q(w[e]**2n,BigInt(L)**2n));divergence[x]+=horizontal[e];divergence[y]-=horizontal[e]}orthogonal=divergence.every(x=>x===0n);central.push({axis,norm,raw,orthogonal,exact:cmp(norm,Q(BigInt(V),BigInt(L)**2n))===0&&cmp(raw,Q(BigInt(V/L)))===0})}
return {shape,V,faceCount:faces.length,rootLoopEdges:loops.size,minimumPrivate,maximumIntersection,central,verified:minimumPrivate>=2&&maximumIntersection<=1&&faces.length===3*V&&loops.size===shape.reduce((a,b)=>a+b,0)&&central.every(x=>x.orthogonal&&x.exact)}}

function haarMomentAudit(){// For a single Haar pivot the half trace is an ambient linear functional of a unit quaternion.
const qs=[[1n,0n,0n,0n],[-1n,0n,0n,0n],[0n,1n,0n,0n],[0n,-1n,0n,0n],[0n,0n,1n,0n],[0n,0n,-1n,0n],[0n,0n,0n,1n],[0n,0n,0n,-1n]],a=[Q(3n,5n),Q(4n,5n),Q(0n),Q(0n)],values=qs.map(q=>q.reduce((s,v,i)=>add(s,mul(Q(v),a[i])),Q(0n))),mean=div(values.reduce(add,Q(0n)),Q(8n)),second=div(values.reduce((s,v)=>add(s,mul(v,v)),Q(0n)),Q(8n));return {mean,second,verified:cmp(mean,Q(0n))===0&&cmp(second,Q(1n,4n))===0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;const m=metrics([3n,4n,5n],Q(2n),Q(3n));T("volume",()=>m.V===60n);T("raw fixed curvature",()=>eq(m.axes[0].fixedCurvatureRawMetric,Q(20n)));T("inverse bound",()=>eq(m.axes[0].fixedCurvatureInverseLower,Q(1n,20n)));T("central metric",()=>eq(m.axes[0].centralHorizontalMetric,Q(20n,3n)));T("central inverse",()=>eq(m.axes[0].centralHorizontalInverse,Q(3n,20n)));T("holonomy-only",()=>eq(m.axes[0].holonomyOnlyCometric,Q(3n)));T("ratios",()=>eq(m.axes[0].fixedToHolonomyCometricRatio,Q(60n))&&eq(m.axes[0].centralToHolonomyCometricRatio,Q(20n)));T("kinetic",()=>eq(m.kineticCoefficient,Q(1n,4n)));T("potential compression",()=>eq(m.defectCompressionConstant,Q(540n)));T("offdiagonal",()=>eq(m.offDiagonalCouplingNormSquared,Q(405n)));T("free coupling",()=>eq(metrics([3n,3n,3n],Q(1n),Q(0n)).offDiagonalCouplingNormSquared,Q(0n)));for(const sh of [[3,3,3],[3,4,5],[5,4,3]]){const g=geometry(sh);T("private pivot "+sh,()=>g.minimumPrivate>=2&&g.maximumIntersection<=1);T("central projection "+sh,()=>g.verified)}T("haar moments",()=>haarMomentAudit().verified);T("scope flags",()=>!m.physicalMassGapEstablished);T("invalid",()=>[()=>metrics([2n,3n,3n]),()=>metrics([3n,3n,3n],Q(0n)),()=>metrics([3n,3n,3n],Q(1n),Q(-1n)),()=>geometry([2,3,3])].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {metrics,geometry,haarMomentAudit,audit};
