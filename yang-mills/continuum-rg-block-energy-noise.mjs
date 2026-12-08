function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||b===0n)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function root(n){if(typeof n!=="bigint"||n<0n)throw Error("nonnegative integer");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){const y=(x+n/x)/2n;if(y>=x)return x;x=y}}

function decay(x){let k=x[0]>0n?x[0]/x[1]:0n;const u=k>4096n?4096n:k;return {exponent:k,materializedExponent:u,upper:Q(1n,2n**u)}}

function budget(beta,b,aE,entropy,delta){beta=nn(beta);aE=nn(aE);entropy=nn(entropy);delta=nn(delta);if(cmp(beta,Q(8n))<0||typeof b!=="bigint"||b<4n||b%2n)throw Error("beta>=8, even b>=4");const m=(b/2n)*(b/2n-1n)**2n,n=3n*b**3n,c=add(mul(Q(12n),entropy),Q(1n)),alpha=mul(Q(7n,64n),beta),r=mul(Q(21000n),mul(add(Q(1n),mul(Q(6n),beta)),add(Q(1n),mul(Q(n),delta)))),good=min(Q(1n),div(r,Q(root(m)))),vacTail=decay(sub(div(alpha,Q(2n)),c)),bandTail=decay(sub(sub(div(alpha,Q(2n)),c),aE));return {beta,b,selectedLinks:m,faces:n,aE,entropy,delta,conditionalSmallBallUpper:good,vacuumSpatialTailUpper:vacTail.upper,bandSpatialTailUpper:bandTail.upper,vacuumSmallBallUpper:min(Q(1n),add(good,mul(Q(8n),vacTail.upper))),bandSmallBallUpper:min(Q(1n),add(add(mul(Q(2n),good),mul(Q(32n),bandTail.upper)),mul(Q(12n),min(Q(1n),aE)))),entropyUpperSuppliedNotVerified:true,scope:"stationary physical Wilson spatial block; periods divisible by four; inherited Stage61 tail",actualConditionalNoiseBoundDerived:true,physicalObservabilityCertified:false,physicalGapCertified:false,continuumCertified:false}}

function varianceAudit(){const r2=Q(1n,4n),r4=mul(r2,r2),E2=mul(Q(3n,5n),r2),E4=mul(Q(3n,7n),r4),vr=sub(E4,mul(E2,E2)),radial=mul(Q(1n,800n),vr);return {uniformBallRadiusSquared:r2,radialLower:radial,verified:cmp(vr,mul(Q(12n,175n),r4))===0&&cmp(radial,Q(1n,200000n))>=0}}

function geometry(b){if(!Number.isSafeInteger(b)||b<4||b>16||b%2)throw Error("even b=4..16");const key=(x,y,z,d)=>`${x},${y},${z},${d}`,chosen=new Set(),hits=new Map();for(let x=0;x<b;x+=2)for(let y=2;y<b;y+=2)for(let z=2;z<b;z+=2){const k=key(x,y,z,0);chosen.add(k);hits.set(k,0)}let faces=0;for(let x=0;x<b;x++)for(let y=0;y<b;y++)for(let z=0;z<b;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){const v=[x,y,z],a=v.map((t,d)=>t+(d===i?1:0)),c=v.map((t,d)=>t+(d===j?1:0)),edges=[key(...v,i),key(...a,j),key(...c,i),key(...v,j)],s=edges.filter(k=>chosen.has(k));if(s.length>1)throw Error("selected edges conflict");if(s.length)hits.set(s[0],hits.get(s[0])+1);faces++}const m=b/2*(b/2-1)**2;return {b,m,faces,verified:chosen.size===m&&faces===3*b**3&&[...hits.values()].every(n=>n===4)&&32*m>=b**3}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("uniform ball exact moments and variance constant",()=>varianceAudit().verified);for(const b of [4,6,8,12,16])T("full block private link geometry "+b,()=>geometry(b).verified);T("integer square root",()=>[0n,1n,2n,3n,4n,100n,10n**70n-1n].every(x=>{const r=root(x);return r*r<=x&&(r+1n)**2n>x}));T("finite weak beta honest cap",()=>cmp(budget(Q(8n),4n,Q(0n),Q(6n),Q(0n)).vacuumSmallBallUpper,Q(1n))===0);T("physical scale small interval",()=>{const b=10n**18n,v=budget(Q(1000000n),b,Q(1n,10n**18n),Q(10n),Q(1n,b**4n));return cmp(v.bandSmallBallUpper,Q(1n,1000n))<0&&cmp(v.vacuumSmallBallUpper,v.bandSmallBallUpper)<=0});T("large interval trivial",()=>cmp(budget(Q(1000000n),10n**18n,Q(0n),Q(10n),Q(1n)).bandSmallBallUpper,Q(1n))===0);T("unproved flags",()=>{const v=budget(Q(100n),100n,Q(0n),Q(6n),Q(0n));return v.actualConditionalNoiseBoundDerived&&!v.physicalObservabilityCertified&&!v.physicalGapCertified&&!v.continuumCertified&&v.entropyUpperSuppliedNotVerified});T("invalid",()=>[()=>budget(Q(7n),4n,Q(0n),Q(1n),Q(0n)),()=>budget(Q(8n),5n,Q(0n),Q(1n),Q(0n)),()=>budget(Q(8n),4n,Q(0n),Q(-1n),Q(0n)),()=>root(-1n)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualWeakCouplingGapCertified:false,independentReviewCompleted:false}}

export {budget,geometry,varianceAudit,audit};
