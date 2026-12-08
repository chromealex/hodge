function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||b===0n)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(a,b){return Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}

function sub(a,b){return Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1])}

function mul(a,b){return Q(a[0]*b[0],a[1]*b[1])}

function div(a,b){return Q(a[0]*b[1],a[1]*b[0])}

function cmp(a,b){const x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0}

function pos(a){if(!Array.isArray(a)||a.length!==2||typeof a[0]!=="bigint"||typeof a[1]!=="bigint"||a[0]<=0n||a[1]<=0n)throw Error("positive rational");return Q(...a)}

function sqrtFloor(n){if(typeof n!=="bigint"||n<0n)throw Error("nonnegative integer");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){const y=(x+n/x)/2n;if(y>=x)return x;x=y}}

function ceilSqrt(a){a=pos(a);const n=sqrtFloor(a[0]/a[1]);return n*n*a[1]===a[0]?n:n+1n}

function budget(L,n){if(!Array.isArray(L)||L.length!==3||L.some(x=>typeof x!=="bigint"||x<4n)||typeof n!=="bigint"||n===0n)throw Error("periods >=4, nonzero pure xy flux integer");const N=n<0n?-n:n,area=L[0]*L[1],lo=Q(6n*N,area),hi=Q(44n*N,7n*area),R=ceilSqrt(div(Q(2n),lo)),T=ceilSqrt(div(Q(576n),lo)),lengths=[2n*T+4n,2n*R+4n,2n*T+4n],conditions={smallAngle:cmp(hi,Q(1n,256n))<=0,hatWidthLower:cmp(mul(lo,Q(R*R)),Q(2n))>=0,hatWidthUpper:cmp(mul(hi,Q(R*R)),Q(3n))<=0,smallStripAngle:cmp(mul(hi,Q(R)),Q(1n,8n))<=0,cutoffCost:cmp(mul(lo,Q(T*T)),Q(576n))>=0,boxFits:lengths.every((x,i)=>x<=L[i])};const sufficient=Object.values(conditions).every(Boolean),packed=lengths.reduce((p,x,i)=>p*(L[i]/x),1n);return {L,n,thetaLower:lo,thetaUpper:hi,R,T,lengths,conditions,negativeDirectionsLower:sufficient?packed:0n,hessianRayleighUpper:sufficient?Q(-lo[0],8n*lo[1]):null,actualPureFluxInstabilityDerived:sufficient,assumesCommutingPureConstantCurvature:true,arbitraryGlobalHolonomiesAllowed:true,smallestFluxAlwaysCovered:false,generalCriticalPointsClassified:false,physicalGapCertified:false,continuumCertified:false}}

function hat(R){if(typeof R!=="bigint"||R<1n||R>1000n)throw Error("R=1..1000");const f=x=>Q(R-(x<0n?-x:x)>0n?R-(x<0n?-x:x):0n,R);let S=Q(0n),D=Q(0n),M=Q(0n);for(let x=-R-1n;x<=R;x++){const a=f(x),d=sub(f(x+1n),a);S=add(S,mul(a,a));D=add(D,mul(d,d));M=add(M,mul(Q(x*x),mul(a,a)))}return {verified:cmp(S,Q(2n*R*R+1n,3n*R))===0&&cmp(D,Q(2n,R))===0&&cmp(M,Q(R**4n-1n,15n*R))===0&&cmp(div(D,S),Q(3n,R*R))<=0&&cmp(div(M,S),Q(R*R,10n))<=0}}

function imsAudit(){const H=[[4n,1n,0n,-2n],[1n,-3n,2n,0n],[0n,2n,1n,3n],[-2n,0n,3n,2n]],v=[Q(2n),Q(-1n,3n),Q(4n,5n),Q(-2n)],c=[Q(1n,3n),Q(2n,3n),Q(0n),Q(1n)];let actual=Q(0n),main=Q(0n),err=Q(0n);for(let i=0;i<4;i++)for(let j=0;j<4;j++){const h=mul(Q(H[i][j]),mul(v[i],v[j])),d=sub(c[i],c[j]);actual=add(actual,mul(h,mul(c[i],c[j])));main=add(main,mul(h,mul(c[i],c[i])));err=add(err,mul(Q(1n,2n),mul(h,mul(d,d))))}return {verified:cmp(actual,sub(main,err))===0}}

function cutoffAudit(T){if(!Number.isSafeInteger(T)||T<1||T>20)throw Error("small T");const f=x=>Q(BigInt(Math.max(0,T-Math.abs(x))),BigInt(T));let S=Q(0n),D=Q(0n);for(let x=-T-1;x<=T+1;x++){S=add(S,mul(f(x),f(x)));const d=sub(f(x+1),f(x));D=add(D,mul(d,d))}for(const dx of [-1,0,1])for(const dz of [-1,0,1]){let E=Q(0n);for(let x=-T-2;x<=T+2;x++)for(let z=-T-2;z<=T+2;z++){const d=sub(mul(f(x),f(z)),mul(f(x+dx),f(z+dz)));E=add(E,mul(d,d))}if(cmp(E,mul(Q(4n),mul(S,D)))>0)throw Error("cutoff bound")}return true}

function packingAudit(){const L=[40,24,40],width=[10,6,10],support=[3,1,3],map=new Map();let n=0;for(let x=0;x<L[0];x+=width[0])for(let y=0;y<L[1];y+=width[1])for(let z=0;z<L[2];z+=width[2]){n++;for(let i=-support[0];i<=support[0];i++)for(let j=-support[1];j<=support[1];j++)for(let k=-support[2];k<=support[2];k++){const p=[x+5+i,y+3+j,z+5+k],key=p.join(",");if(map.has(key))throw Error("overlap");map.set(key,n)}}for(const [key,a] of map){const p=key.split(",").map(Number);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){const q=p.map((v,l)=>(v+[i,j,k][l]+L[l])%L[l]),b=map.get(q.join(","));if(b&&a!==b)throw Error("cross-box face")}}return n===64}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};for(const R of [1n,2n,16n,32n,128n])T("exact hat sums "+R,()=>hat(R).verified);T("independent IMS identity",()=>imsAudit().verified);for(const t of [2,3,7])T("product cutoff "+t,()=>cutoffAudit(t));T("periodic separated support",packingAudit);T("negative constant arithmetic",()=>cmp(sub(div(add(add(Q(3n,2n),Q(17n,10n)),Q(-15n,4n)),Q(2n)),Q(-1n,8n)),Q(-1n,8n))<0);T("pure flux positive certificate",()=>{const v=budget([10000n,10000n,10000n],50000n);return v.actualPureFluxInstabilityDerived&&v.negativeDirectionsLower>0n&&v.hessianRayleighUpper[0]<0n});T("minimal flux not covered",()=>!budget([128n,128n,128n],1n).actualPureFluxInstabilityDerived);T("large angle rejected",()=>!budget([100n,100n,100n],1000n).actualPureFluxInstabilityDerived);T("sqrt ceiling",()=>ceilSqrt(Q(2n))===2n&&ceilSqrt(Q(16n,4n))===2n&&ceilSqrt(Q(100000000000000000000n))===10000000000n);T("scope flags",()=>!budget([10000n,10000n,10000n],50000n).physicalGapCertified);T("invalid",()=>[()=>budget([4n,4n],1n),()=>budget([4n,4n,4n],0n),()=>ceilSqrt(Q(0n))].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,physicalGapCertified:false,independentReviewCompleted:false}}

export {budget,hat,imsAudit,cutoffAudit,audit};
