function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function ceil(x){return (x[0]+x[1]-1n)/x[1]}

function ceilLog2(n){if(typeof n!=="bigint"||n<1n)throw Error("positive integer");return n===1n?0n:BigInt((n-1n).toString(2).length)}

function budget(V,beta){if(typeof V!=="bigint"||V<1n||!Array.isArray(beta)||beta.length!==2||typeof beta[0]!=="bigint"||typeof beta[1]!=="bigint"||beta[0]<0n||beta[1]<=0n)throw Error("V positive, beta nonnegative rational");beta=Q(...beta);const g=ceil(mul(Q(12n*V),beta)),h=ceilLog2(ceil(mul(Q(48n*V),beta))>1n?ceil(mul(Q(48n*V),beta)):1n),logB=g+ceilLog2(h+2n),block=g<=4096n?1n+(h+1n)*2n**g:null,localCost=ceil(mul(Q(96n*V+48n),beta)),exponent=ceilLog2(80n*V)+logB+localCost;return {V,beta,minorizationDyadicExponent:g,logOddsInitialCeil:h,blockLength:block,blockLengthUpperDyadicExponent:logB,localComparisonDyadicExponent:localCost,retainedGapLowerDyadicExponent:exponent,retainedGapLower:exponent<=4096n?Q(1n,2n**exponent):null,validForTimeCircumferenceAtLeast:"3*blockLength (all sufficiently large multiples of four for Stage176)",actualFixedSpatialRetainedGapLowerCertified:true,volumeUniformGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function timeGeometry(N,B){if(!Number.isSafeInteger(N)||!Number.isSafeInteger(B)||B<1||N<3*B||N>100000)throw Error("small N>=3B");const k=Math.floor(N/B),anchors=Array.from({length:k},(_,i)=>i*B),bridges=Array(N).fill(0),stars=Array(N).fill(0);let longest=0;for(let i=0;i<k;i++){let left=anchors[i],right=i+1<k?anchors[i+1]:N;for(let t=left+1;t<right;t++)bridges[t]++;let p=anchors[(i+k-1)%k],q=anchors[(i+1)%k],len=(q-p+N)%N;longest=Math.max(longest,len-1);for(let l=1;l<len;l++)stars[(p+l)%N]++}return {N,B,k,anchors,longest,maxBridge:Math.max(...bridges),maxStar:Math.max(...stars),verified:longest<4*B&&bridges.every(x=>x<=1)&&stars.every(x=>x<=2)&&anchors.every(t=>bridges[t]===0&&stars[t]===1)}}

function hybridAudit(){// Binary cycle, onsite weights and nearest-neighbor bond factors, positive integers.
const n=4,bits=m=>Array.from({length:n},(_,i)=>(m>>i)&1),weights=x=>x.reduce((s,v,i)=>s*BigInt(1+v)*BigInt(1+v+x[(i+1)%n]),1n);let maxRatio=Q(1n),norm=0n;for(let u=0;u<16;u++)for(let v=0;v<16;v++)for(let cut=0;cut<=n;cut++){const x=bits(u),y=bits(v),a=x.map((z,i)=>i<cut?y[i]:z),b=y.map((z,i)=>i<cut?x[i]:z);const r=Q(weights(x)*weights(y),weights(a)*weights(b));if(cmp(r,maxRatio)>0)maxRatio=r;norm++;if(cmp(r,Q(81n))>0)throw Error("hybrid cross-weight comparison")}return {norm,maxRatio,verified:norm===1280n}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("hybrid comparison",()=>hybridAudit().verified);for(const [N,B] of [[3,1],[9,3],[13,3],[26,5],[64,11]])T("cycle cover "+N+"/"+B,()=>timeGeometry(N,B).verified);const z=budget(1n,Q(0n));T("beta zero",()=>z.minorizationDyadicExponent===0n&&z.blockLength===2n);const v=budget(8n,Q(1n,2n));T("outward block bound",()=>v.blockLength<=2n**v.blockLengthUpperDyadicExponent);T("monotone volume",()=>budget(16n,Q(1n,2n)).retainedGapLowerDyadicExponent>v.retainedGapLowerDyadicExponent);T("symbolic large budget",()=>budget(1000000000n,Q(100n)).retainedGapLower===null);T("scope flags",()=>v.actualFixedSpatialRetainedGapLowerCertified&&!v.volumeUniformGapCertified&&!v.physicalGapCertified&&!v.continuumCertified);T("invalid",()=>[()=>budget(0n,Q(1n)),()=>budget(1n,Q(-1n)),()=>timeGeometry(5,2)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualVolumeUniformWeakCouplingGapCertified:false}}

export {budget,timeGeometry,hybridAudit,audit};
