function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function abs(x){return Q(x[0]<0n?-x[0]:x[0],x[1])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function power(x,n){return Q(x[0]**n,x[1]**n)}

function prod(xs){return xs.reduce(mul,Q(1n))}

function valid(t){if(!Array.isArray(t)||t.length!==2||typeof t[0]!=="bigint"||typeof t[1]!=="bigint"||t[1]<=0n||abs(t)[0]>=abs(t)[1])throw Error("|t|<1");return Q(...t)}

function cyclicFactor(ts){if(!Array.isArray(ts)||ts.length<3)throw Error("cycle length>=3");return add(Q(1n),prod(ts.map(valid)))}

function intervalProbability(ts,signs){if(!Array.isArray(ts)||ts.length<3||signs.length<1||signs.length>=ts.length||signs.some(s=>s!==1n&&s!==-1n))throw Error("proper interval signs");ts=ts.map(valid);const n=signs.length-1,open=mul(Q(1n,2n**BigInt(signs.length)),prod(ts.slice(0,n).map((t,i)=>add(Q(1n),mul(t,Q(signs[i]*signs[i+1]))))));const closure=add(Q(1n),mul(Q(signs[0]*signs[n]),prod(ts.slice(n))));return {open,cyclic:div(mul(open,closure),cyclicFactor(ts)),closure}}

function enumeration(ts,signs){const N=ts.length;if(N>12)throw Error("small diagnostic");let sum=Q(0n),target=Q(0n),corr=Q(0n);for(let m=0;m<2**N;m++){const s=Array.from({length:N},(_,i)=>(m>>i)&1?-1n:1n),w=mul(Q(1n,2n**BigInt(N)),prod(ts.map((t,i)=>add(Q(1n),mul(t,Q(s[i]*s[(i+1)%N]))))));sum=add(sum,w);if(signs.every((v,i)=>s[i]===v))target=add(target,w);corr=add(corr,mul(w,Q(s[0]*s[signs.length-1])))}return {partition:sum,probability:div(target,sum),correlation:div(corr,sum)}}

function finiteBudget(N,r,theta){if(typeof N!=="bigint"||typeof r!=="bigint"||N<3n||r<0n||r>=N-1n||N>4096n)throw Error("diagnostic 0<=r<N-1, N<=4096");theta=valid(theta);if(theta[0]<0n)throw Error("theta>=0");const e=power(theta,N),c=power(theta,N-r),lo=power(sub(Q(1n),e),3n),hi=power(add(Q(1n),e),3n);return {N,r,theta,cyclicDensityRatioLower:div(lo,hi),cyclicDensityRatioUpper:div(hi,lo),singleDirectionIntervalRelativeError:div(add(c,e),sub(Q(1n),e)),scope:"fixed spatial volume and beta; supplied upper on |tanh J|",actualWeakCouplingGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function flatWitness(A,betaNum,betaDen){if(typeof A!=="bigint"||A<1n||typeof betaNum!=="bigint"||betaNum<0n||typeof betaDen!=="bigint"||betaDen<=0n)throw Error("A>=1,beta>=0");const h=Q(A*betaNum,betaDen);return {A,h,sameTrace:1,mixedTrace:0,activationFormula:"1-sech(h)^2",conditionalPathFailureUpper:"4*n*exp(-2*h)",scope:"prescribed flat neutral-distinct replica pair, not actual averaged probability",physicalGapCertified:false}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;for(const ts of [[Q(0n),Q(1n,2n),Q(-1n,3n)],[Q(1n,2n),Q(-2n,3n),Q(1n,4n),Q(3n,4n)],[Q(1n,5n),Q(2n,5n),Q(-3n,5n),Q(4n,5n),Q(-1n,2n)]]){T("exact cyclic normalization "+ts.length,()=>eq(enumeration(ts,[1n]).partition,cyclicFactor(ts)));T("all interval marginals "+ts.length,()=>{for(let len=1;len<ts.length;len++)for(let m=0;m<2**len;m++){const s=Array.from({length:len},(_,i)=>(m>>i)&1?-1n:1n);if(!eq(enumeration(ts,s).probability,intervalProbability(ts,s).cyclic))return false}return true});T("exact two-point correlation "+ts.length,()=>{const r=ts.length-2;return eq(enumeration(ts,Array(r+1).fill(1n)).correlation,div(add(prod(ts.slice(0,r)),prod(ts.slice(r))),cyclicFactor(ts)))})}T("vanishing correction",()=>cmp(finiteBudget(100n,4n,Q(1n,2n)).singleDirectionIntervalRelativeError,Q(1n,1000000000n))<0);T("zero coupling",()=>eq(finiteBudget(10n,2n,Q(0n)).cyclicDensityRatioUpper,Q(1n)));T("neutral-distinct witness",()=>{const v=flatWitness(25n,2n,1n);return eq(v.h,Q(50n))&&v.mixedTrace===0&&!v.physicalGapCertified});T("scope flags",()=>!finiteBudget(8n,2n,Q(1n,2n)).actualWeakCouplingGapCertified);T("invalid",()=>[()=>cyclicFactor([Q(1n),Q(0n),Q(0n)]),()=>finiteBudget(3n,2n,Q(1n,2n)),()=>flatWitness(0n,1n,1n)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualWeakCouplingGapCertified:false}}

export {cyclicFactor,intervalProbability,enumeration,finiteBudget,flatWitness,audit};
