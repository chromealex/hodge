function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function max(x,y){return cmp(x,y)>=0?x:y}

function unit(x){x=nn(x);if(cmp(x,Q(1n))>0)throw Error("unit interval");return x}

function count(n,lo=1n){if(typeof n!=="bigint"||n<lo)throw Error("integer count");return n}

function entry(beta,shape,axis,touched){beta=nn(beta);count(touched,0n);if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>typeof x!=="bigint"||x<4n)||!Number.isSafeInteger(axis)||axis<0||axis>2)throw Error("three extents >=4, axis 0..2");const L=shape[axis],k=shape.reduce((p,x,i)=>i===axis?p:p*x,1n);if(touched>k)throw Error("touched <= transverse area");const m=L/3n,x=div(Q(m),add(mul(Q(4n),beta),Q(2n))),bits=x[0]/x[1],valid=!beta[0]||bits>=6n,untouched=k-touched,decay=valid?untouched/8n:0n,cap=decay>4096n?4096n:decay;return {beta,shape,axis,L,k,m,touched,untouched,bits,decay,materializedDecay:cap,p:Q(1n,1n<<cap),informative:valid&&decay>0n}}

function energy(p){p=unit(p);const o=Q(1n),z=Q(0n),lower=max(z,sub(o,mul(Q(2n),p))),variance=sub(o,p);return {p,restrictedEnergyLower:lower,restrictedEnergyUpper:o,restrictedVarianceLower:variance,restrictedVarianceUpper:o,rayleighLowerFactor:lower,rayleighUpperFactor:variance[0]?div(o,variance):null,weakCouplingMassGapEstablished:false}}

function history(groups){if(!Array.isArray(groups)||!groups.length||groups.length>10000)throw Error("nonempty [p,count] groups");const o=Q(1n),z=Q(0n);let sum=z;for(const row of groups){if(!Array.isArray(row)||row.length!==2)throw Error("[p,count]");const [p,n]=row;count(n);sum=add(sum,mul(unit(p),Q(n)))}const lower=max(z,sub(o,sum));return {sum,relativeDensityLower:lower,relativeDensityUpper:lower[0]?div(o,lower):null,conditionalLikelihoodRatioMinOverMaxLower:lower,correlationDeficitRetentionLower:lower,informative:lower[0]>0n}}

function core(shape,deletedAxis,witnessAxis,b){count(b,15n);if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>typeof x!=="bigint"||x<4n)||![deletedAxis,witnessAxis].every(i=>Number.isSafeInteger(i)&&i>=0&&i<3)||deletedAxis===witnessAxis||b%2n!==1n)throw Error("distinct axes, odd b>=15");const V=shape.reduce((p,x)=>p*x,1n),N=shape[witnessAxis]*(b+1n),M=4n*V*b,g=Q(1n,32n*N),radius=min(Q(1n),min(div(g,Q(12n*M)),Q(1n,4n*shape[deletedAxis]))),cap=div(mul(mul(radius,radius),radius),Q(32n));return {shape,deletedAxis,witnessAxis,b,V,N,M,coreSlice:(b+1n)/2n,actionGap:g,capRadius:radius,capLower:cap,exponentialRate:div(g,Q(2n)),spectatorTraceAtTrial:Q(0n),spectatorTraceAbsoluteUpperInCap:mul(Q(shape[deletedAxis]),radius),scope:"actual finite Wilson slab conditioned on G on each interior slice; not censored transfer powers",weakCouplingMassGapEstablished:false}}

function finiteAudit(){// independent observed and hidden variables, with arbitrary positive correlation between observed endpoints.
const o=Q(1n),z=Q(0n),half=Q(1n,2n),p=Q(1n,10n),r=Q(3n,4n),rows=[];for(const x of [-1n,1n])for(const y of [-1n,1n])for(const c of [0n,1n])for(const d of [0n,1n]){const prob=mul(mul(Q(1n,4n),add(o,mul(r,Q(x*y)))),mul(c?p:sub(o,p),d?p:sub(o,p)));rows.push({x,y,c,d,prob})}const sum=(predicate,weight)=>rows.filter(predicate).reduce((s,w)=>add(s,mul(w.prob,weight(w))),z),all=()=>true,good=w=>!w.c&&!w.d,inc=w=>Q((w.x-w.y)**2n,2n),full=sum(all,inc),restr=sum(good,inc),mass=sum(good,()=>o),variance=sum(w=>!w.c,()=>o);const b=energy(p);return {total:sum(all,()=>o),full,restr,mass,variance,energyVerified:cmp(restr,mul(b.restrictedEnergyLower,full))>=0&&cmp(restr,full)<=0,exactRatio:div(restr,full),marginalVerified:cmp(variance,sub(o,p))===0,historyVerified:cmp(mass,history([[p,2n]]).relativeDensityLower)>=0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n),sh=[100000n,100000n,100000n],p=Q(1n,16n);T("area",()=>entry(Q(100n),sh,0,20n).k===10000000000n);T("untouched",()=>entry(Q(100n),sh,0,20n).untouched===9999999980n);T("symbolic cap",()=>entry(Q(100n),sh,0,20n).materializedDecay===4096n);T("short loop honest",()=>!entry(Q(100n),[4n,4n,4n],0,0n).informative);T("no untouched",()=>eq(entry(z,[4n,4n,4n],0,16n).p,o));T("beta zero",()=>entry(z,[4n,4n,4n],0,0n).informative);T("energy lower",()=>eq(energy(p).restrictedEnergyLower,Q(7n,8n)));T("variance lower",()=>eq(energy(p).restrictedVarianceLower,Q(15n,16n)));T("rayleigh upper",()=>eq(energy(p).rayleighUpperFactor,Q(16n,15n)));T("zero",()=>eq(energy(z).rayleighLowerFactor,o));T("trivial",()=>eq(energy(o).rayleighLowerFactor,z)&&energy(o).rayleighUpperFactor===null);T("history",()=>eq(history([[p,3n],[Q(1n,8n),1n]]).relativeDensityLower,Q(11n,16n)));T("history cap",()=>!history([[p,100n]]).informative);T("core counts",()=>{const c=core([4n,5n,6n],0,1,15n);return c.N===80n&&c.M===7200n&&c.coreSlice===8n});T("core reserve",()=>cmp(core([4n,5n,6n],0,1,15n).spectatorTraceAbsoluteUpperInCap,Q(1n,4n))<=0);T("core energy budget",()=>{const c=core([4n,5n,6n],0,1,15n);return cmp(mul(Q(6n*c.M),c.capRadius),div(c.actionGap,Q(2n)))<=0});T("finite model",()=>{const a=finiteAudit();return eq(a.total,o)&&a.energyVerified&&a.marginalVerified&&a.historyVerified&&eq(a.exactRatio,Q(81n,100n))});T("scope flags",()=>!energy(p).weakCouplingMassGapEstablished&&!core([4n,4n,4n],0,1,15n).weakCouplingMassGapEstablished);T("validation",()=>[()=>entry(z,sh,0,10000000001n),()=>entry(z,sh,3,0n),()=>energy(Q(2n)),()=>history([]),()=>history([[p,0n]]),()=>core([4n,4n,4n],0,0,15n),()=>core([4n,4n,4n],0,1,16n)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {entry,energy,history,core,finiteAudit,audit};
