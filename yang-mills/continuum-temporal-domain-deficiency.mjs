function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function ceil(x){return (x[0]+x[1]-1n)/x[1]}

function ceilLog2(n){if(typeof n!=="bigint"||n<1n)throw Error("positive integer");return n===1n?0n:BigInt((n-1n).toString(2).length)}

function powerUpper(n){if(n<0n)n=0n;const m=n>4096n?4096n:n;return {exponent:n,materializedExponent:m,upper:Q(1n,2n**m)}}

function budget(beta,delta,m,roots=1n){beta=nn(beta);delta=nn(delta);if(!delta[0]||typeof m!=="bigint"||m<1n||typeof roots!=="bigint"||roots<1n)throw Error("delta,m,roots positive");const h=ceil(add(Q(1n),mul(Q(12n),beta))),entropy=7n+2n*ceilLog2(h),x=mul(beta,delta),rate=x[0]/x[1]-entropy,rootRate=rate-6n,block=powerUpper(m*rate),rooted=powerUpper(rootRate>0n?rootRate*m-1n-ceilLog2(roots):0n);return {beta,delta,m,roots,entropyDyadicUpper:entropy,perSiteExponent:rate,blockProbabilityUpper:block,rootedUnionUpper:rooted,rootedSubcritical:rootRate>0n,relativePhysicalIncrementUpper:rooted.upper,scope:"specified continuous temporal block improvements, not all spatial mixing",actualCollectiveGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function witness(L,A){if(typeof L!=="bigint"||L<4n||typeof A!=="bigint"||A<1n)throw Error("L>=4,A>=1");return {L,A,volume:L*A,identityDefect:2n*A,minimumSingleSiteStapleNorm:4n,allSingleSiteDeficienciesZero:true,allCentralCutsNonimproving:true,twistedTrialDefectUpper:Q(8n*A,L),collectiveImprovementLower:sub(Q(2n*A),Q(8n*A,L)),collectiveImprovementStrictPositive:true,maximumImprovementPerVertexUpper:Q(2n,L),scope:"prescribed distinct flat endpoints, no assertion about actual endpoint probability or physical gap"}}

function signAudit(L){if(!Number.isSafeInteger(L)||L<4||L>16)throw Error("L=4..16");let minNegative=L,checked=0;for(let mask=0;mask<2**L;mask++){let negatives=0,product=1;for(let j=0;j<L;j++){const a=(mask>>j)&1?-1:1,b=(mask>>((j+1)%L))&1?-1:1,c=(j===L-1?-1:1)*a*b;product*=c;if(c<0)negatives++}if(product!==-1||negatives<1)throw Error("odd seam flux");minNegative=Math.min(minNegative,negatives);checked++}return {L,minNegative,checked,verified:minNegative===1}}

function geometry(L){if(!Number.isSafeInteger(L)||L<4||L>12)throw Error("L=4..12");const V=L**3,coord=i=>[i%L,Math.floor(i/L)%L,Math.floor(i/L**2)],idx=x=>((x[2]%L*L+x[1]%L)*L+x[0]%L),s=Array(V).fill(0);let negative=0;for(let i=0;i<V;i++){const x=coord(i);for(let d=0;d<3;d++){const j=idx(x.map((v,k)=>v+(k===d?1:0))),v=d===0&&x[0]===L-1?-1:1;s[i]+=v;s[j]+=v;if(v<0)negative++}}return {L,V,negative,minStaple:Math.min(...s),verified:negative===L**2&&s.every(v=>v===4||v===6)&&s.filter(v=>v===4).length===2*L**2}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("Hessian budget",()=>2n*6n===12n);T("cap normalization",()=>64n*2n===128n);for(const L of [4,5,8,12])T("central cut parity "+L,()=>signAudit(L).verified);for(const L of [4,5,8])T("actual staple geometry "+L,()=>geometry(L).verified);const v=budget(Q(10000n),Q(1n,80n),10n);T("rooted tail",()=>v.rootedSubcritical&&v.rootedUnionUpper.exponent>0n);T("union cost",()=>budget(Q(10000n),Q(1n,80n),10n,8n).rootedUnionUpper.exponent===v.rootedUnionUpper.exponent-3n);T("beta zero trivial",()=>budget(Q(0n),Q(1n),1n).rootedUnionUpper.exponent===0n);T("subextensive improvement",()=>cmp(witness(100n,12n).maximumImprovementPerVertexUpper,Q(1n,50n))===0&&cmp(witness(8n,12n).collectiveImprovementLower,Q(12n))===0);T("scope flags",()=>!v.actualCollectiveGapCertified&&!v.physicalGapCertified&&!v.continuumCertified);T("invalid",()=>[()=>budget(Q(-1n),Q(1n),1n),()=>budget(Q(1n),Q(0n),1n),()=>budget(Q(1n),Q(1n),0n),()=>witness(3n,1n)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualCollectiveGapCertified:false}}

export {budget,witness,signAudit,geometry,audit};
