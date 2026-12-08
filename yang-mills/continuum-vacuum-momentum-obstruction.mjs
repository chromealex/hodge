function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function max(x,y){return cmp(x,y)>=0?x:y}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function isqrt(n){if(n<0n)throw Error("nonnegative");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){const y=(x+n/x)/2n;if(y>=x)return x;x=y}}

function dimension(K){if(typeof K!=="bigint"||K<0n)throw Error("K>=0");return (K+1n)*(K+2n)*(2n*K+3n)/6n}

function budget(N,beta,K,defect,epsilon=Q(1n,2n)){if(typeof N!=="bigint"||N<1n)throw Error("N>=1");beta=nn(beta);defect=nn(defect);epsilon=nn(epsilon);if(cmp(beta,Q(1n))<0||cmp(defect,Q(2n))>0||!epsilon[0]||cmp(epsilon,Q(1n))>0)throw Error("beta>=1, defect<=2, epsilon in (0,1]");const h=mul(Q(3n),beta),root=isqrt(h[0]/h[1]),D=dimension(K),low=min(Q(1n),div(Q(256n*D),mul(h,Q(root)))),fraction=min(Q(1n),add(mul(Q(2n),defect),low));return {N,beta,K,defect,epsilon,lowLabelDimension:D,strongFieldThreshold:h,lowLabelUpperOnStrongField:low,vacuumExpectedLowLabelFractionUpper:fraction,vacuumLargeLowFractionProbabilityUpper:min(Q(1n),div(fraction,epsilon)),vacuumCasimirExpectationLower:max(Q(0n),mul(mul(Q(9n*N,2n),beta),sub(Q(1n),defect))),vacuumCasimirExpectationUpper:mul(Q(9n*N,2n),beta),scope:"actual stationary vacuum in density-compensated conditional Haar representation; no claim about physical energy of auxiliary modes",actualDefectInputVerified:false,physicalGapCertified:false,continuumCertified:false}}

function finiteAudit(){// Product of two normalized vectors with rational components 3/5,4/5.
const a=[Q(3n,5n),Q(4n,5n)],p=a.map(x=>mul(x,x));let total=Q(0n),expected=Q(0n);for(let i=0;i<2;i++)for(let j=0;j<2;j++){const w=mul(p[i],p[j]);total=add(total,w);expected=add(expected,mul(Q(BigInt((i===0?1:0)+(j===0?1:0)),2n),w))}return {total,expected,verified:cmp(total,Q(1n))===0&&cmp(expected,p[0])===0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;T("dimension",()=>[0n,1n,2n,10n].every(K=>dimension(K)===Array.from({length:Number(K+1n)},(_,i)=>BigInt(i+1)**2n).reduce((a,b)=>a+b,0n)));T("integer square root",()=>Array.from({length:1000},(_,i)=>BigInt(i)).every(x=>isqrt(x)**2n<=x&&(isqrt(x)+1n)**2n>x));T("conditional product",()=>finiteAudit().verified);const v=budget(100n,Q(1000000n),0n,Q(1n,1000000n));T("vacuum Casimir",()=>eq(v.vacuumCasimirExpectationLower,Q(450n*999999n)));T("upper",()=>eq(v.vacuumCasimirExpectationUpper,Q(450000000n)));T("low label suppression",()=>cmp(v.vacuumLargeLowFractionProbabilityUpper,Q(1n,10000n))<0);T("increasing threshold",()=>cmp(budget(100n,Q(1000000n),20n,Q(1n,1000000n)).vacuumExpectedLowLabelFractionUpper,v.vacuumExpectedLowLabelFractionUpper)>0);T("cap",()=>eq(budget(1n,Q(1n),0n,Q(2n)).vacuumLargeLowFractionProbabilityUpper,Q(1n)));T("scope flags",()=>!v.actualDefectInputVerified&&!v.physicalGapCertified&&!v.continuumCertified);T("invalid",()=>[()=>budget(0n,Q(1n),0n,Q(0n)),()=>budget(1n,Q(0n),0n,Q(0n)),()=>dimension(-1n),()=>budget(1n,Q(1n),0n,Q(0n),Q(0n))].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualCollectiveGapCertified:false}}

export {dimension,budget,finiteAudit,audit};
