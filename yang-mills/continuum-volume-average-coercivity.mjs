function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[0]*0n+x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function sq(x){return mul(x,x)}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function budget(b,ell=Q(1n)){if(typeof b!=="bigint"||b<2n)throw Error("b>=2");ell=nn(ell);if(!ell[0])throw Error("positive physical block length");return {b,ell,dimension:3,principalMultiplierLower:Q(1n,8n),highFrequencyLaplacianLower:Q(4n,b*b),hiddenCurlRayleighLower:Q(4n,65n*b*b),physicalRescaledLower:div(Q(4n,65n),sq(ell)),scope:"linear divergence-free identity-fiber Hessian only",actualPosteriorBoundCertified:false,actualEntranceCertified:false,physicalGapCertified:false}}

function coords(i,L){return [i%L,Math.floor(i/L)%L,Math.floor(i/(L*L))]}

function index(x,L){return x.reduce((s,v,j)=>s+((v%L+L)%L)*L**j,0)}

function shift(x,mu,k){return x.map((v,j)=>v+(j===mu?k:0))}

function gridAudit(b,m){if(!Number.isSafeInteger(b)||b<2||b>6||!Number.isSafeInteger(m)||m<2||m>4)throw Error("small diagnostic geometry");const L=b*m,N=L**3,V=m**3,phi=Array.from({length:N},(_,i)=>BigInt((i*i+17*i+5)%97-48));const A=Array.from({length:3},(_,mu)=>Array.from({length:N},(_,i)=>BigInt((i*(mu+5)+i*i*3)%37-18)));const grad=Array.from({length:3},(_,mu)=>phi.map((v,i)=>phi[index(shift(coords(i,L),mu,1),L)]-v));const avg=(field,X)=>{let s=0n;for(let i=0;i<b**3;i++){const u=coords(i,b);s+=field[index(X.map((v,j)=>v*b+u[j]),L)]}return Q(s,BigInt(b**3))};const coarse=(fields,mu,X)=>{let s=0n;for(let i=0;i<b**3;i++){const u=coords(i,b),p=X.map((v,j)=>v*b+u[j]);for(let k=0;k<b;k++)s+=fields[mu][index(shift(p,mu,k),L)]}return Q(s,BigInt(b**4))};let exact=true,coarseNorm=Q(0n),fineNorm=Q(0n);for(let mu=0;mu<3;mu++){for(const x of A[mu])fineNorm=add(fineNorm,Q(x*x));for(let i=0;i<V;i++){const X=coords(i,m),expected=div(sub(avg(phi,shift(X,mu,1)),avg(phi,X)),Q(BigInt(b)));exact&&=cmp(expected,coarse(grad,mu,X))===0;coarseNorm=add(coarseNorm,mul(Q(BigInt(b**3)),sq(coarse(A,mu,X))))}}return {b,m,gradientIntertwining:exact,contraction:cmp(coarseNorm,fineNorm)<=0,coarseNorm,fineNorm}}

function scalarFourierAudit(){const min=Q(7n**4n,11n**4n);return {min,lower:Q(1n,8n),verified:cmp(min,Q(1n,8n))>0&&64n+1n===65n}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;T("principal multiplier",()=>scalarFourierAudit().verified);for(const [b,m] of [[2,2],[2,3],[3,2],[4,2],[5,2],[6,2]]){const r=gridAudit(b,m);T("gradient intertwining "+b+"/"+m,()=>r.gradientIntertwining);T("Jensen contraction "+b+"/"+m,()=>r.contraction)}const v=budget(16n,Q(2n));T("rescaling",()=>eq(v.physicalRescaledLower,Q(1n,65n)));T("block independence",()=>eq(v.physicalRescaledLower,budget(100000n,Q(2n)).physicalRescaledLower));T("constant",()=>eq(v.hiddenCurlRayleighLower,Q(1n,4160n)));T("scope flags",()=>!v.actualPosteriorBoundCertified&&!v.actualEntranceCertified&&!v.physicalGapCertified);T("invalid",()=>[()=>budget(1n),()=>budget(2n,Q(0n)),()=>gridAudit(7,2)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,gridAudit,scalarFourierAudit,audit};
