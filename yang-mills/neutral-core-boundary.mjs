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

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function count(n,lo=1n){if(typeof n!=="bigint"||n<lo)throw Error("integer count");return n}

function ceil(x){return (x[0]+x[1]-1n)/x[1]}

function ceilLog2(n){count(n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

function budget(beta,shape,axis,b){beta=nn(beta);count(b,15n);if(b%2n!==1n||!Array.isArray(shape)||shape.length!==3||shape.some(x=>typeof x!=="bigint"||x<4n)||!Number.isSafeInteger(axis)||axis<0||axis>2)throw Error("three extents >=4, axis 0..2, odd b>=15");const one=Q(1n),zero=Q(0n),V=shape.reduce((a,x)=>a*x,1n),L=shape[axis],A=V/L,N=L*(b+1n),k=N/2n,M=4n*V*b,actionGap=Q(1n,32n*N),radius=min(one,div(actionGap,Q(12n*M))),capLower=div(pow(radius,3n),Q(32n)),rate=div(actionGap,Q(2n)),entropyBits=M*ceilLog2(ceil(div(one,capLower))),x=mul(beta,rate),decayBits=x[0]/x[1]-entropyBits,cap=decayBits>4096n?4096n:decayBits<0n?0n:decayBits,p=Q(1n,1n<<cap),influenceLower=max(zero,sub(one,mul(Q(2n),p))),rowLower=mul(Q(2n),influenceLower);
return {beta,shape,axis,b,V,L,A,N,k,M,coreSlice:(b+1n)/2n,deltaUpper:Q(4n,N),minimumActionFormula:"A*N*(1-cos(pi/N))",minimumActionLower:Q(2n*A,N),minimumActionUpper:Q(8n*A,N),actionGap,radius,capLower,rate,entropyBits,decayBits,materializedDecayBits:cap,errorProbabilityUpper:p,oneNeighborCenterEvenTVLower:influenceLower,twoNeighborRowLower:rowLower,strictlyAboveOne:cmp(rowLower,one)>0,sufficientBetaForRowAboveOne:div(Q(entropyBits+3n),rate),scope:"fixed full-spatial Wilson time slab, original stationary conditional law; not induced retained marginal or unconditional correlation",fullPhysicalGapCertified:false}}

function profileBudget(shape,axis,b,t,excess){count(b,15n);count(t);excess=nn(excess);if(b%2n!==1n||t>b)throw Error("interior slice and odd b>=15");const B=budget(Q(0n),shape,axis,b),k=B.L*t;return {t,N:B.N,k,angleFractionOfPi:Q(t,b+1n),singleLineAngleErrorSquaredUpper:mul(Q(16n*(k>B.N-k?k:B.N-k)),excess),meanAngleErrorSquaredUpper:div(mul(Q(16n*(k>B.N-k?k:B.N-k)),excess),Q(B.A)),centerEvenTraceSquaredErrorSquaredUpper:min(Q(1n),mul(Q(16n*(k>B.N-k?k:B.N-k)),excess))}}

function finiteProfileAudit(N){if(!Number.isSafeInteger(N)||N<64||N>4096||N%2)throw Error("even N in 64..4096");const n=BigInt(N),k=n/2n,delta=Q(1n,n);const angles=Array.from({length:N},(_,i)=>mul(delta,i<N/2?Q(4n,3n):Q(2n,3n)));const sum=angles.reduce(add,Q(0n)),prefix=angles.slice(0,N/2).reduce(add,Q(0n)),variance=angles.reduce((s,x)=>add(s,pow(sub(x,delta),2n)),Q(0n)),prefixLower=div(pow(sub(prefix,Q(1n,2n)),2n),Q(k));return {N,sum,prefix,variance,prefixLower,verified:cmp(sum,Q(1n))===0&&cmp(prefix,Q(2n,3n))===0&&cmp(variance,prefixLower)>=0}}

function cosInterval(x,m=10){x=nn(x);if(cmp(x,Q(22n,7n))>0||!Number.isSafeInteger(m)||m<2||m>24)throw Error("angle <=22/7, 2<=m<=24");let term=Q(1n),s=term;for(let j=1;j<=m+1;j++){term=div(mul(term,pow(x,2n)),Q(BigInt(2*j*(2*j-1))));if(j===m+1){const next=j%2?sub(s,term):add(s,term);return cmp(s,next)<=0?[s,next]:[next,s]}s=j%2?sub(s,term):add(s,term)}throw Error("unreachable")}

function sinInterval(x,m=10){x=nn(x);if(cmp(x,Q(1n,16n))>0||!Number.isSafeInteger(m)||m<2||m>24)throw Error("small angle");let term=x,s=x;for(let j=1;j<=m+1;j++){term=div(mul(term,pow(x,2n)),Q(BigInt(2*j*(2*j+1))));if(j===m+1){const next=j%2?sub(s,term):add(s,term);return cmp(s,next)<=0?[s,next]:[next,s]}s=j%2?sub(s,term):add(s,term)}throw Error("unreachable")}

function tangentAudit(delta,y){delta=nn(delta);y=nn(y);if(cmp(delta,Q(1n,16n))>0||cmp(y,Q(22n,7n))>0)throw Error("small delta and bounded angle");const dx=sub(y,delta),cl=cosInterval(delta),cy=cosInterval(y),sd=sinInterval(delta),s=dx[0]>=0n?sd[1]:sd[0],lower=sub(sub(cl[0],cy[1]),mul(s,dx)),required=div(pow(dx,2n),Q(16n));return {delta,y,lower,required,verified:cmp(lower,required)>=0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n),sh=[4n,5n,6n],b=15n;T("counts",()=>{const x=budget(z,sh,0,b);return x.A===30n&&x.N===64n&&x.k===32n&&x.M===7200n&&x.coreSlice===8n});T("small angle",()=>eq(budget(z,sh,0,b).deltaUpper,Q(1n,16n)));T("minimum upper",()=>eq(budget(z,sh,0,b).minimumActionUpper,Q(15n,4n)));T("minimum lower",()=>eq(budget(z,sh,0,b).minimumActionLower,Q(15n,16n)));T("core gap",()=>eq(budget(z,sh,0,b).actionGap,Q(1n,2048n)));T("cap action",()=>{const x=budget(z,sh,0,b);return cmp(mul(Q(6n*x.M),x.radius),div(x.actionGap,Q(2n)))<=0});T("cap positive",()=>budget(z,sh,0,b).capLower[0]>0n);T("rate",()=>eq(budget(z,sh,0,b).rate,Q(1n,4096n)));T("trivial zero beta",()=>eq(budget(z,sh,0,b).twoNeighborRowLower,z));T("finite sufficient beta",()=>{const x=budget(z,sh,0,b),y=budget(x.sufficientBetaForRowAboveOne,sh,0,b);return y.strictlyAboveOne&&eq(y.twoNeighborRowLower,Q(3n,2n))});T("asymptotic lower",()=>{const x=budget(Q(10n**20n),sh,0,b);return x.materializedDecayBits===4096n&&cmp(x.twoNeighborRowLower,Q(199n,100n))>0});T("longer slab weaker certificate",()=>cmp(budget(z,sh,0,31n).actionGap,budget(z,sh,0,b).actionGap)<0);T("profile midpoint",()=>eq(profileBudget(sh,0,b,8n,Q(1n,100n)).angleFractionOfPi,Q(1n,2n)));T("profile average",()=>{const p=profileBudget(sh,0,b,8n,Q(1n,100n));return eq(p.meanAngleErrorSquaredUpper,div(p.singleLineAngleErrorSquaredUpper,Q(30n)))});T("angle sequence Cauchy",()=>[64,66,100].every(n=>finiteProfileAudit(n).verified));T("tangent small regime",()=>[Q(0n),Q(1n,8n),Q(1n,2n),o].every(y=>tangentAudit(Q(1n,16n),y).verified));T("tangent large regime",()=>[Q(1n),Q(2n),Q(3n),Q(22n,7n)].every(y=>tangentAudit(Q(1n,16n),y).verified));T("zero delta tangent",()=>tangentAudit(z,Q(3n)).verified);T("scope flags",()=>!budget(z,sh,0,b).fullPhysicalGapCertified);T("validation",()=>[()=>budget(Q(-1n),sh,0,b),()=>budget(z,sh,3,b),()=>budget(z,sh,0,16n),()=>budget(z,sh,0,13n),()=>profileBudget(sh,0,b,16n,z),()=>finiteProfileAudit(63),()=>tangentAudit(Q(1n,8n),o)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,profileBudget,finiteProfileAudit,tangentAudit,audit};
