function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function binomial(n,k){if(typeof n!=="bigint"||typeof k!=="bigint"||k<0n||n<k||n>20000n)throw Error("binomial range");if(k>n-k)k=n-k;let r=1n;for(let j=1n;j<=k;j++)r=r*(n-k+j)/j;return r}

function coefficients(shape,i){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>typeof x!=="bigint"||x<5n)||!Number.isSafeInteger(i)||i<0||i>2)throw Error("three extents >=5, axis 0..2");const V=shape.reduce((x,y)=>x*y,1n),L=shape[i],A=V/L,F=3n*V,shared=4n*L,disjoint=F-shared;if(L>10000n)throw Error("length <=10000 for exact coefficient materialization");const sharedTerm=add(Q(1n,96n),Q(3n,224n)),vacuum=Q(-F,12n),wind=mul(Q(-4n),add(mul(Q(disjoint),Q(1n,48n)),mul(Q(shared),sharedTerm))),hop=Q(binomial(2n*L-2n,L-1n),2n**L*6n**(L-1n));return {shape,i,V,L,A,F,shared,disjoint,freeCasimir:3n*L,vacuumSecondOrder:vacuum,windingSecondOrder:wind,vacuumSubtractedSecondOrder:sub(wind,vacuum),nearestHopOrder:L,nearestHopCoefficient:Q(-hop[0],hop[1]),sufficientAnalyticRadius:Q(1n,24n*V),scope:"actual finite spatial continuous-time Hamiltonian, strong spatial coupling series; not a weak-coupling bound",physicalMassGapEstablished:false}}

function runs(mask,L){let n=0;for(let i=0;i<L;i++)if((mask&(1<<i))&&!(mask&(1<<((i+L-1)%L))))n++;return n}

function ribbonAudit(L){if(!Number.isSafeInteger(L)||L<2||L>16)throw Error("2<=L<=16");const full=(1<<L)-1,dp=Array(full+1);dp[0]=Q(1n);let verified=true;for(let m=1;m<full;m++){let s=Q(0n);for(let i=0;i<L;i++)if(m&(1<<i))s=add(s,dp[m^(1<<i)]);dp[m]=div(s,Q(BigInt(runs(m,L))));let product=1n;for(let i=0;i<L;i++)if((m&(1<<i))&&!(m&(1<<((i+L-1)%L)))){let r=0;while(m&(1<<((i+r)%L)))r++;product*=binomial(BigInt(2*r),BigInt(r))/BigInt(r+1)}verified&&=cmp(dp[m],Q(product))===0}
let total=Q(0n);for(let i=0;i<L;i++)total=add(total,dp[full^(1<<i)]);return {L,total,binomial:binomial(BigInt(2*L-2),BigInt(L-1)),verified:verified&&cmp(total,Q(binomial(BigInt(2*L-2),BigInt(L-1))))===0}}

function geometry(shape,i){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>!Number.isSafeInteger(x)||x<5)||shape.reduce((x,y)=>x*y,1)>4096||![0,1,2].includes(i))throw Error("small geometry");const V=shape.reduce((x,y)=>x*y,1),str=[1,shape[0],shape[0]*shape[1]],co=(x,a)=>Math.floor(x/str[a])%shape[a],step=(x,a)=>x+(co(x,a)===shape[a]-1?1-shape[a]:1)*str[a],loops=[],faces=[];for(let x=0;x<V;x++)if(co(x,i)===0){const s=new Set();let v=x;for(let k=0;k<shape[i];k++){s.add(3*v+i);v=step(v,i)}loops.push(s)}
for(let x=0;x<V;x++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)faces.push([3*x+a,3*step(x,a)+b,3*step(x,b)+a,3*x+b]);
const root=loops[0],count=faces.filter(f=>f.some(e=>root.has(e))).length,maxShare=Math.max(...faces.map(f=>f.filter(e=>root.has(e)).length));const j=[0,1,2].find(a=>a!==i),target=new Set([...root].map(e=>3*step(Math.floor(e/3),j)+i)),ribbon=[];for(let x=0;x<V;x++)if(root.has(3*x+i)){const a=Math.min(i,j),b=Math.max(i,j);ribbon.push([3*x+a,3*step(x,a)+b,3*step(x,b)+a,3*x+b])}
const parity=new Set();for(const f of ribbon)for(const e of f)parity.has(e)?parity.delete(e):parity.add(e);const expected=new Set([...root,...target]);return {shape,i,V,loopCount:loops.length,shared:count,maxShare,ribbonLength:ribbon.length,ribbonBoundary:parity.size,verified:count===4*shape[i]&&maxShare===1&&loops.length===V/shape[i]&&ribbon.length===shape[i]&&parity.size===expected.size&&[...expected].every(e=>parity.has(e))}}

function fusionAudit(){// shared-link Haar projection for two fundamental half traces with arbitrary fixed unit-quaternion coefficients.
 const a=[Q(3n,5n),Q(4n,5n),Q(0n),Q(0n)],b=[Q(5n,13n),Q(0n),Q(12n,13n),Q(0n)],dot=(u,v)=>u.reduce((s,x,i)=>add(s,mul(x,v[i])),Q(0n)),samples=[];for(let i=0;i<4;i++)for(const z of [-1n,1n]){const e=Array.from({length:4},(_,j)=>Q(j===i?z:0n));samples.push(mul(dot(a,e),dot(b,e)))}const mean=div(samples.reduce(add,Q(0n)),Q(8n));return {mean,expected:div(dot(a,b),Q(4n)),verified:cmp(mean,div(dot(a,b),Q(4n)))===0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,c=coefficients([5n,6n,7n],0);T("volume and rank",()=>c.V===210n&&c.A===42n);T("Casimir",()=>c.freeCasimir===15n);T("face count",()=>c.shared===20n&&c.disjoint===610n);T("vacuum coefficient",()=>eq(c.vacuumSecondOrder,Q(-105n,2n)));T("vacuum subtraction",()=>eq(c.vacuumSubtractedSecondOrder,Q(-5n,21n)));T("winding coefficient",()=>eq(c.windingSecondOrder,Q(-2215n,42n)));T("hop sign and coefficient",()=>eq(c.nearestHopCoefficient,Q(-70n,32n*1296n)));T("radius",()=>eq(c.sufficientAnalyticRadius,Q(1n,5040n)));for(const L of [2,3,4,5,6,8,10])T("Catalan ribbon "+L,()=>ribbonAudit(L).verified);for(const sh of [[5,5,5],[5,6,7]])for(const i of [0,1,2])T("geometry "+sh+" "+i,()=>geometry(sh,i).verified);T("shared-link Haar",()=>fusionAudit().verified);T("scope",()=>!c.physicalMassGapEstablished);T("validation",()=>[()=>coefficients([4n,5n,5n],0),()=>coefficients([5n,5n,5n],3),()=>ribbonAudit(17),()=>binomial(2n,3n)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {coefficients,ribbonAudit,geometry,fusionAudit,audit};
