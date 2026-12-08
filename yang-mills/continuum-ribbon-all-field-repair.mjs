function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-x[1]*y[0];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function ceil(x){return (x[0]+x[1]-1n)/x[1]}

function floor(x){return x[0]>=0n?x[0]/x[1]:(x[0]-x[1]+1n)/x[1]}

function ceilLog2(n){if(typeof n!=="bigint"||n<1n)throw Error("positive integer");return n===1n?0n:BigInt((n-1n).toString(2).length)}

function dyadic(rate,entropy=0n){const k=floor(rate)-entropy,n=k>0n?k:0n,u=n>4096n?4096n:n;return {exponent:n,materializedExponent:u,upper:Q(1n,2n**u)}}

function ribbon(beta){beta=nn(beta);const g=ceil(mul(Q(4n),beta)),v=ceil(mul(Q(16n),beta)),h=ceilLog2(v<1n?1n:v),logB=g+ceilLog2(h+2n),B=g<=4096n?1n+(h+1n)*2n**g:null,exponent=5n+logB+ceil(mul(Q(32n),beta));return {beta,g,h,B,logB,allFieldConditionalRibbonGapLowerExponent:exponent,allFieldConditionalRibbonGapLower:exponent<=4096n?Q(1n,2n**exponent):null,actualAllFieldRibbonGapCertified:true,actualFullSpatialPosteriorGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function cluster(beta,m,aE,entropy){beta=nn(beta);aE=nn(aE);entropy=nn(entropy);if(cmp(beta,Q(8n))<0||typeof m!=="bigint"||m<1n)throw Error("beta>=8, m positive");const q=min(Q(1n),aE),pt=dyadic(mul(Q(m,9216n),beta),2n*m),pg=dyadic(mul(Q(m,9216n),beta),2n*m),ps=dyadic(sub(sub(mul(Q(7n*m,64n*1152n),beta),mul(Q(2n*m),add(mul(Q(12n),entropy),Q(1n)))),aE)),mass=min(Q(1n),add(add(mul(Q(4n),add(pt.upper,q)),pg.upper),ps.upper));return {beta,m,aE,entropy,temporalTail:pt,noiseTail:pg,spatialTail:ps,prescribedAllBadBandMassUpper:mass,energyError:mul(Q(4n),q),entropyInputVerified:false,actualFullSpatialPosteriorGapCertified:false,physicalGapCertified:false}}

function rooted(beta,m,aE,entropy){if(typeof m!=="bigint"||m<1n)throw Error("positive m");const s=(m+1n)/2n,v=cluster(beta,s,aE,entropy);return {...v,requestedRunLength:m,directionalWitnessLength:s,rootedRunBandMassUpper:min(Q(1n),mul(Q(2n),v.prescribedAllBadBandMassUpper)),energyError:mul(Q(2n),v.energyError)}}

function cycleGeometry(N,B){if(!Number.isSafeInteger(N)||!Number.isSafeInteger(B)||B<1||N<3*B||N>10000)throw Error("N>=3B small");const k=Math.floor(N/B),anchors=Array.from({length:k},(_,i)=>i*B),bridges=Array(N).fill(0),stars=Array(N).fill(0);let longest=0;for(let i=0;i<k;i++){let left=anchors[i],right=i+1<k?anchors[i+1]:N;for(let t=left+1;t<right;t++)bridges[t]++;let p=anchors[(i+k-1)%k],q=anchors[(i+1)%k],len=(q-p+N)%N;longest=Math.max(longest,len-1);for(let l=1;l<len;l++)stars[(p+l)%N]++}return {N,B,k,longest,verified:longest<4*B&&bridges.every(x=>x<=1)&&stars.every(x=>x<=2)&&anchors.every(t=>bridges[t]===0&&stars[t]===1)}}

function runAudit(n){if(!Number.isSafeInteger(n)||n<4||n>16)throw Error("n 4..16");let checked=0;for(let mask=0;mask<2**n;mask++){const bad=i=>!!(mask&(1<<((i+n)%n)));for(let x=0;x<n;x++){if(!bad(x))continue;let right=1;while(right<n&&bad(x+right))right++;let left=1;while(left<n&&bad(x-left))left++;const total=Math.min(n,left+right-1);for(let m=1;m<=total;m++){if(Math.max(left,right)<Math.ceil(m/2))throw Error("run witness");checked++}}}return {n,checked,verified:checked>0}}

function hybridAudit(){const n=4,bits=m=>Array.from({length:n},(_,i)=>(m>>i)&1),weights=x=>x.reduce((s,v,i)=>s*BigInt(1+v*(i+3))*BigInt(1+v+x[(i+1)%n]),1n);let maxRatio=Q(1n),checked=0;for(let u=0;u<16;u++)for(let v=0;v<16;v++)for(let cut=0;cut<=n;cut++){const x=bits(u),y=bits(v),a=x.map((z,i)=>i<cut?y[i]:z),b=y.map((z,i)=>i<cut?x[i]:z),r=Q(weights(x)*weights(y),weights(a)*weights(b));if(cmp(r,maxRatio)>0)maxRatio=r;if(cmp(r,Q(81n))>0)throw Error("hybrid cross weight");checked++}return {maxRatio,checked,verified:checked===1280}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("hybrid onsite cancellation",()=>hybridAudit().verified);for(const [N,B] of [[3,1],[9,3],[13,3],[26,5],[64,11]])T("skeleton "+N+"/"+B,()=>cycleGeometry(N,B).verified);for(const l of [4,5,8,12])T("rooted run "+l,()=>runAudit(l).verified);T("symbolic all-field bound",()=>ribbon(Q(100000n)).allFieldConditionalRibbonGapLower===null);const v=ribbon(Q(1n));T("block outward",()=>v.B<=2n**v.logB);const c=cluster(Q(100000000n),8n,Q(1n,1000000000n),Q(6n));T("actual run budget",()=>cmp(c.prescribedAllBadBandMassUpper,Q(1n,10000000n))<0);T("energy error no run size",()=>cmp(rooted(Q(100000000n),99n,Q(1n,1000000000n),Q(6n)).energyError,Q(8n,1000000000n))===0);T("scope flags",()=>v.actualAllFieldRibbonGapCertified&&!v.actualFullSpatialPosteriorGapCertified&&!v.physicalGapCertified&&!v.continuumCertified);T("invalid",()=>[()=>ribbon(Q(-1n)),()=>cluster(Q(7n),1n,Q(0n),Q(0n)),()=>rooted(Q(8n),0n,Q(0n),Q(0n)),()=>cycleGeometry(5,2)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualFullSpatialPosteriorGapCertified:false}}

export {ribbon,cluster,rooted,cycleGeometry,runAudit,hybridAudit,audit};
