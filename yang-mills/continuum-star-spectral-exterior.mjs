function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function max(x,y){return cmp(x,y)>=0?x:y}

function floor(x){if(x[0]>=0n)return x[0]/x[1];return -((-x[0]+x[1]-1n)/x[1])}

function dyadic(rate){const n=floor(max(Q(0n),rate)),used=n>4096n?4096n:n;return {exponent:n,materializedExponent:used,upper:Q(1n,2n**used)}}

function budget(beta,entropy,b0,m=1n,h=1n,aE=Q(0n)){beta=nn(beta);entropy=nn(entropy);b0=nn(b0);aE=nn(aE);if(cmp(beta,Q(8n))<0||cmp(b0,Q(3n))>=0||typeof m!=="bigint"||m<1n||typeof h!=="bigint"||h<1n||h>4n||h>m)throw Error("beta>=8, b0<3, 1<=h<=min(m,4)");const alpha=mul(Q(7n,64n),beta),C=add(mul(Q(12n),entropy),Q(1n)),defect=sub(Q(3n),b0),rate=mul(Q(m,h),sub(mul(alpha,defect),mul(Q(4n),C))),bandRate=sub(rate,aE);return {beta,entropy,b0,m,h,aE,alpha,C,defect,weightSum:Q(4n*m,h),weightedThreshold:mul(Q(m,h),defect),rawRate:rate,repeatedEventRate:max(Q(0n),rate),vacuumCompressionUpper:dyadic(rate),physicalBandProbabilityUpper:dyadic(bandRate),scope:"actual small temporal-leaf staple event, inherited Stage53/61 bound with supplied entropy upper; not full heatbath energy relative",entropyInputVerified:false,actualCollectiveGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function incidence(L,leaves){if(!Number.isSafeInteger(L)||L<4||L>20||!Array.isArray(leaves)||!leaves.length)throw Error("small spatial geometry");const mod=x=>(x+L)%L,key=(x,mu,nu)=>`${x.map(mod).join(",")}:${Math.min(mu,nu)}:${Math.max(mu,nu)}`,seen=new Set(),counts=new Map();for(const e of leaves){if(!Array.isArray(e)||e.length!==4||e.some((v,i)=>!Number.isSafeInteger(v)||v<0||v>=(i===3?3:L)))throw Error("leaf coordinate");const s=e.join(",");if(seen.has(s))throw Error("duplicate leaf");seen.add(s);const x=e.slice(0,3),mu=e[3];for(let nu=0;nu<3;nu++)if(nu!==mu){for(const base of [x,x.map((v,j)=>v-(j===nu?1:0))]){const k=key(base,mu,nu);counts.set(k,(counts.get(k)||0)+1)}}}const multiplicities=[...counts.values()],h=Math.max(...multiplicities);return {m:leaves.length,faces:counts.size,h,total:multiplicities.reduce((a,b)=>a+b,0),verified:h<=4&&multiplicities.reduce((a,b)=>a+b,0)===4*leaves.length}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;const v=budget(Q(10000n),Q(6n),Q(1n));T("threshold",()=>eq(v.defect,Q(2n))&&eq(v.weightedThreshold,Q(2n)));T("rate",()=>eq(v.rawRate,sub(Q(4375n,2n),Q(292n))));T("band energy loss",()=>eq(budget(Q(10000n),Q(6n),Q(1n),1n,1n,Q(1n,2n)).rawRate,v.rawRate));T("actual witness radius",()=>eq(budget(Q(10000n),Q(6n),Q(3n,4n)).defect,Q(9n,4n)));T("shared face geometry",()=>{const r=incidence(4,[[0,0,0,0],[0,1,0,0],[0,0,0,1],[1,0,0,1]]);return r.verified&&r.h===4});T("disjoint faces",()=>incidence(8,[[0,0,0,0],[4,4,4,0]]).h===1);T("fractional incidence",()=>eq(budget(Q(10000n),Q(6n),Q(1n),4n,4n).rawRate,v.rawRate));T("trivial at low beta",()=>eq(budget(Q(8n),Q(6n),Q(1n)).physicalBandProbabilityUpper.upper,Q(1n)));T("positive exponent",()=>v.vacuumCompressionUpper.exponent>1800n);T("scope flags",()=>!v.entropyInputVerified&&!v.actualCollectiveGapCertified&&!v.physicalGapCertified&&!v.continuumCertified);T("invalid",()=>[()=>budget(Q(7n),Q(6n),Q(1n)),()=>budget(Q(8n),Q(6n),Q(3n)),()=>budget(Q(8n),Q(6n),Q(1n),1n,2n),()=>incidence(4,[[0,0,0,0],[0,0,0,0]])].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualCollectiveGapCertified:false}}

export {budget,incidence,audit};
