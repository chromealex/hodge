function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function max(x,y){return cmp(x,y)>=0?x:y}

function prob(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n||x[0]>x[1])throw Error("probability rational");return Q(...x)}

function comparison(k,q,a){if(typeof k!=="bigint"||k<1n)throw Error("k>=1");q=prob(q);if(!Array.isArray(a)||a.length!==2||typeof a[0]!=="bigint"||typeof a[1]!=="bigint"||a[0]<=0n||a[1]<=0n)throw Error("positive physical spacing");a=Q(...a);const tau=mul(Q(2n*k),a),err=Q(7n,k+1n),upper=min(Q(1n),add(q,err)),massLower=div(sub(Q(1n),upper),tau),linearLower=div(sub(Q(1n),q),mul(Q(2n*(k+7n)),a));return {k,q,a,tau,correlationErrorUpper:min(Q(1n),err),blockedRatioLower:q,blockedRatioUpper:upper,conditionalPhysicalMassLower:max(massLower,linearLower),scope:"actual staggered fine retained windows; q supplied, not computed; no coarse-scale entrance estimate",actualWindowCorrelationCertified:false,physicalGapCertified:false,continuumCertified:false}}

function eigenAudit(r,k){r=prob(r);if(typeof k!=="bigint"||k<1n||k>256n)throw Error("small diagnostic k");const d=sub(Q(1n),r),p=Q(r[0]**k,r[1]**k),h=max(Q(0n),sub(Q(1n),mul(Q(7n,2n),d))),lo=mul(p,mul(h,h)),lin=sub(Q(1n),mul(Q(k+7n),d));return {r,k,p,lo,lin,difference:sub(p,lo),verified:cmp(lo,lin)>=0&&cmp(sub(p,lo),Q(7n,k+1n))<=0&&cmp(lo,p)<=0}}

function geometry(b,M,T){if(!Number.isSafeInteger(b)||b<4||b%2||b>8||!Number.isSafeInteger(M)||M<2||M>3||!Number.isSafeInteger(T)||T<6||T%2||T>8)throw Error("small even geometry");const L=b*M,P=[L,L,L,T],V=L**3*T,coords=i=>[i%L,Math.floor(i/L)%L,Math.floor(i/L**2)%L,Math.floor(i/L**3)],ix=x=>(((((x[3]%T+T)%T)*L+(x[2]%L+L)%L)*L+(x[1]%L+L)%L)*L+(x[0]%L+L)%L),edge=(x,m)=>4*ix(x)+m,shift=(x,m)=>x.map((v,j)=>v+(m===j?1:0)),F=new Set();for(let i=0;i<V;i++){const [x,y,z,t]=coords(i);if(y%b>=2&&y%2===0&&z%2===0&&x%2===t%2)F.add(4*i)}let independent=true,local=true,reflection=true,shift2=true,central=0;for(let i=0;i<V;i++){const x=coords(i);for(let m=0;m<4;m++){const e=edge(x,m);if(F.has(e)!==F.has(edge([x[0],x[1],x[2],-x[3]],m)))reflection=false;if(F.has(e)!==F.has(edge([x[0],x[1],x[2],x[3]+2],m)))shift2=false}for(let m=0;m<4;m++)for(let n=m+1;n<4;n++){const es=[edge(x,m),edge(shift(x,m),n),edge(shift(x,n),m),edge(x,n)],hit=es.filter(e=>F.has(e));if(hit.length>1)independent=false;if(hit.some(e=>coords(e/4)[3]===0)){central++;for(const e of es)if(!hit.includes(e)){const t=coords(Math.floor(e/4))[3],mu=e%4;local&&=!F.has(e)&&(mu===3?(t===0||t===T-1):(t===0||t===1||t===T-1))}}}}return {b,M,T,selected:F.size,centralIncidentFaces:central,independent,local,reflection,shift2,verified:independent&&local&&reflection&&shift2&&central===6*F.size/T}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;for(const [b,M,t] of [[4,2,6],[6,2,6],[8,2,8],[4,3,6]])T("retained Markov blanket "+b+"/"+M,()=>geometry(b,M,t).verified);for(const k of [1n,2n,10n,100n,256n])T("all rational sample ratios "+k,()=>Array.from({length:101},(_,i)=>Q(BigInt(i),100n)).every(r=>eigenAudit(r,k).verified));const c=comparison(100n,Q(1n,2n),Q(1n,200n));T("physical time",()=>eq(c.tau,Q(1n)));T("error",()=>eq(c.correlationErrorUpper,Q(7n,101n)));T("conditional mass",()=>eq(c.conditionalPhysicalMassLower,Q(50n,107n)));T("trivial input",()=>!comparison(1n,Q(1n),Q(1n)).conditionalPhysicalMassLower[0]);T("scope flags",()=>!c.actualWindowCorrelationCertified&&!c.physicalGapCertified&&!c.continuumCertified);T("invalid",()=>[()=>comparison(0n,Q(0n),Q(1n)),()=>comparison(1n,Q(2n),Q(1n)),()=>comparison(1n,Q(0n),Q(0n)),()=>geometry(4,2,5)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualWindowCorrelationCertified:false}}

export {comparison,eigenAudit,geometry,audit};
