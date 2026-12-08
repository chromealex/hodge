function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nonneg(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function budget(L,t,kappa=Q(1n)){if(typeof L!=="bigint"||L<64n)throw Error("L>=64");t=nonneg(t);kappa=nonneg(kappa);if(!kappa[0]||cmp(t,Q(1n,10000n))>0)throw Error("kappa>0 and t<=1/10000");const m=L/3n,C=10000000000n,t2=mul(t,t),t3=mul(t2,t),correction=mul(Q(m,84n),t2),err=mul(Q(C*L),t3),upper=add(sub(Q(3n*L),correction),err),per=div(upper,Q(L)),threshold=Q(m,84n*C*L);return {L,m,t,kappa,remainderConstant:C,dimensionlessTrialQuadraticCoefficient:Q(-m,84n),dimensionlessTrialRemainderUpper:err,dimensionlessSectorEnergyUpper:upper,dimensionlessSectorEnergyPerLinkUpper:per,physicalSectorEnergyPerLinkUpper:div(per,mul(Q(2n),kappa)),certifiedImprovementBelowFree:cmp(per,Q(3n))<0,strictImprovementSufficientT:threshold,lengthUniformSufficientT:Q(1n,336n*C),scope:"actual finite spatial continuous-time Hamiltonian and true Stage45 vacuum; variational upper only",fullAnalyticRadiusEstablished:false,weakCouplingMassGapEstablished:false}}

function localAlgebra(){const z=Q(0n),p0=Q(1n,16n),p2=Q(3n,16n),d0=Q(-1n),d2=Q(1n,3n),g0=Q(1n,6n),g2=Q(-1n,42n),cancel0=add(d0,mul(Q(6n),g0)),cancel2=add(d2,mul(Q(14n),g2)),bare=add(mul(d0,p0),mul(d2,p2)),dressed=add(mul(mul(Q(-3n),g0),p0),mul(mul(Q(-13n,3n),g2),p2));return {p0,p2,cancel0,cancel2,bare,dressed,stapleCoefficient:div(sub(g0,g2),Q(4n)),radialCoefficient:g2,verified:cmp(cancel0,z)===0&&cmp(cancel2,z)===0&&cmp(bare,z)===0&&cmp(dressed,Q(-1n,84n))===0}}

function geometry(L){if(!Number.isSafeInteger(L)||L<64||L>100000)throw Error("64<=L<=100000");const m=Math.floor(L/3),used=new Set(),blocks=[];for(let n=0;n<m;n++){const x=3*n,y=(x+1)%L;const B=[`0:${x}`,`1:${x}`,`2:${x}`,`2:${y}`];if(B.some(e=>used.has(e)))throw Error("overlap");B.forEach(e=>used.add(e));blocks.push(B)}const bare=L-m;return {L,m,bare,links:used.size,cyclicGap:L-3*(m-1),verified:used.size===4*m&&bare>12&&L-3*(m-1)>=3}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,z=Q(0n),a=localAlgebra(),b=budget(64n,Q(1n,10n**15n));T("cancel",()=>a.verified);T("staple",()=>eq(a.stapleCoefficient,Q(1n,21n)));T("radial",()=>eq(a.radialCoefficient,Q(-1n,42n)));T("bare",()=>eq(a.bare,z));T("selected",()=>eq(a.dressed,Q(-1n,84n)));T("count",()=>b.m===21n);T("free",()=>eq(budget(64n,z).dimensionlessSectorEnergyUpper,Q(192n)));T("quadratic",()=>eq(b.dimensionlessTrialQuadraticCoefficient,Q(-1n,4n)));T("improvement",()=>b.certifiedImprovementBelowFree);T("length uniform",()=>[64n,65n,10000n].every(L=>cmp(budget(L,Q(1n,10n**15n)).strictImprovementSufficientT,b.lengthUniformSufficientT)>=0));T("physical",()=>eq(budget(64n,z,Q(2n)).physicalSectorEnergyPerLinkUpper,Q(3n,4n)));T("large conservative error",()=>!budget(64n,Q(1n,10000n)).certifiedImprovementBelowFree);T("geometry",()=>[64,65,66,1000].every(L=>geometry(L).verified));T("flags",()=>!b.fullAnalyticRadiusEstablished&&!b.weakCouplingMassGapEstablished);T("invalid",()=>[()=>budget(63n,z),()=>budget(64n,Q(1n,1000n)),()=>budget(64n,z,z),()=>geometry(63)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,localAlgebra,geometry,audit};
