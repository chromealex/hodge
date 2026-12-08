function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function ceilSqrt(n){if(typeof n!=="bigint"||n<0n)throw Error("nonnegative integer");if(!n)return 0n;let lo=0n,hi=1n;while(hi*hi<n)hi*=2n;while(hi-lo>1n){const m=(hi+lo)/2n;if(m*m>=n)hi=m;else lo=m}return hi}

function constants(){const t=Q(1n,1000000n),b=mul(Q(2000n),t),u=mul(Q(4000n),t),o=Q(1n),q=Q(7n,8n),p=Q(15n,16n),x=mul(Q(128n,3n),t),a=mul(Q(64n,3n),t),poly=div(add(add(o,mul(Q(4n),q)),pow(q,2n)),pow(sub(o,q),4n)),scalar=add(Q(127000000n),mul(Q(2n),add(mul(Q(3000000n),poly),div(Q(30000000n),sub(o,p))))),vector=add(Q(127000000n),mul(Q(2n),add(div(Q(1000000n),sub(o,q)),div(Q(50000000n),sub(o,p))))),alpha=add(Q(1n,16n),mul(Q(3072n),t)),near=mul(Q(65536n*500000000n*16n**3n),pow(b,12n)),far=Q(6400000000n*16n**2n,2n**240n),etaScaled=div(mul(Q(7168n*17n**2n),pow(u,8n)),pow(t,2n)),qScaled=div(mul(Q(29952n*16n),pow(b,16n)),pow(t,2n)),tail=div(mul(Q(26n*64n,3n),mul(t,pow(Q(128n,3n),2n))),sub(o,x)),signExponent=add(div(a,sub(o,mul(Q(2n),x))),div(a,mul(Q(2n),sub(o,x)))),diag=8n*(4n*200000000000n+200000000000n),off=21000n;return {poly,scalar,vector,alpha,near,far,etaScaled,qScaled,tail,signExponent,diag,off,operatorSquaredUpper:2n*(diag+off),verified:cmp(poly,Q(22000n))<=0&&cmp(scalar,Q(200000000000n))<0&&cmp(vector,Q(200000000000n))<0&&cmp(alpha,Q(1n,8n))<0&&cmp(near,o)<0&&cmp(far,o)<0&&cmp(etaScaled,o)<0&&cmp(qScaled,o)<0&&cmp(tail,Q(4n))<0&&cmp(signExponent,Q(1n,4n))<0&&2n*(diag+off)<5000000n**2n}}

function budget(L,t,kappa=Q(1n),w=Q(10000000n)){if(typeof L!=="bigint"||L<16n)throw Error("L>=16");t=nn(t);kappa=nn(kappa);w=nn(w);if(!kappa[0]||!w[0]||cmp(t,Q(1n,1000000n))>0)throw Error("positive kappa/window; t<=1e-6");const s=mul(Q(ceilSqrt(L)),pow(t,2n)),o=Q(1n),z=Q(0n),center=sub(Q(3n*L),mul(Q(L,21n),pow(t,2n))),centerError=mul(Q(2000000000n*L),pow(t,3n)),rootResidual=mul(Q(5000000n),s),oldResidual=mul(Q(2500n*L),pow(t,2n)),halfWidth=mul(w,s),knownCenterHalfWidth=add(halfWidth,centerError),outside=t[0]?min(o,pow(div(Q(5000000n),w),2n)):z;return {L,t,kappa,windowMultiple:w,sqrtLengthRoundedUp:ceilSqrt(L),dimensionlessCenteredResidualUpper:rootResidual,dimensionlessOffTrialNormUpper:min(rootResidual,oldResidual),individualRitzCenterApproximation:center,centerUncertaintyUpper:centerError,ritzCenteredHalfWidth:halfWidth,knownCenterHalfWidth,knownWindowLower:sub(center,knownCenterHalfWidth),knownWindowUpper:add(center,knownCenterHalfWidth),physicalKnownWindowUpper:div(add(center,knownCenterHalfWidth),mul(Q(2n),kappa)),outsideSpectralMassUpper:outside,insideSpectralMassLower:sub(o,outside),trialProjectionInjective:cmp(outside,o)<0,scope:"actual finite spatial continuous-time Hamiltonian; centered residual for Stage127 trial space, no complement coercivity or weak-coupling bound",weakCouplingMassGapEstablished:false}}

function channelAudit(){// SU(2) tensor singlet (|01>-|10>)/sqrt2; use unnormalized vector for exact tests.
 const v=[0n,1n,-1n,0n],I=[[1n,0n],[0n,1n]],J=[[0n,1n],[-1n,0n]],Z=[[1n,0n],[0n,-1n]],kron=(A,B)=>Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>A[Math.floor(i/2)][Math.floor(j/2)]*B[i%2][j%2])),apply=(A,x)=>A.map(r=>r.reduce((s,y,i)=>s+y*x[i],0n)),dot=(x,y)=>x.reduce((s,z,i)=>s+z*y[i],0n);return {singletDiagonal:[kron(J,I),kron(I,J),kron(Z,I),kron(I,Z)].map(A=>dot(v,apply(A,v))),singletInvariant:apply(kron(J,J),v).every((x,i)=>x===v[i]),verified:[kron(J,I),kron(I,J),kron(Z,I),kron(I,Z)].every(A=>dot(v,apply(A,v))===0n)&&apply(kron(J,J),v).every((x,i)=>x===v[i])}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n),t=Q(1n,1000000n),b=budget(16n,t),c=constants();T("constants",()=>c.verified);T("scalar series",()=>eq(c.poly,Q(21568n)));T("tilted influence",()=>cmp(c.alpha,Q(1n,8n))<0);T("near far",()=>cmp(c.near,o)<0&&cmp(c.far,o)<0);T("center cross",()=>cmp(c.etaScaled,o)<0&&cmp(c.qScaled,o)<0);T("conditional triplet exponent",()=>cmp(c.signExponent,Q(1n,4n))<0);T("ceil square root",()=>[0n,1n,2n,16n,17n,10n**20n].every(v=>{const r=ceilSqrt(v);return r*r>=v&&(!r||(r-1n)**2n<v)}));T("root residual",()=>eq(b.dimensionlessCenteredResidualUpper,Q(1n,50000n)));T("off trial min",()=>eq(b.dimensionlessOffTrialNormUpper,Q(1n,25000000n)));T("default inside",()=>eq(b.insideSpectralMassLower,Q(3n,4n))&&b.trialProjectionInjective);T("large window",()=>eq(budget(16n,t,o,Q(20000000n)).outsideSpectralMassUpper,Q(1n,16n)));T("center uncertainty",()=>eq(b.centerUncertaintyUpper,Q(1n,31250000n)));T("free",()=>{const v=budget(16n,z);return eq(v.dimensionlessCenteredResidualUpper,z)&&eq(v.insideSpectralMassLower,o)&&eq(v.knownWindowLower,Q(48n))});T("large L",()=>{const v=budget(10n**12n,t);return cmp(v.dimensionlessCenteredResidualUpper,mul(Q(2500n*v.L),pow(t,2n)))<0});T("channel",()=>channelAudit().verified);T("scope flags",()=>!b.weakCouplingMassGapEstablished);T("invalid",()=>[()=>budget(15n,t),()=>budget(16n,Q(1n,1000n)),()=>budget(16n,t,z),()=>budget(16n,t,o,z),()=>ceilSqrt(-1n)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,constants,channelAudit,audit};
