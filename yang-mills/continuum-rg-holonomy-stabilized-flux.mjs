function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(a,b){return Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}

function sub(a,b){return Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1])}

function mul(a,b){return Q(a[0]*b[0],a[1]*b[1])}

function div(a,b){return Q(a[0]*b[1],a[1]*b[0])}

function cmp(a,b){const x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0}

function min(a,b){return cmp(a,b)<=0?a:b}

function distInteger(a){a=Q(...a);const d=(a[0]%a[1]+a[1])%a[1];return Q(d<a[1]-d?d:a[1]-d,a[1])}

function budget(L,n,alphaOverPi=Q(1n,2n)){if(!Array.isArray(L)||L.length!==3||L.some(x=>typeof x!=="bigint"||x<4n)||typeof n!=="bigint"||n===0n)throw Error("periods >=4, nonzero pure xy flux integer");const N=n<0n?-n:n,area=L[0]*L[1],d=distInteger(alphaOverPi),thetaLo=Q(6n*N,area),thetaHi=Q(44n*N,7n*area),twistLower=div(mul(Q(16n),mul(d,d)),Q(L[2]*L[2])),twistUpper=div(mul(Q(1936n,49n),mul(d,d)),Q(L[2]*L[2])),margin=sub(twistLower,mul(Q(6n),thetaHi)),smallAngle=6n*N<area,cert=smallAngle&&d[0]>0n&&cmp(margin,Q(0n))>0,V=L.reduce((a,b)=>a*b,1n);return {L,n,alphaOverPi:Q(...alphaOverPi),distanceToInteger:d,thetaLower:thetaLo,thetaUpper:thetaHi,chargedTwistLower:twistLower,chargedTwistUpper:twistUpper,sufficientChargedAxialHessianMarginLower:margin,convexAngleCondition:smallAngle,nonflatLocalMinimumCertified:cert,morseBottKernelDimensionIfCertified:cert?3n*V+2n:null,fixedLatticeOpenBasinDerivedIfCertified:cert,arbitraryXYHolonomiesAllowed:true,fullNonAbelianClassificationCertified:false,physicalScaleBasinWeightCertified:false,physicalGapCertified:false,continuumCertified:false}}

function qm(a,b){const [w,x,y,z]=a,[s,i,j,k]=b;return [sub(sub(sub(mul(w,s),mul(x,i)),mul(y,j)),mul(z,k)),add(add(mul(w,i),mul(x,s)),sub(mul(y,k),mul(z,j))),add(add(mul(w,j),mul(y,s)),sub(mul(z,i),mul(x,k))),add(add(mul(w,k),mul(z,s)),sub(mul(x,j),mul(y,i)))]}

function qc(a){return [a[0],...a.slice(1).map(x=>Q(-x[0],x[1]))]}

function qa(a,b){return a.map((v,i)=>add(v,b[i]))}

function qs(a,b){return a.map((v,i)=>sub(v,b[i]))}

function scale(a,c){return a.map(v=>mul(v,c))}

function norm2(a){return a.reduce((s,v)=>add(s,mul(v,v)),Q(0n))}

function jetmul(a,b){return [qm(a[0],b[0]),qa(qm(a[1],b[0]),qm(a[0],b[1])),qa(qa(qm(a[2],b[0]),scale(qm(a[1],b[1]),Q(2n))),qm(a[0],b[2]))]}

function geodesic(u,v){return [u,qm(u,v),scale(u,mul(Q(-1n),norm2(v)))]}

function flatVerticalFaceAudit(){const z=Q(0n),I=[Q(1n),z,z,z],fields=[I,[Q(3n,5n),Q(4n,5n),z,z],[Q(5n,13n),Q(12n,13n),z,z]],vs=[[z,Q(1n,2n),Q(-2n,3n),Q(3n,4n)],[z,z,Q(1n),z],[z,Q(2n),z,Q(-1n,3n)]],fixed=q=>[q,[z,z,z,z],[z,z,z,z]];let checked=0;for(const U of fields)for(const Z of fields)for(const v of vs)for(const w of vs){const P=jetmul(jetmul(jetmul(geodesic(U,v),fixed(Z)),geodesic(U,w).map(qc)),fixed(qc(Z)));const exact=norm2(qs(v,qm(qm(Z,w),qc(Z))));if(cmp(mul(Q(-1n),P[2][0]),exact)!==0)throw Error("vertical face jet");checked++}return {checked,verified:checked===81}}

function fluxAudit(Lx,Ly,n){if(!Number.isSafeInteger(Lx)||!Number.isSafeInteger(Ly)||Lx<4||Ly<4||Lx>32||Ly>32||!Number.isSafeInteger(n)||!n)throw Error("small geometry");const M=Lx*Ly,mod=v=>(v%M+M)%M,ux=(x,y)=>mod(n*y),uy=(x,y)=>y===Ly-1?mod(-n*Ly*x):0;let count=0;for(let x=0;x<Lx;x++)for(let y=0;y<Ly;y++){const p=mod(ux(x,y)+uy((x+1)%Lx,y)-ux(x,(y+1)%Ly)-uy(x,y));if(p!==mod(-n))throw Error("flux seam");count++}return {count,verified:count===M}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("exact vertical face jets",()=>flatVerticalFaceAudit().verified);for(const l of [[4,4,1],[8,12,1],[16,16,1],[16,20,-2]])T("periodic flux "+l,()=>fluxAudit(...l).verified);for(const l of [4n,8n,16n,32n,10000n])T("minimal flux stable aspect ratio "+l,()=>{const v=budget([4n*l,4n*l,l],1n);return v.nonflatLocalMinimumCertified&&cmp(v.sufficientChargedAxialHessianMarginLower,Q(184n,7n*(4n*l)**2n))===0});T("central z holonomy no stability certificate",()=>!budget([64n,64n,16n],1n,Q(1n)).nonflatLocalMinimumCertified);T("cubic minimal flux not settled by bound",()=>!budget([64n,64n,64n],1n).nonflatLocalMinimumCertified);T("negative angle modulo integer",()=>cmp(distInteger(Q(-7n,4n)),Q(1n,4n))===0&&cmp(distInteger(Q(13n,2n)),Q(1n,2n))===0);T("large flux excluded",()=>!budget([16n,16n,4n],100n).nonflatLocalMinimumCertified);T("scope flags",()=>{const v=budget([16n,16n,4n],1n);return v.nonflatLocalMinimumCertified&&v.fixedLatticeOpenBasinDerivedIfCertified&&!v.fullNonAbelianClassificationCertified&&!v.physicalScaleBasinWeightCertified&&!v.physicalGapCertified&&!v.continuumCertified});T("invalid",()=>[()=>budget([4n,4n],1n),()=>budget([4n,4n,4n],0n),()=>fluxAudit(4,4,0)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,physicalGapCertified:false,independentReviewCompleted:false}}

export {budget,flatVerticalFaceAudit,fluxAudit,audit};
