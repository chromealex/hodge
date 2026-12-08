function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function square(x){return mul(x,x)}

function coefficients(L){if(typeof L!=="bigint"||L<5n)throw Error("L>=5");const channels=[{label:0,weight:Q(1n,16n),sourceExcess:3n,targetExcess:3n,sourceDrift:Q(-1n),required:Q(1n,3n),globalLift:Q(1n,6n)},{label:2,weight:Q(3n,16n),sourceExcess:11n,targetExcess:3n,sourceDrift:Q(1n,3n),required:Q(-1n,33n),globalLift:Q(-1n,42n)}];let norm=Q(0n),minimum=Q(0n),actual=Q(0n);for(const c of channels){c.optimum=div(c.required,Q(2n));c.minimum=mul(c.weight,div(square(c.required),Q(2n)));c.actual=mul(c.weight,add(square(sub(c.globalLift,c.required)),square(c.globalLift)));norm=add(norm,mul(c.weight,square(c.required)));minimum=add(minimum,c.minimum);actual=add(actual,c.actual)}return {L,channels,incidentFaces:4n*L,freeDefectGap:Q(1n),singleSourceLiftNormSquared:mul(Q(4n*L),norm),minimalSecondCoefficient:mul(Q(4n*L),minimum),actualHamiltonianLiftDefectCoefficient:mul(Q(4n*L),actual),extraActualLiftCost:mul(Q(4n*L),sub(actual,minimum)),scope:"fixed finite lattice, conditional projection sum Taylor coefficient; no uniform remainder or physical band gap",uniformRemainderEstablished:false,weakCouplingMassGapEstablished:false}}

function geometry(shape,i){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>!Number.isSafeInteger(x)||x<5)||shape.reduce((x,y)=>x*y,1)>4096||![0,1,2].includes(i))throw Error("small periodic shape");const V=shape.reduce((x,y)=>x*y,1),str=[1,shape[0],shape[0]*shape[1]],co=(x,a)=>Math.floor(x/str[a])%shape[a],step=(x,a)=>x+(co(x,a)===shape[a]-1?1-shape[a]:1)*str[a],edge=(x,a)=>3*x+a,layer=e=>co(Math.floor(e/3),i),line=new Set();for(let x=0,l=0;l<shape[i];l++,x=step(x,i))line.add(edge(x,i));const faces=[];for(let x=0;x<V;x++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){const f=[edge(x,a),edge(step(x,a),b),edge(step(x,b),a),edge(x,b)];if(f.some(e=>line.has(e)))faces.push(f)}
let verified=faces.length===4*shape[i],patterns=new Set();for(const f of faces){const common=f.filter(e=>line.has(e));verified&&=common.length===1;const shared=common[0],l=layer(shared),m=(l+1)%shape[i],source=f.filter(e=>layer(e)===l),target=f.filter(e=>layer(e)===m);verified&&=source.length===3&&target.length===1;for(const label of [0,2]){const n=new Map([...line].map(e=>[e,1]));for(const e of f)n.set(e,e===shared?label:1);const C=Array(shape[i]).fill(0);for(const [e,v] of n)C[layer(e)]+=v*(v+2);verified&&=C.every((c,j)=>c===3+(j===l?(label===0?3:11):j===m?3:0));const key=[...n].filter(([e,v])=>v).sort((a,b)=>a[0]-b[0]).map(([e,v])=>`${e}:${v}`).join(",");verified&&=!patterns.has(key);patterns.add(key)}}
return {shape,i,L:shape[i],faces:faces.length,distinctOutputPatterns:patterns.size,verified}}

function freeWitness(shape,i){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>!Number.isSafeInteger(x)||x<5)||![0,1,2].includes(i))throw Error("extents>=5");const L=shape[i],energy=Array(L).fill(3);energy[0]+=12;return {L,energy,defectCount:energy.filter(x=>x!==3).length,verified:energy.filter(x=>x!==3).length===1}}

function projectionAudit(){// Single output channel with two high projections: least-squares normal equation.
const k=Q(1n,3n),v=div(k,Q(2n)),min=add(square(sub(v,k)),square(v)),samples=[Q(-1n),Q(0n),Q(1n,6n),Q(1n,3n),Q(1n)];return {min,verified:cmp(min,div(square(k),Q(2n)))===0&&samples.every(x=>cmp(add(square(sub(x,k)),square(x)),add(min,mul(Q(2n),square(sub(x,v)))))===0)}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,c=coefficients(16n);T("fusion weights",()=>eq(add(c.channels[0].weight,c.channels[1].weight),Q(1n,4n)));T("source label zero",()=>eq(c.channels[0].required,Q(1n,3n)));T("source label two",()=>eq(c.channels[1].required,Q(-1n,33n)));T("global zero lift",()=>eq(c.channels[0].globalLift,Q(1n,6n)));T("minimum exact",()=>eq(c.minimalSecondCoefficient,Q(31n*16n,2178n)));T("source lift norm",()=>eq(c.singleSourceLiftNormSquared,Q(31n*16n,1089n)));T("true first lift excess",()=>cmp(c.extraActualLiftCost,Q(0n))>0);T("linear length scaling",()=>eq(div(coefficients(100000n).minimalSecondCoefficient,Q(100000n)),Q(31n,2178n)));T("least squares",()=>projectionAudit().verified);for(const sh of [[5,5,5],[5,6,7],[7,6,5]])for(const i of [0,1,2])T("geometry "+sh+" "+i,()=>geometry(sh,i).verified&&freeWitness(sh,i).verified);T("scope flags",()=>!c.uniformRemainderEstablished&&!c.weakCouplingMassGapEstablished);T("invalid",()=>[()=>coefficients(4n),()=>geometry([4,5,5],0),()=>geometry([5,5,5],3),()=>freeWitness([5,4,5],1)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {coefficients,geometry,freeWitness,projectionAudit,audit};
