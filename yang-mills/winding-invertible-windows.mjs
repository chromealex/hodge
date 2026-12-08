function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function sq(x){return mul(x,x)}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function ceilSqrt(m){let a=0n,b=1n;while(b*b<m)b*=2n;while(b-a>1n){const c=(a+b)/2n;if(c*c>=m)b=c;else a=c}return b}

function profile(m){if(typeof m!=="bigint"||m<1n||m>4096n)throw Error("1<=m<=4096 for calculator");const r=2n*m-1n,c=ceilSqrt(m),delta=Q(1n,m*c),base=Array.from({length:Number(r)},(_,j)=>Q(m-(BigInt(j)>=m-1n?BigInt(j)-(m-1n):(m-1n)-BigInt(j)),m*m)),w=base.map((v,j)=>add(mul(sub(Q(1n),delta),v),BigInt(j)===m-1n?delta:Q(0n))),s2=w.reduce((s,v)=>add(s,sq(v)),Q(0n)),edges=[Q(0n),...w,Q(0n)],d2=edges.slice(1).reduce((s,v,j)=>add(s,sq(sub(v,edges[j]))),Q(0n)),recovery=div(sq(delta),s2),ratio=div(d2,s2);return {m,r,ceilSqrt:c,delta,weights:w,s2,d2,ratio,recovery,recoveryLower:Q(1n,16n*m*m),ratioUpper:Q(16n,m*m),universalRecoveryUpper:div(ratio,Q(2n))}}

function budget(L,m,t,kappa=Q(1n)){if(typeof L!=="bigint"||L<16n)throw Error("L>=16");const p=profile(m);if(p.r>=L)throw Error("proper window required");t=nn(t);kappa=nn(kappa);if(!kappa[0]||cmp(t,Q(1n,1000000n))>0)throw Error("t<=1e-6, kappa>0");const t2=sq(t),t4=sq(t2),rho=mul(Q(24n),t),eps=div(rho,Q(2n)),high=mul(Q(6n),sub(Q(1n),eps)),zetaUpper=add(Q(3n),mul(Q(160n),t2)),g=sub(high,zetaUpper),upper=mul(Q(16000000000000n),add(t4,mul(t2,p.ratio)));return {...p,L,t,kappa,conditionalHighMinusCenterLower:g,conditionalDefectMultiplier:mul(p.recovery,sq(g)),simpleConditionalDefectMultiplier:Q(1n,4n*m*m),trialPerLinkUpper:upper,trialWholeUpper:mul(Q(L),upper),simpleTrialPerLinkUpper:mul(Q(256000000000000n),add(t4,div(t2,Q(m*m)))),globalResidualMultiplier:div(Q(1n),mul(Q(L),p.s2)),freeComplementLower:Q(18n),scope:"actual finite-coupling squared-window lower relative to conditional projections, not centered interacting complement gap",fixedCouplingGlobalComplementGap:false,weakCouplingMassGapEstablished:false}}

function convolutionAudit(L,m){if(!Number.isSafeInteger(L)||!Number.isSafeInteger(m)||L<5||L>128||m<1||2*m-1>=L)throw Error("small cyclic geometry");const p=profile(BigInt(m)),z=Q(0n),v=Array.from({length:L},(_,j)=>Q(BigInt((j*j+3*j)%11-5))),shift=(j)=>(j+L)%L;const w=Array(L).fill(z);for(let j=0;j<2*m-1;j++)w[shift(j-m+1)]=p.weights[j];const y=Array.from({length:L},(_,a)=>v.reduce((s,x,j)=>add(s,mul(w[shift(j-a)],x)),z)),norm=x=>x.reduce((s,a)=>add(s,sq(a)),z),sum=x=>x.reduce(add,z),vv=norm(v),yy=norm(y),mean=div(sq(sum(v)),Q(BigInt(L))),lower=add(mean,mul(sq(p.delta),sub(vv,mean)));return {verified:cmp(yy,lower)>=0&&cmp(sum(y),sum(v))===0,yy,lower}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n),t=Q(1n,1000000n);for(const m of [1n,2n,3n,4n,8n,16n,32n,63n]){T("profile "+m,()=>{const p=profile(m);return eq(p.weights.reduce(add,z),o)&&cmp(p.recovery,p.recoveryLower)>=0&&cmp(p.ratio,p.ratioUpper)<=0&&cmp(p.recovery,p.universalRecoveryUpper)<=0&&cmp(p.s2,Q(4n,m))<=0});T("finite budget "+m,()=>{const b=budget(256n,m,t);return cmp(b.conditionalHighMinusCenterLower,Q(2n))>0&&cmp(b.conditionalDefectMultiplier,b.simpleConditionalDefectMultiplier)>=0&&cmp(b.trialPerLinkUpper,b.simpleTrialPerLinkUpper)<=0})}for(const [L,m] of [[5,1],[5,2],[16,8],[64,16],[128,63]])T("convolution "+L+"/"+m,()=>convolutionAudit(L,m).verified);T("free trial",()=>eq(budget(64n,8n,z).trialWholeUpper,z));T("free lower",()=>eq(budget(64n,8n,z).freeComplementLower,Q(18n)));T("singleton",()=>eq(profile(1n).recovery,o)&&eq(profile(1n).ratio,Q(2n)));T("scope flags",()=>!budget(64n,8n,t).fixedCouplingGlobalComplementGap&&!budget(64n,8n,t).weakCouplingMassGapEstablished);T("invalid",()=>[()=>profile(0n),()=>budget(15n,1n,z),()=>budget(16n,9n,z),()=>budget(64n,8n,Q(1n,1000n)),()=>budget(64n,8n,z,z)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {profile,budget,convolutionAudit,audit};
