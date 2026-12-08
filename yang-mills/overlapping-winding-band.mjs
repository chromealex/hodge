function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nonneg(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function budget(L,t,kappa=Q(1n)){if(typeof L!=="bigint"||L<5n)throw Error("L>=5");t=nonneg(t);kappa=nonneg(kappa);if(!kappa[0]||cmp(t,Q(1n,10000n))>0)throw Error("kappa>0 and t<=1/10000");const C=2000000000n,t2=mul(t,t),t3=mul(t2,t),correction=mul(Q(L,21n),t2),err=mul(Q(C*L),t3),upper=add(sub(Q(3n*L),correction),err),per=div(upper,Q(L));return {L,t,kappa,faces:4n*L,remainderConstant:C,dimensionlessTrialQuadraticCoefficient:Q(-L,21n),dimensionlessTrialRemainderUpper:err,dimensionlessSectorEnergyUpper:upper,dimensionlessSectorEnergyPerLinkUpper:per,physicalSectorEnergyPerLinkUpper:div(per,mul(Q(2n),kappa)),certifiedImprovementBelowFree:cmp(per,Q(3n))<0,strictImprovementSufficientT:Q(1n,21n*C),fullBandLinearIndependenceMargin:sub(Q(1n),mul(Q(2n,21n),t)),uniformWholeBandRayleighBound:false,fullAnalyticRadiusEstablished:false,weakCouplingMassGapEstablished:false}}

function localAlgebra(){const z=Q(0n),p0=Q(1n,16n),p2=Q(3n,16n),d0=Q(-1n),d2=Q(1n,3n),g0=Q(1n,6n),g2=Q(-1n,42n),cancel0=add(d0,mul(Q(6n),g0)),cancel2=add(d2,mul(Q(14n),g2)),dressed=add(mul(mul(Q(-3n),g0),p0),mul(mul(Q(-13n,3n),g2),p2));return {cancel0,cancel2,dressed,perLink:mul(Q(4n),dressed),sumYBound:Q(2n,7n),sumDerivativeBound:Q(8n,21n),verified:cmp(cancel0,z)===0&&cmp(cancel2,z)===0&&cmp(dressed,Q(-1n,84n))===0}}

function geometry(shape,i){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>!Number.isSafeInteger(x)||x<5)||shape.reduce((x,y)=>x*y,1)>4096||![0,1,2].includes(i))throw Error("small geometry extents>=5");const V=shape.reduce((x,y)=>x*y,1),str=[1,shape[0],shape[0]*shape[1]],co=(x,a)=>Math.floor(x/str[a])%shape[a],step=(x,a,s=1)=>x+(((co(x,a)+s+shape[a])%shape[a])-co(x,a))*str[a],edge=(x,a)=>3*x+a,L=shape[i],faces=[],at=Array.from({length:3*V},()=>[]);for(let x=0;x<V;x++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){const f=[edge(x,a),edge(step(x,a),b),edge(step(x,b),a),edge(x,b)];faces.push(f);for(const e of f)at[e].push(faces.length-1)}
const root=[],blocks=[],selected=new Set();for(let x=0,n=0;n<L;n++,x=step(x,i)){const e=edge(x,i);root.push(e);for(const f of at[e]){if(selected.has(f))throw Error("face repeated");selected.add(f)}blocks.push(new Set(at[e].flatMap(f=>faces[f])))}
const incidence=Array(3*V).fill(0);for(const B of blocks)for(const e of B)incidence[e]++;const shared=incidence.filter(x=>x===2).length,maxIncidence=Math.max(...incidence),rootPrivate=root.every((e,k)=>incidence[e]===1&&blocks[k].has(e)),sizes=blocks.every(B=>B.size===13),overlaps=[];for(let l=0;l<L;l++)for(let m=l+1;m<L;m++)if([...blocks[l]].some(e=>blocks[m].has(e)))overlaps.push([l,m]);const reserveOK=blocks.every((B,l)=>root.filter(e=>!B.has(e)).length===L-1)&&overlaps.every(([l,m])=>root.some(e=>!blocks[l].has(e)&&!blocks[m].has(e)));
return {shape,i,L,V,faceCount:selected.size,sharedLinks:shared,maxIncidence,rootPrivate,sizes,overlapPairs:overlaps.length,reserveOK,verified:selected.size===4*L&&shared===4*L&&maxIncidence===2&&rootPrivate&&sizes&&overlaps.length===L&&reserveOK}}

function independenceAudit(a,b,t){if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||a<5||b<5||a*b>4096)throw Error("small transverse shape");t=nonneg(t);const V=a*b,alpha=div(t,Q(42n)),o=Q(1n),z=Q(0n),neighbor=(x,y)=>[(x+1)%a+a*y,(x+a-1)%a+a*y,x+a*((y+1)%b),x+a*((y+b-1)%b)],u=Array.from({length:V},(_,i)=>i%3===0?Q(-1n):o),obs=u.map((s,i)=>add(s,neighbor(i%a,Math.floor(i/a)).reduce((acc,j)=>add(acc,mul(alpha,u[j])),z)));const margin=sub(o,mul(Q(4n),alpha));return {a,b,t,margin,outputSample:obs.slice(0,5),strictlyDiagonallyDominant:cmp(margin,z)>0}}

function remainderAudit(){const local=mul(Q(7000000n),Q(18n+114n+24n)),absolute=mul(Q(32n),Q(1482n+1040000n)),total=add(local,absolute);return {local,absolute,total,certified:cmp(total,Q(2000000000n))<=0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,z=Q(0n),o=Q(1n),a=localAlgebra(),b=budget(64n,Q(1n,10n**15n));T("local algebra",()=>a.verified);T("all faces coefficient",()=>eq(a.perLink,Q(-1n,21n)));T("derivative bound",()=>cmp(a.sumDerivativeBound,o)<0);T("free",()=>eq(budget(64n,z).dimensionlessSectorEnergyUpper,Q(192n)));T("full coefficient",()=>eq(b.dimensionlessTrialQuadraticCoefficient,Q(-64n,21n)));T("length independence",()=>eq(b.dimensionlessSectorEnergyPerLinkUpper,budget(100000n,b.t).dimensionlessSectorEnergyPerLinkUpper));T("improvement",()=>b.certifiedImprovementBelowFree);T("sufficient interval",()=>eq(b.strictImprovementSufficientT,Q(1n,42000000000n)));T("physical units",()=>eq(budget(64n,z,Q(2n)).physicalSectorEnergyPerLinkUpper,Q(3n,4n)));T("remainder",()=>remainderAudit().certified);T("independence",()=>independenceAudit(5,6,Q(1n,10000n)).strictlyDiagonallyDominant);T("margin",()=>eq(independenceAudit(5,6,Q(1n,10000n)).margin,budget(64n,Q(1n,10000n)).fullBandLinearIndependenceMargin));for(const sh of [[5,5,5],[5,6,7],[7,5,6]])for(const i of [0,1,2])T("geometry "+sh+" "+i,()=>geometry(sh,i).verified);T("scope flags",()=>!b.uniformWholeBandRayleighBound&&!b.fullAnalyticRadiusEstablished&&!b.weakCouplingMassGapEstablished);T("invalid",()=>[()=>budget(4n,z),()=>budget(5n,Q(1n,1000n)),()=>budget(5n,z,z),()=>geometry([4,5,5],0),()=>independenceAudit(4,5,z)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,localAlgebra,geometry,independenceAudit,remainderAudit,audit};
