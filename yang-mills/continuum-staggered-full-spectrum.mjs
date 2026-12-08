function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function max(x,y){return cmp(x,y)>=0?x:y}

function nonnegative(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function prob(x){x=nonnegative(x);if(cmp(x,Q(1n))>0)throw Error("probability");return x}

function spectralBudget(k,a,E){if(typeof k!=="bigint"||k<1n)throw Error("k>=1");a=nonnegative(a);E=nonnegative(E);if(!a[0])throw Error("positive spacing");const tau=mul(Q(2n*k),a),loss=mul(Q(12n),mul(a,E)),relative=min(Q(1n),loss),error=min(Q(1n),Q(6n,k+1n)),energyError=cmp(loss,Q(1n,2n))<=0?div(mul(Q(2n),loss),tau):null;return {k,a,E,tau,relativeEigenvalueLossUpper:relative,absoluteEigenvalueErrorUpper:error,conditionalEnergyErrorUpper:energyError,relativePositive:cmp(loss,Q(1n))<0,actualWindowSpectrumComputed:false,physicalGapCertified:false,continuumCertified:false}}

function scalarBounds(r,k){r=prob(r);if(typeof k!=="bigint"||k<1n||k>512n)throw Error("diagnostic k=1..512");const power=Q(r[0]**k,r[1]**k),low=mul(power,max(Q(0n),sub(Q(1n),mul(Q(6n),sub(Q(1n),r))))),error=sub(power,low);return {r,k,power,low,error,verified:cmp(error,Q(6n,k+1n))<=0&&cmp(low,power)<=0}}

function twoStateAudit(r){r=prob(r);const d=sub(Q(1n),r),p=mul(r,r),lhs=mul(Q(6n),sub(Q(1n),p));const triangleSquare=mul(Q(6n),d);return {r,triangleSquare,allowed:lhs,verified:cmp(triangleSquare,lhs)<=0}}

function noncommutingAudit(){// A=diag(3/4,1/2), K=I-(1/4) vv^T with v=(1,1)/sqrt2.
const a=Q(3n,4n),b=Q(1n,2n),h=Q(1n,8n);const d1=mul(h,a),d2=mul(h,b),det=sub(mul(d1,d2),mul(mul(h,h),mul(a,b)));const upper1=sub(mul(Q(6n),mul(a,sub(Q(1n),a))),d1),upper2=sub(mul(Q(6n),mul(b,sub(Q(1n),b))),d2);return {positiveDifference:cmp(d1,Q(0n))>=0&&cmp(d2,Q(0n))>=0&&cmp(det,Q(0n))===0,upperDifferencePSD:cmp(upper1,Q(0n))>=0&&cmp(upper2,Q(0n))>=0&&cmp(sub(mul(upper1,upper2),mul(mul(h,h),mul(a,b))),Q(0n))>=0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;T("triangle constant",()=>2n*2n<3n*3n);for(const k of [1n,2n,10n,100n,512n])T("scalar order and error "+k,()=>Array.from({length:101},(_,i)=>Q(BigInt(i),100n)).every(r=>scalarBounds(r,k).verified));T("positive-branch monotonicity",()=>{const a=Array.from({length:101},(_,i)=>scalarBounds(Q(BigInt(i),100n),20n).low);return a.every((v,i)=>!i||cmp(a[i-1],v)<=0)});T("noncommuting sandwich",()=>{const v=noncommutingAudit();return v.positiveDifference&&v.upperDifferencePSD});T("two-state energy",()=>[Q(0n),Q(1n,2n),Q(3n,4n),Q(1n)].every(r=>twoStateAudit(r).verified));const c=spectralBudget(1000n,Q(1n,2000n),Q(2n));T("physical time",()=>eq(c.tau,Q(1n)));T("absolute error",()=>eq(c.absoluteEigenvalueErrorUpper,Q(6n,1001n)));T("relative band loss",()=>eq(c.relativeEigenvalueLossUpper,Q(3n,250n)));T("energy error",()=>eq(c.conditionalEnergyErrorUpper,Q(3n,125n)));T("large band flagged",()=>spectralBudget(2n,Q(1n),Q(2n)).conditionalEnergyErrorUpper===null);T("scope flags",()=>!c.actualWindowSpectrumComputed&&!c.physicalGapCertified&&!c.continuumCertified);T("invalid",()=>[()=>spectralBudget(0n,Q(1n),Q(1n)),()=>spectralBudget(1n,Q(0n),Q(1n)),()=>scalarBounds(Q(2n),1n)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualCollectiveGapCertified:false}}

export {spectralBudget,scalarBounds,noncommutingAudit,audit};
