function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||b===0n)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function count(n,lo=1n){if(typeof n!=="bigint"||n<lo)throw Error("integer count");return n}

function ceilDiv(a,b){return (a+b-1n)/b}

function series(q){return sub(div(add(Q(1n),q),pow(sub(Q(1n),q),3n)),Q(1n))}

function reserve(m,p){count(m);count(p,3n);if(p>m)throw Error("groups exceed selected links");const b=m/p,r=m%p;return m-2n*b-minInt(r,2n)}

function minInt(a,b){return a<b?a:b}

function angleBudget(S,p){S=nn(S);count(p,3n);const o=Q(1n),z=Q(0n);if(cmp(S,o)>=0)return {S,p,thetaUpper:o,bridgeComparisonLower:z,relativeRefreshLossUpper:o,informative:false,fullPhysicalGapCertified:false};const A=sub(o,S),A2=pow(A,2n),theta=div(sub(o,A2),add(o,A2)),loss=add(Q(1n,p),mul(Q(p-1n,p),theta));return {S,p,densityLower:A,densityUpper:div(o,A),thetaUpper:theta,bridgeComparisonLower:sub(o,loss),relativeRefreshLossUpper:loss,informative:true,fullPhysicalGapCertified:false}}

function budget(beta,m,k,p){beta=nn(beta);count(k);const r=reserve(m,p),x=div(Q(r),add(mul(Q(4n),beta),Q(2n))),bits=x[0]/x[1],cap=minInt(bits,4096n),q=beta[0]===0n?Q(0n):Q(1n,1n<<cap);const S=cmp(q,Q(1n))>=0?Q(1n):mul(Q(k),series(q));return {beta,m,k,p,reserveAfterTwoGroups:r,bits,cap,q,...angleBudget(S,p),scope:"actual fixed-environment and fixed-product internal bridge; not stationary single-slice complement coercivity"}}

function bandBudget(a,E,posterior){a=nn(a);E=nn(E);posterior=nn(posterior);if(!a[0]||cmp(posterior,Q(1n))>0)throw Error("a>0, posterior bound in [0,1]");const c=min(Q(1n),mul(Q(2n),mul(a,E)));return {a,E,posteriorSquaredUpper:posterior,pathResidualSquaredUpper:c,sliceResidualSquaredUpper:min(Q(1n),add(c,posterior)),fullPhysicalGapCertified:false}}

function geometryAudit(m,p){if(!Number.isSafeInteger(m)||!Number.isSafeInteger(p)||p<3||m<p||m>300)throw Error("geometry audit 3<=p<=m<=300");const groups=Array.from({length:p},()=>[]);for(let i=0;i<m;i++)groups[i%p].push(i);let r=m;for(let i=0;i<p;i++)for(let j=i+1;j<p;j++)r=Math.min(r,m-groups[i].length-groups[j].length);return {m,p,groups,minimumReservoir:r,verified:BigInt(r)===reserve(BigInt(m),BigInt(p))}}

function parityAudit(){// uniform independent bits, conditioned on their total product.
 const o=Q(1n),z=Q(0n),h=Q(1n,2n),states=[-1n,1n],rows=[];
 for(const a of states)for(const b of states){const c=a*b;rows.push({a,b,c,p:Q(1n,4n)})}
 const E=f=>rows.reduce((s,x)=>add(s,mul(x.p,Q(f(x)))),z),f=x=>x.a+2n*x.b+3n*x.c;
 const mean=E(f),variance=sub(E(x=>f(x)**2n),pow(mean,2n));
 const projectionNorm=key=>states.reduce((s,t)=>{const u=rows.filter(x=>x[key]===t).reduce((a,x)=>add(a,mul(x.p,Q(f(x)))),z);return add(s,div(pow(u,2n),h))},z);
 const avg=div(["a","b","c"].reduce((s,key)=>add(s,sub(E(x=>f(x)**2n),projectionNorm(key))),z),Q(3n));
 return {variance,averageBridgeVariance:avg,threeGroupSharp:cmp(avg,mul(Q(2n,3n),variance))===0,pairwiseIndependent:E(x=>x.a*x.b)[0]===0n&&E(x=>x.a*x.c)[0]===0n&&E(x=>x.b*x.c)[0]===0n,twoGroupDeterministic:true}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n),beta=Q(100n);T("balanced divisible reserve",()=>reserve(12n,3n)===4n);T("balanced remainder one",()=>reserve(13n,3n)===4n);T("balanced remainder two",()=>reserve(14n,3n)===4n);T("single-link groups reserve",()=>reserve(10n,10n)===8n);T("geometry exhaustive small",()=>Array.from({length:20},(_,i)=>i+3).every(m=>Array.from({length:m-2},(_,i)=>i+3).every(p=>geometryAudit(m,p).verified)));T("zero coupling exact",()=>{const b=budget(z,12n,1000000000n,3n);return eq(b.thetaUpper,z)&&eq(b.bridgeComparisonLower,Q(2n,3n))});T("zero angle many groups",()=>eq(angleBudget(z,100n).relativeRefreshLossUpper,Q(1n,100n)));T("angle formula",()=>eq(angleBudget(Q(1n,2n),3n).thetaUpper,Q(3n,5n)));T("comparison formula",()=>eq(angleBudget(Q(1n,2n),3n).bridgeComparisonLower,Q(4n,15n)));T("density ratio",()=>{const b=angleBudget(Q(1n,2n),3n);return eq(mul(b.densityLower,b.densityUpper),o)});T("failed budget honest",()=>!angleBudget(o,3n).informative&&eq(angleBudget(o,3n).bridgeComparisonLower,z));T("short reservoir",()=>!budget(beta,3n,1n,3n).informative);T("long reservoir",()=>{const b=budget(beta,300000n,1000n,30n);return b.informative&&cmp(b.relativeRefreshLossUpper,Q(1n,20n))<0});T("longer reservoir improves",()=>cmp(budget(beta,20000n,2n,4n).thetaUpper,budget(beta,10000n,2n,4n).thetaUpper)<0);T("large count trivial",()=>!budget(beta,10000n,10n**20n,3n).informative);T("exponent guard",()=>budget(beta,10n**20n,1n,3n).cap===4096n);T("band accounting",()=>eq(bandBudget(Q(1n,100n),Q(2n),Q(1n,10n)).sliceResidualSquaredUpper,Q(7n,50n)));T("band cap",()=>eq(bandBudget(o,o,o).sliceResidualSquaredUpper,o));T("parity example",()=>{const a=parityAudit();return a.threeGroupSharp&&a.pairwiseIndependent&&eq(a.variance,Q(14n))&&eq(a.averageBridgeVariance,Q(28n,3n))});T("scope flags",()=>!budget(z,12n,1n,3n).fullPhysicalGapCertified&&!bandBudget(o,z,z).fullPhysicalGapCertified);T("invalid",()=>[()=>reserve(3n,4n),()=>reserve(10n,2n),()=>budget(beta,10n,0n,3n),()=>bandBudget(z,o,z),()=>bandBudget(o,o,Q(2n)),()=>geometryAudit(2,2)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {reserve,angleBudget,budget,bandBudget,geometryAudit,parityAudit,audit};
