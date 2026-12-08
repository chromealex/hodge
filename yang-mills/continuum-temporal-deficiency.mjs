function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function ceil(x){return (x[0]+x[1]-1n)/x[1]}

function ceilLog2(n){if(n<1n)throw Error("positive");return n===1n?0n:BigInt((n-1n).toString(2).length)}

function budget(beta,delta,m=1n){beta=nn(beta);delta=nn(delta);if(delta[0]===0n||cmp(delta,Q(12n))>0||typeof m!=="bigint"||m<1n)throw Error("0<delta<=12, m>=1");const h=ceil(add(Q(1n),mul(Q(6n),beta))),entropy=4n+2n*ceilLog2(h),x=mul(beta,delta),rate=x[0]/x[1]-entropy,exponent=(rate>0n?rate:0n)*m,used=exponent>4096n?4096n:exponent;return {beta,delta,m,entropyDyadicUpper:entropy,conditionalProbabilityUpper:Q(1n,2n**used),exponent,materializedExponent:used,relativePhysicalIncrementUpper:Q(1n,2n**used),scope:"specified independent temporal link deficiency events, conditional on all spatial fields",actualCollectiveGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function witness(){const real=Q(29n,5n),im=Q(3n,5n),norm2=add(mul(real,real),mul(im,im)),margin=Q(1n,40n),r=add(real,margin),d=Q(1n,80n),cap=Q(1n,10000n);return {real,imaginaryMagnitude:im,norm2,margin,threshold:d,cap,lossBound:mul(Q(42n),cap),verified:cmp(norm2,mul(r,r))>0&&cmp(mul(Q(42n),cap),sub(margin,d))<0}}

function independentGeometry(L,T){if(!Number.isSafeInteger(L)||L<4||L>12||!Number.isSafeInteger(T)||T<4||T>12)throw Error("geometry 4..12");const V=L**3*T,coords=i=>[i%L,Math.floor(i/L)%L,Math.floor(i/L**2)%L,Math.floor(i/L**3)],idx=x=>(((x[3]%T*L+x[2]%L)*L+x[1]%L)*L+x[0]%L),edge=(x,m)=>4*idx(x)+m,shift=(x,m)=>x.map((v,j)=>v+(m===j?1:0)),free=new Set();for(let i=0;i<V;i++){const x=coords(i);if(x.slice(0,3).every(v=>v%2===0)&&x[3]%2===0)free.add(edge(x,3))}let independent=true,incidence=0;for(let i=0;i<V;i++){const x=coords(i);for(let m=0;m<4;m++)for(let n=m+1;n<4;n++){const es=[edge(x,m),edge(shift(x,m),n),edge(shift(x,n),m),edge(x,n)],k=es.filter(e=>free.has(e)).length;independent&&=k<=1;incidence+=k}}return {L,T,selected:free.size,independent,incidence,verified:independent&&incidence===6*free.size}}

function weightedAudit(){// Exact disintegration example: arbitrary endpoint weights, conditional bad probability <=1/5.
const rows=[[2n,8n,13n],[1n,9n,0n],[0n,10n,100n],[2n,8n,7n]];const den=rows.reduce((s,[b,g,w])=>s+(b+g)*w,0n),num=rows.reduce((s,[b,g,w])=>s+b*w,0n);return {den,num,verified:5n*num<=den}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("exact witness margin",()=>witness().verified);for(const [L,t] of [[4,4],[6,4],[8,6]])T("temporal independent color "+L+"/"+t,()=>independentGeometry(L,t).verified);T("weighted disintegration",()=>weightedAudit().verified);const v=budget(Q(100000n),Q(1n,80n));T("positive exponent",()=>v.exponent>1000n);T("product exponent",()=>budget(Q(100000n),Q(1n,80n),3n).exponent===3n*v.exponent);T("beta zero trivial",()=>budget(Q(0n),Q(1n,80n)).exponent===0n);T("materialization",()=>budget(Q(100000000n),Q(1n,80n)).materializedExponent===4096n);T("scope flags",()=>!v.actualCollectiveGapCertified&&!v.physicalGapCertified&&!v.continuumCertified);T("invalid",()=>[()=>budget(Q(-1n),Q(1n)),()=>budget(Q(1n),Q(0n)),()=>budget(Q(1n),Q(13n)),()=>budget(Q(1n),Q(1n),0n)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualCollectiveGapCertified:false}}

export {budget,witness,independentGeometry,weightedAudit,audit};
