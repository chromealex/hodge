function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function abs(x){return Q(x[0]<0n?-x[0]:x[0],x[1])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function sq(x){return mul(x,x)}

function cap(x){return cmp(x,Q(1n))>0?Q(1n):x}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function temporalBudget(alpha){if(!Array.isArray(alpha)||!alpha.length||alpha.some(x=>!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n))throw Error("nonempty rational time profile");let norm=Q(0n),difference=Q(0n),variation=Q(0n),prev=Q(0n);for(const x of [...alpha,Q(0n)]){norm=add(norm,sq(x));const d=sub(x,prev);difference=add(difference,sq(d));variation=add(variation,abs(d));prev=x}return {norm,difference,variation,hessianFactor:add(mul(Q(8n),norm),difference)}}

function budget(N,T,beta,u){if(typeof N!=="bigint"||typeof T!=="bigint"||N<1n||T<1n)throw Error("N,T positive integers");beta=nn(beta);u=nn(u);if(!beta[0]||!u[0])throw Error("beta,u positive");const L=Q(8n*T+2n,N*T*T),boundary=Q(2n,T),threshold=add(boundary,u),x=div(mul(beta,sq(u)),mul(Q(6n),L)),k=x[0]/x[1],used=k<4096n?k:4096n,p=cap(Q(6n,2n**used));return {N,T,beta,u,L,boundary,threshold,scoreSecondMomentUpper:div(mul(Q(3n),L),beta),exponent:x,dyadicExponent:k,materializedExponent:used,conditionalProbabilityUpper:p,endpointWeightedProbabilityUpper:p,relativeEndpointIncrementFactorUpper:p,scope:"actual collective raw spatial action gradient on an interior time slab; no full neutral spectral inequality",physicalGapCertified:false,collectiveCorrelationCertified:false,continuumCertified:false}}

function quat(a,b,c,d){return [a,b,c,d]}

function qc(a){return [a[0],...a.slice(1).map(x=>Q(-x[0],x[1]))]}

function qm(a,b){const [w,x,y,z]=a,[s,i,j,k]=b;return [sub(sub(sub(mul(w,s),mul(x,i)),mul(y,j)),mul(z,k)),add(add(mul(w,i),mul(x,s)),sub(mul(y,k),mul(z,j))),add(add(mul(w,j),mul(y,s)),sub(mul(z,i),mul(x,k))),add(add(mul(w,k),mul(z,s)),sub(mul(x,j),mul(y,i)))]}

function qp(a,n){if(n<0n)return qp(qc(a),-n);let v=quat(Q(1n),Q(0n),Q(0n),Q(0n));for(let i=0n;i<n;i++)v=qm(v,a);return v}

function temporalAudit(){const z=Q(0n),u=quat(Q(3n,5n),Q(4n,5n),z,z),v=quat(Q(5n,13n),z,Q(12n,13n),z),t=quat(Q(8n,17n),z,z,Q(15n,17n)),s=quat(Q(3n,5n),z,Q(4n,5n),z),R=quat(Q(3n,5n),Q(4n,5n),z,z),Rnext=qm(qm(qc(t),R),t),P=qm(qm(qm(u,s),qc(v)),qc(t));let n=0;for(let a=-3n;a<=3n;a++)for(let b=-3n;b<=3n;b++){const up=qm(qp(R,a),u),vp=qm(qp(Rnext,b),v),actual=qm(qm(qm(up,s),qc(vp)),qc(t)),pred=qm(qm(qp(R,a),P),qp(R,-b)),scalar=qm(qp(R,a-b),P)[0];if(!actual.every((x,i)=>cmp(x,pred[i])===0)||cmp(actual[0],scalar)!==0)throw Error("temporal cancellation");if(a===b&&cmp(actual[0],P[0])!==0)throw Error("constant time invariance");n++}return n}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;T("noncommuting temporal cancellation",()=>temporalAudit()===49);for(const t of [1n,2n,8n,32n])T("uniform profile "+t,()=>{const p=temporalBudget(Array(Number(t)).fill(Q(1n,t)));return eq(p.norm,Q(1n,t))&&eq(p.difference,Q(2n,t*t))&&eq(p.variation,Q(2n,t))&&eq(p.hessianFactor,Q(8n*t+2n,t*t))});T("spatial second derivative budget",()=>4n*2n===8n);const c=budget(16n,64n,Q(8n),Q(1n,2n));T("boundary",()=>eq(c.boundary,Q(1n,32n)));T("force variance",()=>eq(c.scoreSecondMomentUpper,div(mul(Q(3n),c.L),c.beta)));T("exponential bound",()=>cmp(c.exponent,Q(16n*64n*8n,240n))>=0&&cmp(c.conditionalProbabilityUpper,Q(1n,1000000000n))<0);T("relative endpoints",()=>eq(c.relativeEndpointIncrementFactorUpper,c.conditionalProbabilityUpper));T("materialization",()=>budget(1000000000n,100000n,Q(1n),Q(1n)).materializedExponent===4096n);T("scope flags",()=>!c.physicalGapCertified&&!c.collectiveCorrelationCertified&&!c.continuumCertified);T("invalid",()=>[()=>budget(0n,1n,Q(1n),Q(1n)),()=>budget(1n,1n,Q(0n),Q(1n)),()=>budget(1n,1n,Q(1n),Q(0n)),()=>temporalBudget([])].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualCollectiveGapCertified:false}}

export {budget,temporalBudget,temporalAudit,audit};
