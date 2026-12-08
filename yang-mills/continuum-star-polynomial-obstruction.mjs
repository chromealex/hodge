function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function coplanarBudget(m,beta){if(typeof m!=="bigint"||m<1n||m>6n)throw Error("1<=m<=6");beta=nn(beta);const K=add(mul(Q(6n-m),beta),mul(Q(5n*m,4n),mul(beta,beta))),C=mul(Q(800n),add(Q(1n),K)),z=mul(Q(m),mul(C,mul(beta,beta)));return {m,beta,K,C,conditionalCorrelationSquaredUpper:div(z,add(Q(1n),z)),conditionalStarGapLower:div(Q(1n),mul(Q(2n),add(Q(1n),z))),scope:"conditional star with effective fields in a common plane; not an unrestricted block lower",coplanarityMustBeVerified:true,actualCollectiveGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function witnessBudget(beta){beta=nn(beta);const radius=Q(1n,3072n),entropy=4n* (3n+3n*12n)+2n,raw=beta[0]/(128n*beta[1]),exponent=raw>entropy?raw-entropy:0n;return {beta,energyMax:Q(15n,4n),energySeparation:Q(1n,64n),capRadius:radius,entropyDyadicUpper:entropy,upperExponent:exponent,conditionalStarGapUpper:exponent<=4096n?Q(1n,2n**exponent):null,scope:"actual adversarial four-link conditional star, stochastic gap upper, not physical mass",actualCollectiveGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function starGeometry(L){if(!Number.isSafeInteger(L)||L<4||L>16)throw Error("diagnostic L=4..16");const mod=x=>(x+L)%L,key=x=>x.map(mod).join(","),z=[0,0,0],e=i=>z.map((_,j)=>i===j?1:0),plus=(a,b)=>a.map((v,i)=>v+b[i]),neg=x=>x.map(v=>-v),center=key(z),leaves=[0,1,2].map(i=>key(e(i))),free=new Set([center,...leaves]),nbrs=x=>[0,1,2].flatMap(i=>[plus(x,e(i)),plus(x,neg(e(i)))]),common=new Set(),privateSets=[],negatives=nbrs(z).map(key).filter(x=>!free.has(x));for(let i=0;i<3;i++){const p=[];for(const x of nbrs(e(i))){const k=key(x);if(k===center)continue;if([0,1,2].some(j=>j!==i&&k===key(plus(e(i),e(j)))))common.add(k);else p.push(k)}privateSets.push(p)}const all=[...negatives,...common,...privateSets.flat()];return {L,free:[...free],negativeCenter:negatives,sharedDiagonals:[...common],privateSets,verified:negatives.length===3&&common.size===3&&privateSets.every(x=>x.length===3)&&new Set(all).size===all.length&&all.every(x=>!free.has(x))&&[0,1,2].every(i=>nbrs(e(i)).map(key).filter(x=>free.has(x)).length===1)}}

function rationalWitness(){const c=Q(3n,4n),v0=Q(4n,5n),v1=Q(3n,5n),a=Q(-3n,5n),mx=mul(Q(3n),add(v0,mul(c,v1))),center=add(Q(3n),mul(Q(3n),Q(9n,25n))),curvature=Q(18n,343n),capLoss=mul(Q(24n),Q(1n,3072n));return {mx,centerScalar:mul(Q(3n),v0),leafNorm:add(mul(v0,v0),mul(v1,v1)),privateTargetNormSquared:add(Q(4n),mul(c,c)),negativeTargetNormSquared:mul(Q(3n),mul(a,a)),curvature,capLoss,verified:cmp(mx,Q(15n,4n))===0&&cmp(add(mul(v0,v0),mul(v1,v1)),Q(1n))===0&&cmp(add(Q(4n),mul(c,c)),Q(9n))<0&&cmp(mul(Q(3n),mul(a,a)),Q(9n))<0&&cmp(curvature,Q(1n,20n))>=0&&cmp(capLoss,Q(1n,128n))===0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;T("exact rational maxima and field budget",()=>rationalWitness().verified);for(const L of [4,5,6,8,12])T("actual periodic star "+L,()=>starGeometry(L).verified);const p=coplanarBudget(1n,Q(10n));T("pair reproduces stage178",()=>eq(p.C,Q(140800n)));T("zero coupling",()=>eq(coplanarBudget(3n,Q(0n)).conditionalStarGapLower,Q(1n,2n)));T("positive polynomial lower",()=>cmp(coplanarBudget(6n,Q(100000n)).conditionalStarGapLower,Q(0n))>0);T("exponential witness budget",()=>witnessBudget(Q(100000n)).upperExponent>600n);T("large beta symbolic",()=>witnessBudget(Q(10000000n)).conditionalStarGapUpper===null);T("scope flags",()=>!p.actualCollectiveGapCertified&&!p.physicalGapCertified&&!p.continuumCertified);T("invalid",()=>[()=>coplanarBudget(0n,Q(1n)),()=>coplanarBudget(7n,Q(1n)),()=>witnessBudget(Q(-1n)),()=>starGeometry(3)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualCollectiveGapCertified:false}}

export {coplanarBudget,witnessBudget,starGeometry,rationalWitness,audit};
