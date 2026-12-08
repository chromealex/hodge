function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function sq(x){return mul(x,x)}

function harmonic(R){if(typeof R!=="bigint"||R<1n||R>4096n)throw Error("1<=R<=4096 for calculator");let h=Q(0n);for(let d=1n;d<=R;d++)h=add(h,Q(1n,d));return h}

function budget(b,M){if(typeof b!=="bigint"||b<8n||b%4n||typeof M!=="bigint"||M<5n)throw Error("b>=8 divisible by 4, M>=5");const R=b/4n,H=harmonic(R),capacity=div(Q(64n,3n),H),modulation=Q(80n,M*M);return {b,M,R,H,capacity,modulation,dimensionlessCurlRayleighUpper:div(add(capacity,modulation),Q(b*b)),coarseRescaledCurlRayleighUpper:add(capacity,modulation),scope:"actual Wilson identity-fiber weak-field Hessian witness; not conditional nonlinear mixing or physical transfer gap",actualWeakCouplingGapCertified:false,actualPosteriorBoundCertified:false}}

function profileAudit(b){if(!Number.isSafeInteger(b)||b<8||b%4||b>128)throw Error("8<=b<=128 divisible by 4");const R=b/4,h=[Q(0n)];for(let i=1;i<=R;i++)h.push(add(h[i-1],Q(1n,BigInt(i))));const H=h[R],d=x=>Math.min(x,b-x),p=(y,z)=>div(h[Math.min(R,Math.max(d(y),d(z)))],H);let energy=Q(0n),mass=Q(0n),counts=Array(R+1).fill(0);for(let y=0;y<b;y++)for(let z=0;z<b;z++){const u=p(y,z);mass=add(mass,sq(u));for(const [v,w] of [[(y+1)%b,z],[y,(z+1)%b]]){energy=add(energy,sq(sub(p(v,w),u)));const a=Math.max(d(y),d(z)),c=Math.max(d(v),d(w));if(a!==c&&Math.max(a,c)<=R)counts[Math.max(a,c)]++}}return {b,H,energy,mass,counts,verified:!p(0,0)[0]&&counts.slice(1).every((v,i)=>v===8*(i+1)-4)&&cmp(energy,div(Q(8n),H))<=0&&cmp(mass,Q(3n*BigInt(b*b),4n))>=0}}

function pathAudit(b,M=5){if(!Number.isSafeInteger(b)||b<8||b%4||b>32||!Number.isSafeInteger(M)||M<5||M>16)throw Error("small geometry");const B=b*M,C=5*b,R=b/4;const d=x=>Math.min(x%b,b-x%b),p=(y,z)=>Math.min(R,Math.max(d(y),d(z)));let zeros=true;for(let y=0;y<B;y+=b)for(let z=0;z<C;z+=b)zeros&&=p(y,z)===0;const roots=Array.from({length:b},(_,y)=>Array.from({length:b},(_,z)=>p(y,z)));return {b,M,B,C,allCoarseLongitudinalPathsZero:zeros,nonzeroProfile:roots.some(r=>r.some(v=>v>0)),meanZeroByRootOfUnity:M>1,verified:zeros&&roots.some(r=>r.some(v=>v>0))}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;T("harmonic",()=>eq(harmonic(4n),Q(25n,12n)));T("pi majorant",()=>80n>8n*22n*22n/49n);for(const b of [8,12,16,32,64,128])T("profile "+b,()=>profileAudit(b).verified);for(const b of [8,16,32])T("coarse paths "+b,()=>pathAudit(b).verified);T("rescaling",()=>{const v=budget(16n,10n);return eq(mul(Q(256n),v.dimensionlessCurlRayleighUpper),v.coarseRescaledCurlRayleighUpper)});T("capacity decreases",()=>cmp(budget(1024n,100n).capacity,budget(16n,100n).capacity)<0);T("large cross-section",()=>cmp(budget(64n,1000n).modulation,budget(64n,5n).modulation)<0);T("scope flags",()=>!budget(16n,10n).actualPosteriorBoundCertified&&!budget(16n,10n).actualWeakCouplingGapCertified);T("invalid",()=>[()=>budget(7n,5n),()=>budget(8n,4n),()=>profileAudit(9),()=>harmonic(0n)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {harmonic,budget,profileAudit,pathAudit,audit};
