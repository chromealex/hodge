function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function sq(x){return mul(x,x)}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function checkLength(L,r){if(typeof L!=="bigint"||typeof r!=="bigint"||L<5n||r<1n||r>=L)throw Error("L>=5, 1<=r<L")}

function windowCoefficient(L,r){checkLength(L,r);let total=Q(0n),asymptotic=Q(0n),correction=Q(0n);const channels=[{label:0,weight:Q(1n,16n),a:Q(1n,3n),b:Q(1n,6n)},{label:2,weight:Q(3n,16n),a:Q(-1n,33n),b:Q(-1n,42n)}];for(const c of channels){c.optimum=div(add(c.a,mul(Q(r-1n),c.b)),Q(r+1n));c.minimum=div(sub(add(sq(sub(c.a,c.b)),sq(c.b)),div(sq(sub(c.a,mul(Q(2n),c.b))),Q(r+1n))),Q(r));c.globalLiftCost=div(add(sq(sub(c.b,c.a)),sq(c.b)),Q(r));total=add(total,mul(c.weight,c.minimum));asymptotic=add(asymptotic,mul(c.weight,add(sq(sub(c.a,c.b)),sq(c.b))));correction=add(correction,mul(c.weight,sq(sub(c.a,mul(Q(2n),c.b)))))}return {L,r,channels,both:r-1n,sourceOnly:1n,targetOnly:1n,freeDefectGap:Q(1n),minimalSecondCoefficient:mul(Q(4n*L),total),perLinkCoefficient:mul(Q(4n),total),asymptoticNumerator:mul(Q(4n),asymptotic),correctionNumerator:mul(Q(4n),correction),scope:"actual conditional projection sum Taylor coefficient, fixed finite lattice only",uniformRemainderEstablished:false,weakCouplingMassGapEstablished:false}}

function splitCoefficient(L,alpha){checkLength(L,1n);alpha=nn(alpha);if(cmp(alpha,Q(1n))>0)throw Error("0<=alpha<=1");const m=alpha[0]&&cmp(alpha,Q(1n))<0?3n:2n;return {L,alpha,affectedBlocks:m,sourceRequired:[Q(1n,3n),Q(-1n,33n)],minimum:mul(Q(31n*L,1089n),Q(m-1n,m)),scope:"fixed-lattice leading coefficient; no uniform remainder"}}

function budget(L,r,t){checkLength(L,r);t=nn(t);if(cmp(t,Q(1n,128n*(r+1n)))>0)throw Error("t<=1/[128(r+1)]");const rho=mul(Q(24n),t),eps=div(rho,Q(2n)),den=sub(Q(1n),mul(Q(2n*r+1n),eps)),w=add(mul(Q(3n*r,4n),sq(rho)),div(mul(Q(3n*r*(r+1n)),sq(eps)),den)),base=sub(Q(3n*r),w),high=mul(Q(3n*(r+1n)),sub(Q(1n),eps)),defect=sub(high,base);return {...windowCoefficient(L,r),t,rhoUpper:rho,epsilonUpper:eps,conditionalWidthUpper:w,conditionalHighLower:high,conditionalDefectCoefficient:defect,wholePerLinkLower:div(base,Q(r)),simpleWholePerLinkLower:sub(Q(3n),mul(Q(1000n*(r+1n)),sq(t))),conditionalProjectionWeight:Q(1n,r),scope:"actual weighted window forms, conditional spectral bound; not global gap"}}

function windowsAudit(L,r){if(!Number.isSafeInteger(L)||!Number.isSafeInteger(r)||L<5||L>128||r<1||r>=L)throw Error("small window geometry");const windows=Array.from({length:L},(_,a)=>new Set(Array.from({length:r},(_,j)=>(a+j)%L)));let verified=true;for(let l=0;l<L;l++){const m=(l+1)%L,b=windows.filter(w=>w.has(l)&&w.has(m)).length,s=windows.filter(w=>w.has(l)&&!w.has(m)).length,t=windows.filter(w=>!w.has(l)&&w.has(m)).length;verified&&=b===r-1&&s===1&&t===1&&windows.filter(w=>w.has(l)).length===r}return {L,r,verified}}

function leastSquares(r){const w=windowCoefficient(r+5n,r);return w.channels.every(c=>{const f=v=>div(add(add(sq(sub(v,c.a)),sq(v)),mul(Q(r-1n),sq(sub(v,c.b)))),Q(r));return cmp(f(c.optimum),c.minimum)===0&&[Q(-1n),Q(0n),Q(1n,7n),Q(1n)].every(v=>cmp(f(v),add(c.minimum,mul(Q(r+1n,r),sq(sub(v,c.optimum)))))===0)})}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,z=Q(0n),o=Q(1n),a=windowCoefficient(64n,1n),b=windowCoefficient(64n,8n);T("stage137",()=>eq(a.perLinkCoefficient,Q(31n,2178n)));T("formula",()=>eq(b.perLinkCoefficient,div(sub(b.asymptoticNumerator,div(b.correctionNumerator,Q(9n))),Q(8n))));T("label zero unchanged",()=>eq(b.channels[0].optimum,Q(1n,6n)));T("asymptotic",()=>cmp(b.channels[1].optimum,Q(-1n,42n))>0&&cmp(b.channels[1].optimum,Q(-1n,66n))<0);T("decreases",()=>Array.from({length:62},(_,j)=>BigInt(j+1)).every(r=>cmp(windowCoefficient(64n,r).perLinkCoefficient,windowCoefficient(64n,r+1n).perLinkCoefficient)>0));T("positive",()=>cmp(windowCoefficient(64n,63n).perLinkCoefficient,z)>0);T("split endpoints",()=>[z,o].every(x=>eq(splitCoefficient(64n,x).minimum,a.minimalSecondCoefficient)));T("split interior",()=>eq(splitCoefficient(64n,Q(1n,2n)).minimum,mul(Q(4n,3n),a.minimalSecondCoefficient)));T("free gap",()=>eq(b.freeDefectGap,o));for(const L of [5,8,16,64])for(const r of [1,2,L-1])T("window "+L+"/"+r,()=>windowsAudit(L,r).verified);for(const r of [1n,2n,8n,63n])T("least squares "+r,()=>leastSquares(r));T("conditional free",()=>eq(budget(64n,8n,z).wholePerLinkLower,Q(3n)));T("conditional bound",()=>[1n,2n,8n,63n].every(r=>{const b=budget(64n,r,Q(1n,128n*(r+1n)));return cmp(b.wholePerLinkLower,b.simpleWholePerLinkLower)>=0&&cmp(b.conditionalDefectCoefficient,Q(2n))>0}));T("flags",()=>!b.uniformRemainderEstablished&&!b.weakCouplingMassGapEstablished);T("invalid",()=>[()=>windowCoefficient(4n,1n),()=>windowCoefficient(64n,64n),()=>splitCoefficient(64n,Q(2n)),()=>budget(64n,8n,Q(1n,128n)),()=>windowsAudit(4,1)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {windowCoefficient,splitCoefficient,budget,windowsAudit,leastSquares,audit};
