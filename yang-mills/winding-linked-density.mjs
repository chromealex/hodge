function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function capPow(x,n){if(typeof n!=="bigint"||n<0n||cmp(x,Q(1n))>0||cmp(x,Q(0n))<0)throw Error("unit base");return pow(x,n>4096n?4096n:n)}

function constants(){const R=Q(1n,10n**12n),r=Q(1n,1000n),tmax=Q(1n,1000000n),rhoVac=mul(Q(16384n,3n),R),rhoTilt=mul(Q(8n*4n**13n),R),sum=add(rhoVac,rhoTilt),ratio=div(mul(Q(256n),R),r),sourceBound=Q(8n*34n*4n**26n),traceBound=4n*(1600n+28n*4096n),aR=mul(Q(16384n,3n),R);return {R,r,tmax,rhoVac,rhoTilt,sum,ratio,sourceBound,traceBound,verified:cmp(sum,Q(1n,64n))<0&&cmp(aR,Q(1n))<0&&cmp(ratio,Q(1n,2n))<0&&cmp(sourceBound,Q(10n**20n))<0&&traceBound<1000000n&&cmp(pow(Q(7n,8n),2n),Q(3n,4n))>0&&cmp(pow(Q(7n,8n),4n),Q(1n,2n))>0}}

function budget(shape,i,t,k=2n,kappa=Q(1n)){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>typeof x!=="bigint"||x<5n)||![0,1,2].includes(i)||typeof k!=="bigint"||k<2n)throw Error("extents>=5, order>=2");t=nn(t);kappa=nn(kappa);if(!kappa[0])throw Error("positive kappa");const L=shape[i],min=shape.reduce((a,b)=>a<b?a:b),{R}=constants(),u=div(t,R),valid=L>=64n&&cmp(u,Q(1n))<0,local=min>64n*(k+2n),center=sub(Q(3n),div(pow(t,2n),Q(21n))),trace=valid?mul(Q(1000000n),mul(pow(t,2n),capPow(Q(7n,8n),L))):null,tail=valid&&local?div(mul(Q(2n*10n**20n),capPow(u,k+1n)),sub(Q(1n),u)):null,total=tail?add(tail,trace):null,cubic=valid?mul(Q(2000000000n),pow(t,3n)):null;
return {shape,i,L,minExtent:min,t,kappa,k,analyticRadius:R,analyticComparisonAvailable:valid,coefficientStabilizationCertified:local,dimensionlessQuadraticCenter:center,traceCorrectionUpper:trace,localToInfiniteAnalyticTailUpper:tail,finiteTrialToLimitUpper:total,limitQuadraticRemainderUpper:cubic,physicalLimitQuadraticRemainderUpper:cubic?div(cubic,mul(Q(2n),kappa)):null,scope:"actual dressed trial variational energy density only, not the full sector bottom or spectral normal form",lengthUniformFullSpectralGap:false,weakCouplingMassGapEstablished:false}}

function connectedAudit(){// Formal cumulant of independent signs: disconnected source/interaction terms cancel.
const signs=[-1n,1n],mean=f=>Q(signs.flatMap(a=>signs.map(b=>f(a,b))).reduce((s,v)=>s+v,0n),4n),A=(a,b)=>a,B=(a,b)=>b,C=(a,b)=>a*b,ab=mean((a,b)=>A(a,b)*B(a,b)),abc=mean((a,b)=>A(a,b)*B(a,b)*C(a,b));return {disconnected:ab,connected:abc,verified:cmp(ab,Q(0n))===0&&cmp(abc,Q(1n))===0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,z=Q(0n),o=Q(1n),c=constants(),b=budget([512n,512n,512n],0,Q(1n,10n**15n));T("small norm",()=>c.verified);T("radius",()=>eq(c.R,Q(1n,10n**12n)));T("source bound",()=>cmp(c.sourceBound,Q(10n**20n))<0);T("trace bound",()=>c.traceBound<1000000n);T("local coefficient cutoff",()=>b.coefficientStabilizationCertified&&!budget([512n,256n,512n],0,b.t).coefficientStabilizationCertified);T("finite tail",()=>eq(b.localToInfiniteAnalyticTailUpper,Q(200000000000000n,999n)));T("free",()=>{const v=budget([512n,512n,512n],0,z);return eq(v.dimensionlessQuadraticCenter,Q(3n))&&eq(v.finiteTrialToLimitUpper,z)&&eq(v.limitQuadraticRemainderUpper,z)});T("center",()=>eq(b.dimensionlessQuadraticCenter,sub(Q(3n),Q(1n,21n*10n**30n))));T("quadratic error",()=>eq(b.limitQuadraticRemainderUpper,Q(2n,10n**36n)));T("physical",()=>eq(budget(b.shape,0,b.t,2n,Q(2n)).physicalLimitQuadraticRemainderUpper,div(b.limitQuadraticRemainderUpper,Q(4n))));T("outside disk",()=>!budget(b.shape,0,c.R).analyticComparisonAvailable);T("short length",()=>!budget([63n,512n,512n],0,b.t).analyticComparisonAvailable);T("long length cap",()=>eq(budget([8192n,512n,512n],0,b.t).traceCorrectionUpper,budget([4096n,512n,512n],0,b.t).traceCorrectionUpper));T("cluster connection",()=>connectedAudit().verified);T("scope flags",()=>!b.lengthUniformFullSpectralGap&&!b.weakCouplingMassGapEstablished);T("invalid",()=>[()=>budget([4n,512n,512n],0,z),()=>budget(b.shape,3,z),()=>budget(b.shape,0,z,1n),()=>budget(b.shape,0,z,2n,z)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {constants,budget,connectedAudit,audit};
