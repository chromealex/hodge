function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function cmp(x,y){const z=x[0]*y[1]-x[1]*y[0];return z<0n?-1:z>0n?1:0}

function ceil(x){if(x[0]<0n)throw Error("nonnegative");return (x[0]+x[1]-1n)/x[1]}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function ceilLog2(n){if(typeof n!=="bigint"||n<1n)throw Error("positive");return n===1n?0n:BigInt((n-1n).toString(2).length)}

function isqrt(n){if(n<0n)throw Error("nonnegative");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){const y=(x+n/x)/2n;if(y>=x)return x;x=y}}

function ceilSqrt(n){const k=isqrt(n);return k*k===n?k:k+1n}

function budget(beta,M,r){beta=nn(beta);r=nn(r);if(!beta[0]||typeof M!=="bigint"||M<1n||!r[0]||cmp(r,Q(1n))>0)throw Error("beta>0, M positive, 0<r<=1");const n=4n*M,u=ceil(mul(beta,Q(M))),S=ceilSqrt(M),R=2n*ceilSqrt(u)+4n*ceilSqrt(ceil(div(Q(n),r))),D=5n*u+ceilLog2(ceil(div(Q(4n),r))),T=S*(1n+R)*(D+ceilLog2(R)),K=R*(R+2n*u),H=ceilLog2(ceil(div(Q(4n*T*T),r)))+2n*(K+4n*S*T);return {beta,M,r,n,u,S,R,innerRadiusExponent:D,flowTime:T,logDensityRatioUpper:K,radialResponseLowerExponent:H,radialResponseLower:H<=4096n?Q(1n,2n**H):null,actualFixedCutoffRadialLowerCertified:true,volumeUniformLowerCertified:false,physicalGapCertified:false,continuumCertified:false}}

function gapBudget(beta,M){const v=budget(beta,M,Q(1n,2n)),L=34816n,H=2n*v.radialResponseLowerExponent+ceilLog2(4n*L*L);return {...v,radialResponseConstant:L,finiteCutoffDeficitLowerExponent:H,finiteCutoffDeficitLower:H<=4096n?Q(1n,2n**H):null,actualFixedCutoffTransferDeficitLowerCertified:true,improvesStage28DirectBound:false}}

function tailAudit(r){r=nn(r);if(!r[0]||cmp(r,Q(1n))>0)throw Error("0<r<=1");const p=div(r,Q(16n)),conditionalVarianceLower=sub(r,div(p,sub(Q(1n),p))),target=mul(Q(7n,8n),r);return {p,conditionalVarianceLower,target,verified:cmp(conditionalVarianceLower,target)>=0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("integer square-root outward",()=>Array.from({length:1000},(_,i)=>BigInt(i)).every(x=>ceilSqrt(x)**2n>=x&&(x===0n||(ceilSqrt(x)-1n)**2n<x)));for(const r of [Q(1n),Q(1n,2n),Q(1n,10n),Q(1n,100000n)])T("truncated variance "+r[0]+"/"+r[1],()=>tailAudit(r).verified);const v=budget(Q(1n),3n,Q(1n,2n));T("gradient scale",()=>v.innerRadiusExponent>=5n*v.u+3n);T("radius noise margin",()=>{const z=v.R-2n*ceilSqrt(v.u);return cmp(Q(v.n,z*z),div(v.r,Q(16n)))<=0});T("flow time",()=>v.flowTime>=v.S*(1n+v.R)*v.innerRadiusExponent);T("symbolic exponent",()=>gapBudget(Q(100n),3000000n).finiteCutoffDeficitLower===null);T("finite cutoff gap budget",()=>gapBudget(Q(1n),3n).finiteCutoffDeficitLowerExponent>2n*v.radialResponseLowerExponent);T("radial constant",()=>16n*128n*(1n+4n*4n)===34816n);T("scope flags",()=>v.actualFixedCutoffRadialLowerCertified&&!v.volumeUniformLowerCertified&&!v.physicalGapCertified&&!v.continuumCertified);T("invalid",()=>[()=>budget(Q(0n),1n,Q(1n)),()=>budget(Q(1n),0n,Q(1n)),()=>budget(Q(1n),1n,Q(0n)),()=>budget(Q(1n),1n,Q(2n))].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualVolumeUniformWeakCouplingGapCertified:false}}

export {budget,gapBudget,tailAudit,audit};
