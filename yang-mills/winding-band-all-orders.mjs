function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nonneg(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function count(n,lo=1n){if(typeof n!=="bigint"||n<lo)throw Error("integer count");return n}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function conservativePower(x,n){count(n,0n);if(cmp(x,Q(1n))>0||cmp(x,Q(0n))<0)throw Error("unit base");return pow(x,n>4096n?4096n:n)}

function budget(L,t,R=0n){count(L,5n);count(R,0n);t=nonneg(t);const o=Q(1n),z=Q(0n),T=Q(1n,128n*(L+2n)),u=div(t,T),a=3n*L,H=3n*L+6n,b=Q(1n,L+2n),eps=Q(1n,6n*(L+2n)),ratio=div(eps,b),schur=div(mul(Q(a),eps),sub(o,ratio)),valid=cmp(u,o)<0;
const width=valid?pow(u,2n):null,tail=valid?div(pow(u,3n),sub(o,u)):null,far=valid?conservativePower(u,L*(R+1n)):null,hopTail=valid?div(mul(Q(2n),conservativePower(u,L+1n)),sub(o,u)):null;
return {L,t,R,T,u,freeLevel:a,nextFreeLevel:H,freeSeparation:6n,freeResolventBudget:b,epsilonUpperAtRadius:eps,neumannRatioUpper:ratio,schurNormUpperAtRadius:schur,analyticDiskCertified:valid,dimensionlessBandWidthUpper:width,secondOrderCoefficient:Q(-L,21n),secondOrderRemainderUpper:tail,maskedSchurTailUpper:far,energyBranchTruncationUpper:far?mul(Q(2n),far):null,leadingDispersionRemainderUpper:hopTail,farVanishingOrder:L*(R+1n),materializedFarOrder:L*(R+1n)>4096n?4096n:L*(R+1n),scope:"actual Hamiltonian, single odd center sector, fixed winding length, uniform transverse-volume bounds at strong spatial coupling",weakCouplingMassGapEstablished:false}}

function binomial(n,k){count(n,0n);count(k,0n);if(k>n||n>20000n)throw Error("binomial range");if(k>n-k)k=n-k;let r=1n;for(let j=1n;j<=k;j++)r=r*(n-k+j)/j;return r}

function hop(L){count(L,5n);if(L>10000n)throw Error("materialization limit");return Q(binomial(2n*L-2n,L-1n),2n**L*6n**(L-1n))}

function freeAudit(L){if(!Number.isSafeInteger(L)||L<5||L>100)throw Error("small length");const C=n=>n*(n+2),plane=new Map();for(let x=0;x<=5;x++)for(let y=0;y<=5;y++)for(let z=0;z<=5;z++){const parity=(x+y+z)%2,energy=C(x)+C(y)+C(z),key=parity+":"+energy;plane.set(key,true)}const odd=[...plane.keys()].filter(x=>x.startsWith("1:")).map(x=>Number(x.slice(2))).sort((a,b)=>a-b),even=[...plane.keys()].filter(x=>x.startsWith("0:")).map(x=>Number(x.slice(2))).sort((a,b)=>a-b);return {L,oddMinimum:odd[0],oddNext:odd[1],evenMinimum:even[0],evenNext:even[1],detourEnergy:3*(L+2),verified:odd[0]===3&&odd[1]===9&&even[0]===0&&even[1]===6}}

function graphAudit(shape,i){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>!Number.isSafeInteger(x)||x<5)||shape.reduce((x,y)=>x*y,1)>4096||![0,1,2].includes(i))throw Error("small geometry");const V=shape.reduce((x,y)=>x*y,1),str=[1,shape[0],shape[0]*shape[1]],co=(x,a)=>Math.floor(x/str[a])%shape[a],step=(x,a)=>x+(co(x,a)===shape[a]-1?1-shape[a]:1)*str[a],j=[0,1,2].find(a=>a!==i),L=shape[i],planeCount=Array(L).fill(0),faceParity=new Set();for(let x=0;x<V;x++)if([0,1,2].every(a=>a===i||co(x,a)===0)){const es=[3*x+i,3*step(x,i)+j,3*step(x,j)+i,3*x+j];planeCount[co(x,i)]++;for(const e of es)faceParity.has(e)?faceParity.delete(e):faceParity.add(e)}let detour=new Set();for(let x=0;x<V;x++)if([0,1,2].every(a=>a===i||co(x,a)===0))detour.add(3*x+i);const face=[i,3*step(0,i)+j,3*step(0,j)+i,j];for(const e of face)detour.has(e)?detour.delete(e):detour.add(e);return {shape,i,L,planes:planeCount,paritySize:faceParity.size,detourLength:detour.size,verified:planeCount.every(n=>n===1)&&faceParity.size===2*L&&detour.size===L+2}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n),L=5n,t=Q(1n,1792n),b=budget(L,t,1n);T("radius",()=>eq(b.T,Q(1n,896n)));T("u",()=>eq(b.u,Q(1n,2n)));T("next level",()=>b.freeLevel===15n&&b.nextFreeLevel===21n);T("neumann",()=>eq(b.neumannRatioUpper,Q(1n,6n)));T("Schur bound",()=>eq(b.schurNormUpperAtRadius,Q(3n,7n)));T("second order",()=>eq(b.secondOrderCoefficient,Q(-5n,21n)));T("width",()=>eq(b.dimensionlessBandWidthUpper,Q(1n,4n)));T("remainder",()=>eq(b.secondOrderRemainderUpper,Q(1n,4n)));T("far exponent",()=>b.farVanishingOrder===10n);T("far norm",()=>eq(b.maskedSchurTailUpper,Q(1n,1024n)));T("root error",()=>eq(b.energyBranchTruncationUpper,Q(1n,512n)));T("dispersion tail",()=>eq(b.leadingDispersionRemainderUpper,Q(1n,16n)));T("free zero",()=>eq(budget(L,z).energyBranchTruncationUpper,z));T("boundary no tail",()=>!budget(L,b.T).analyticDiskCertified&&budget(L,b.T).secondOrderRemainderUpper===null);T("large exponent conservative",()=>{const x=budget(10000n,Q(1n,256n*10002n),2n);return x.farVanishingOrder===30000n&&x.materializedFarOrder===4096n&&x.maskedSchurTailUpper[1]===2n**4096n});T("large L radius shrinks",()=>cmp(budget(100n,z).T,b.T)<0);T("hop",()=>eq(hop(5n),Q(70n,32n*1296n)));T("plane labels",()=>[5,6,9,100].every(L=>freeAudit(L).verified));for(const sh of [[5,5,5],[5,6,7]])for(const i of [0,1,2])T("geometry "+sh+" "+i,()=>graphAudit(sh,i).verified);T("scope flags",()=>!b.weakCouplingMassGapEstablished);T("invalid",()=>[()=>budget(4n,z),()=>budget(5n,Q(-1n)),()=>budget(5n,z,-1n),()=>hop(4n),()=>graphAudit([4,5,5],0)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,hop,freeAudit,graphAudit,audit};
