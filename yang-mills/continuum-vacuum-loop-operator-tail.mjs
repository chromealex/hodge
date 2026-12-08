function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function ceil(x){if(x[0]<0n)throw Error("nonnegative");return (x[0]+x[1]-1n)/x[1]}

function floor(x){return x[0]>=0n?x[0]/x[1]:(x[0]-x[1]+1n)/x[1]}

function dyadic(rate){const k=floor(rate),e=k>0n?k:0n,u=e>4096n?4096n:e;return {exponent:e,materializedExponent:u,upper:Q(1n,2n**u)}}

function budget(beta,m,N,r=Q(1n,2n),steps=1n){beta=nn(beta);r=nn(r);if(typeof m!=="bigint"||m<1n||typeof N!=="bigint"||N<0n||!r[0]||cmp(r,Q(1n))>0||typeof steps!=="bigint"||steps<1n)throw Error("m>=1,N>=0,0<r<=1,steps>=1");const rate=sub(Q(N+1n),mul(Q(2n*m),beta)),tail=dyadic(rate),p=beta[0]?tail.upper:Q(0n);return {beta,m,N,r,steps,exponentialRateLower:rate,tail,operatorTailUpper:p,bandOutsideLocalPolynomialSpaceUpper:min(Q(1n),div(p,r)),powerErrorUpper:min(Q(1n),mul(Q(steps),p)),vacuumCorrectedPowerErrorUpper:min(Q(1n),mul(Q(steps),p)),actualInteractingOperatorTruncationCertified:true,actualPhysicalGapCertified:false,continuumCertified:false}}

function recommended(beta,m,r=Q(1n,2n),steps=1n){beta=nn(beta);if(typeof m!=="bigint"||m<1n)throw Error("m>=1");return budget(beta,m,ceil(mul(Q(5n*m),beta)),r,steps)}

function polynomialBudget(m,N){if(typeof m!=="bigint"||m<1n||typeof N!=="bigint"||N<0n||N>10000n||m>10000n)throw Error("diagnostic m,N<=10000");let a=1n;for(let i=1n;i<=N;i++)a=a*(4n*m+i)/i;return {m,N,localMonomialCountUpper:a}}

function finiteGramAudit(){// Finite signed features, vacuum-relative positive Gram despite signed individual terms.
const v=[[2n,2n],[-1n,1n],[1n,-1n]],n=[0n,2n,3n],weights=[Q(1n,8n),Q(1n,16n),Q(1n,16n)];
const matrix=(keep)=>Array.from({length:2},(_,i)=>Array.from({length:2},(_,j)=>v.reduce((s,x,k)=>keep(k)?add(s,mul(weights[k],Q(x[i]*x[j]))):s,Q(0n))));
const P=matrix(()=>true),low=matrix(k=>n[k]<=2n),tail=matrix(k=>n[k]>2n);
const eigenTail=mul(Q(2n),tail[0][0]),vac=[add(P[0][0],P[0][1]),add(P[1][0],P[1][1])];
return {P,low,tail,eigenTail,verified:vac.every(x=>cmp(x,Q(1n))===0)&&P.every((row,i)=>row.every((x,j)=>cmp(x,add(low[i][j],tail[i][j]))===0))&&cmp(eigenTail,Q(1n,8n))===0};
}

function degreeAudit(){// A closed walk can traverse edges in either orientation; total polynomial degree equals strand usage.
const loops=[[[0,1],[1,-1],[2,1],[3,-1]],[[1,1],[1,-1]],[[4,1],[0,-1],[5,1]]],counts=Array(6).fill(0);for(const l of loops)for(const [e,s] of l){if(Math.abs(s)!==1)throw Error("orientation");counts[e]++}const F=[0,1,4],degree=F.reduce((s,e)=>s+counts[e],0);return {counts,degree,verified:degree===6&&counts.reduce((s,x)=>s+x,0)===9}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("signed Gram positive tail",()=>finiteGramAudit().verified);T("loop polynomial degree",()=>degreeAudit().verified);T("monomial dimensions",()=>polynomialBudget(1n,2n).localMonomialCountUpper===15n&&polynomialBudget(2n,3n).localMonomialCountUpper===165n);for(const b of [Q(0n),Q(1n,10n),Q(1n),Q(100n),Q(10000000n)])T("recommended exponent "+b[0]+"/"+b[1],()=>{const v=recommended(b,3n);return cmp(v.exponentialRateLower,mul(Q(9n),b))>=0&&cmp(v.operatorTailUpper,Q(1n))<=0});T("zero coupling exact",()=>budget(Q(0n),1n,0n).operatorTailUpper[0]===0n);T("low-band bound",()=>cmp(budget(Q(10n),1n,50n,Q(1n,2n)).bandOutsideLocalPolynomialSpaceUpper,Q(1n,2n**30n))===0);T("power error",()=>cmp(budget(Q(10n),1n,50n,Q(1n),8n).powerErrorUpper,Q(1n,2n**28n))===0);T("trivial cutoff",()=>cmp(budget(Q(10n),1n,0n).operatorTailUpper,Q(1n))===0);T("large exponent capped",()=>recommended(Q(100000n),4n).tail.materializedExponent===4096n);T("scope flags",()=>{const v=recommended(Q(100n),1n);return v.actualInteractingOperatorTruncationCertified&&!v.actualPhysicalGapCertified&&!v.continuumCertified});T("invalid",()=>[()=>budget(Q(-1n),1n,0n),()=>budget(Q(1n),0n,0n),()=>budget(Q(1n),1n,-1n),()=>budget(Q(1n),1n,0n,Q(0n)),()=>budget(Q(1n),1n,0n,Q(2n)),()=>budget(Q(1n),1n,0n,Q(1n),0n)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualPhysicalGapCertified:false}}

export {budget,recommended,polynomialBudget,finiteGramAudit,degreeAudit,audit};
