function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function sq(x){return mul(x,x)}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function check(L,r){if(typeof L!=="bigint"||typeof r!=="bigint"||L<16n||r<1n||r>=L||r>4096n)throw Error("L>=16, 1<=r<L, calculator r<=4096")}

function profile(r,kind="tent"){if(typeof r!=="bigint"||r<1n||r>4096n||!["tent","flat"].includes(kind))throw Error("profile type and 1<=r<=4096");const h=Array.from({length:Number(r)},(_,j)=>{const a=BigInt(j+1),b=r-BigInt(j);return kind==="flat"?1n:a<b?a:b}),v=h.map(x=>x*x),Z=v.reduce((s,x)=>s+x,0n),s=v.reduce((s,x)=>s+x*x,0n),d=[0n,...v,0n].slice(1).reduce((s,x,j)=>s+(x-([0n,...v][j]))**2n,0n),ratio=Q(d,s);return {r,kind,Z,s2:Q(s,Z*Z),difference2:Q(d,Z*Z),ratio,k:sub(Q(1n),div(ratio,Q(2n))),ratioLower:Q(1n,r*r),ratioUpper:kind==="tent"?Q(48n,r*r):Q(2n,r)}}

function coefficient(p){const channels=[{label:0,weight:Q(1n,16n),d:Q(-1n),ds:3n,dt:3n},{label:2,weight:Q(3n,16n),d:Q(1n,3n),ds:11n,dt:3n}];let trial=Q(0n),minimum=Q(0n);for(const c of channels){const b=div(mul(Q(-1n),c.d),Q(c.ds+c.dt)),a=add(Q(c.ds*c.ds+c.dt*c.dt),mul(Q(2n*c.ds*c.dt),p.k)),m=add(Q(c.ds),mul(Q(c.dt),p.k));c.trialLift=b;c.optimalLift=div(mul(Q(-1n),mul(c.d,m)),a);c.minimum=mul(mul(sq(c.d),Q(c.dt*c.dt)),div(sub(Q(1n),sq(p.k)),a));c.trial=mul(mul(sq(c.d),Q(c.dt*c.dt,(c.ds+c.dt)**2n)),p.ratio);trial=add(trial,mul(Q(4n),mul(c.weight,c.trial)));minimum=add(minimum,mul(Q(4n),mul(c.weight,c.minimum)))}return {channels,trialPerLink:trial,minimalFirstOrderPerLink:minimum}}

function budget(L,r,t,kind="tent"){check(L,r);t=nn(t);if(cmp(t,Q(1n,1000000n))>0)throw Error("t<=1e-6");const p=profile(r,kind),t2=sq(t),t4=sq(t2),bound=mul(Q(16000000000000n),add(t4,mul(t2,p.ratio))),out={L,r,t,...p,...coefficient(p),freeGlobalFormLowerRelativeToExcess:Q(3n),freeGlobalComplementLower:Q(18n),trialScorePerLinkUpper:bound,trialScoreUpper:mul(Q(L),bound),simpleTentUpper:kind==="tent"?mul(Q(800000000000000n),add(t4,div(t2,Q(r*r)))):null,globalResidualFactor:div(Q(1n),mul(Q(L),p.s2)),scope:"actual finite-coupling squared-window trial form; no interacting complement lower",uniformTrialBound:true,globalComplementGapEstablished:false,weakCouplingMassGapEstablished:false};return out}

function freeAudit(L,r,kind){if(!Number.isSafeInteger(L)||!Number.isSafeInteger(r)||L>128)throw Error("small geometry <=128");check(BigInt(L),BigInt(r));const p=profile(BigInt(r),kind),h=Array.from({length:r},(_,j)=>BigInt(kind==="flat"?1:Math.min(j+1,r-j))**2n),at=(a,l)=>h[(l-a+L)%L]||0n;let verified=true;for(const ns of [Array(L).fill(0n),Array.from({length:L},(_,j)=>j===0||j===1?3n:0n),Array.from({length:L},(_,j)=>BigInt(3*(j%4))),Array.from({length:L},(_,j)=>j===L-1?12n:0n)]){const N=ns.reduce((s,n)=>s+n,0n),ss=ns.reduce((s,n)=>s+n*n,0n),num=Array.from({length:L},(_,a)=>ns.reduce((s,n,l)=>s+at(a,l)*n,0n)).reduce((s,x)=>s+x*x,0n),value=Q(num,p.s2[0]*p.Z*p.Z/p.s2[1]);verified&&=cmp(value,Q(ss))>=0&&cmp(value,Q(3n*N))>=0&&(!N||cmp(value,Q(18n))>=0)}return {L,r,kind,verified}}

function constants(){const q=Q(7n,8n),p=Q(15n,16n),one=Q(1n),poly=div(add(add(one,mul(Q(4n),q)),sq(q)),sq(sq(sub(one,q)))),scalar=add(Q(127000000n),mul(Q(2n),add(mul(Q(3000000n),poly),div(Q(30000000n),sub(one,p))))),vector=add(Q(127000000n),mul(Q(2n),add(div(Q(1000000n),sub(one,q)),div(Q(50000000n),sub(one,p))))),t=Q(1n,1000000n),x=mul(Q(128n,3n),t),a=mul(Q(64n,3n),t),target=div(add(Q(3n),mul(Q(110n),t)),sq(sub(one,t))),targetTail=div(mul(Q(4n),mul(a,sq(x))),mul(t,sub(one,x)));return {scalar,vector,target,targetTail,verified:cmp(scalar,Q(200000000000n))<0&&cmp(vector,Q(200000000000n))<0&&cmp(target,Q(8n))<0&&cmp(targetTail,Q(4n))<0&&16000000000000n*48n<800000000000000n}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,z=Q(0n),b=budget(64n,8n,Q(1n,1000000n));T("row and local budgets",()=>constants().verified);T("free value",()=>eq(budget(64n,8n,z).trialScoreUpper,z));T("free complement",()=>eq(b.freeGlobalComplementLower,Q(18n)));T("global lift",()=>eq(b.channels[0].trialLift,Q(1n,6n))&&eq(b.channels[1].trialLift,Q(-1n,42n)));T("exact leading trial",()=>eq(b.trialPerLink,mul(Q(13n,196n),b.ratio)));T("coefficient sandwich",()=>cmp(b.minimalFirstOrderPerLink,div(b.ratio,Q(16n)))>=0&&cmp(b.minimalFirstOrderPerLink,b.trialPerLink)<=0);for(const r of [1n,2n,3n,4n,8n,16n,32n,63n]){T("profile "+r,()=>{const p=profile(r);return cmp(p.ratio,p.ratioLower)>=0&&cmp(p.ratio,p.ratioUpper)<=0&&p.Z*12n>=r*r*r&&eq(profile(r,"flat").ratio,Q(2n,r))});T("finite t "+r,()=>{const p=budget(64n,r,b.t);return cmp(p.trialScorePerLinkUpper,p.simpleTentUpper)<=0})}for(const [L,r] of [[16,1],[16,8],[16,15],[64,63]])T("free convolution "+L+"/"+r,()=>freeAudit(L,r,"tent").verified&&freeAudit(L,r,"flat").verified);T("scope flags",()=>b.uniformTrialBound&&!b.globalComplementGapEstablished&&!b.weakCouplingMassGapEstablished);T("invalid",()=>[()=>budget(15n,1n,z),()=>budget(64n,64n,z),()=>budget(64n,8n,Q(1n,1000n)),()=>profile(1n,"bad"),()=>freeAudit(129,1,"tent")].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {profile,coefficient,budget,freeAudit,constants,audit};
