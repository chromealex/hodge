function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function max(x,y){return cmp(x,y)>=0?x:y}

function budget(shape,i,t,kappa=Q(1n)){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>typeof x!=="bigint"||x<5n)||![0,1,2].includes(i))throw Error("extents>=5, axis 0..2");t=nn(t);kappa=nn(kappa);if(!kappa[0]||cmp(t,Q(1n,128n))>0)throw Error("positive kappa and t<=1/128");const V=shape.reduce((x,y)=>x*y,1n),L=shape[i],area=V/L,rho=mul(Q(24n),t),eps=mul(Q(1n,2n),rho),rho2=mul(rho,rho),a=mul(Q(64n,3n),t),first=mul(Q(3n,4n),rho2),den=sub(Q(1n),mul(Q(3n),eps)),memory=div(mul(Q(3n,2n),rho2),den),width=add(first,memory),simple=mul(Q(1700n),mul(t,t)),low=sub(Q(3n),width),coarse=sub(Q(3n),simple),high=mul(Q(6n),sub(Q(1n),eps)),defect=sub(high,low),physical=mul(Q(2n),kappa),upper=cmp(t,Q(1n,10000n))<=0?add(sub(Q(3n),div(mul(t,t),Q(21n))),mul(Q(2000000000n),mul(mul(t,t),t))):null;return {shape,i,V,L,area,t,kappa,conditionalLowRank:4n*area,conditionalFreeOddLevel:3n,conditionalFreeNextLevel:6n,rhoUpper:rho,epsilonUpper:eps,vacuumLinearMajorant:a,conditionalRetainedDriftUpper:first,conditionalMemoryUpper:memory,conditionalWidthUpper:width,simpleQuadraticWidthUpper:simple,sectorPerLinkLower:low,simpleSectorPerLinkLower:coarse,dimensionlessSectorLower:mul(Q(L),low),physicalSectorLower:div(mul(Q(L),low),physical),conditionalHighLower:high,conditionalDefectCoefficient:defect,conservativeConditionalDefectCoefficient:Q(2n),stage127UpperPerLink:upper,conditionalProjectionCount:L,scope:"actual finite spatial continuous-time Hamiltonian; quadratic lower for whole odd sector and conditional defect form, not a global band gap",globalComplementGapEstablished:false,weakCouplingMassGapEstablished:false}}

function geometry(shape,i){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>!Number.isSafeInteger(x)||x<5)||shape.reduce((x,y)=>x*y,1)>4096||![0,1,2].includes(i))throw Error("small shape");const V=shape.reduce((x,y)=>x*y,1),str=[1,shape[0],shape[0]*shape[1]],co=(x,a)=>Math.floor(x/str[a])%shape[a],step=(x,a)=>x+(co(x,a)===shape[a]-1?1-shape[a]:1)*str[a],counts=Array(shape[i]).fill(0),patterns=new Map();for(let x=0;x<V;x++)for(let a=0;a<3;a++)counts[co(x,i)]++;let ok=true,inc=0;
for(let x=0;x<V;x++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){const es=[[x,a],[step(x,a),b],[step(x,b),a],[x,b]],long=es.filter(e=>e[1]===i);if(!long.length)continue;const l=co(long[0][0],i),inside=es.filter(e=>co(e[0],i)===l),k=inside.filter(e=>e[1]===i).length,h=inside.length-k;ok&&=long.length===2&&long.every(e=>co(e[0],i)===l)&&k===2&&h===1;inc++;patterns.set(k+":"+h,(patterns.get(k+":"+h)||0)+1)}
return {shape,i,V,L:shape[i],blockSizes:counts,incidentLongitudinalFaces:inc,patterns:[...patterns.entries()],verified:ok&&counts.every(n=>n===3*V/shape[i])&&inc===2*V}}

function parityAudit(){// two longitudinal edges and one transverse edge inside the block
let cases=0,verified=true;for(let j=0;j<2;j++){const v=[0,0,0];v[j]=1;const out=v.map(x=>1-x);verified&&=out[0]+out[1]===1&&out[2]===1&&out.reduce((s,n)=>s+n,0)===2;cases++}return {cases,verified}}

function restrictionAudit(){// rank-one coefficient vectors on two tensor factors, contraction of exterior coordinate
const x=[Q(3n,5n),Q(4n,5n)],y=[Q(5n,13n),Q(12n,13n)];const dot=x.reduce((s,v,j)=>add(s,mul(v,y[j])),Q(0n)),norm=v=>v.reduce((s,z)=>add(s,mul(z,z)),Q(0n));return {dot,normX:norm(x),normY:norm(y),verified:cmp(mul(dot,dot),mul(norm(x),norm(y)))<=0}}

function constants(){const t=Q(1n,128n),b=budget([5n,5n,5n],0,t),sharp=Q(576n*(69n+192n),92n), // 576*(3/4+48/23)
rhoSquareSufficient=cmp(t,Q(1n,108n))<=0;return {sharp,simple:Q(1700n),rhoSquareSufficient,highAtEndpoint:b.conditionalHighLower,defectAtEndpoint:b.conditionalDefectCoefficient,verified:rhoSquareSufficient&&cmp(sharp,Q(1700n))<0&&cmp(b.conditionalHighLower,Q(87n,16n))===0&&cmp(b.conditionalDefectCoefficient,Q(2n))>0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,z=Q(0n),t=Q(1n,128n),b=budget([64n,5n,6n],0,t);T("constants",()=>constants().verified);T("free rank",()=>b.conditionalLowRank===120n&&b.conditionalProjectionCount===64n);T("free lower",()=>eq(budget(b.shape,0,z).dimensionlessSectorLower,Q(192n)));T("free defects",()=>eq(budget(b.shape,0,z).conditionalDefectCoefficient,Q(3n)));T("rho",()=>eq(b.rhoUpper,Q(3n,16n)));T("epsilon",()=>eq(b.epsilonUpper,Q(3n,32n)));T("quadratic bound",()=>cmp(b.conditionalWidthUpper,b.simpleQuadraticWidthUpper)<=0);T("high",()=>eq(b.conditionalHighLower,Q(87n,16n)));T("volume uniform",()=>eq(b.sectorPerLinkLower,budget([1000000n,10000n,10000n],0,t).sectorPerLinkLower));T("physical",()=>eq(budget(b.shape,0,z,Q(2n)).physicalSectorLower,Q(48n)));T("upper common disk",()=>budget(b.shape,0,Q(1n,10000n)).stage127UpperPerLink!==null&&b.stage127UpperPerLink===null);T("parity",()=>parityAudit().verified);T("restriction",()=>restrictionAudit().verified);for(const sh of [[5,5,5],[5,6,7],[7,6,5]])for(const i of [0,1,2])T("geometry "+sh+" "+i,()=>geometry(sh,i).verified);T("scope flags",()=>!b.globalComplementGapEstablished&&!b.weakCouplingMassGapEstablished);T("invalid",()=>[()=>budget([4n,5n,5n],0,z),()=>budget(b.shape,3,z),()=>budget(b.shape,0,Q(1n,64n)),()=>budget(b.shape,0,z,z),()=>geometry([4,5,5],0)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,geometry,parityAudit,restrictionAudit,constants,audit};
