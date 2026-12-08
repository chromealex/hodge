function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function max(x,y){return cmp(x,y)>=0?x:y}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function ceil(x){return (x[0]+x[1]-1n)/x[1]}

function ceilLog2(n){if(typeof n!=="bigint"||n<1n)throw Error("positive count");return n===1n?0n:BigInt((n-1n).toString(2).length)}

function coeff(shape,i,j){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>typeof x!=="bigint"||x<3n)||![i,j].every(x=>Number.isSafeInteger(x)&&x>=0&&x<3)||i===j)throw Error("three extents >=3 and distinct axes");const k=3-i-j,Lj=shape[j],Lk=shape[k],A=Lj*Lk,h=2n*Lj-A%2n,negative=(A-h)/2n,K1=Q(2n*Lj),K2=Q(32n*Lk,25n),K3=add(K1,K2),c=div(Q(h),mul(Q(2n),K1)),g=Q(Lj<Lk?Lj:Lk,32n),D=add(Q(A+h),mul(Q(2n),K3)),r=min(Q(1n),div(g,mul(Q(4n),D))),cap=div(pow(r,3n),Q(32n));
return {shape,i,j,k,Lj,Lk,A,h,negative,K1,K2,K3,c,scalarAtMinimumSquared:sub(Q(1n),pow(c,2n)),g,D,r,cap,actionMinimumRelativeToConstant:sub(Q(0n),add(Q(A),div(pow(Q(h),2n),mul(Q(2n),K1))))}}

function budget(beta,shape,i,j){beta=nn(beta);const x=coeff(shape,i,j),o=Q(1n),z=Q(0n),rate=div(x.g,Q(2n)),ent=2n*ceilLog2(ceil(div(o,x.cap))),a=mul(beta,rate),bits=a[0]/a[1]-ent,capBits=bits>4096n?4096n:bits<0n?0n:bits,p=Q(1n,1n<<capBits),rho=max(z,sub(o,mul(Q(2n),p))),heat=min(o,mul(Q(2n),p)),diff=p[0]===p[1]?null:div(mul(Q(36n),p),sub(o,p));
return {...x,beta,rate,entropyBits:ent,decayBits:bits,materializedDecayBits:capBits,badProbabilityUpper:p,conditionalEvenCorrelationLower:rho,conditionalTwoSiteHeatbathGapUpper:heat,conditionalDiffusionGapUpper:diff,sufficientBetaForProbabilityAtMostOneEighth:div(Q(ent+3n),rate),scope:"actual conditional global pair at specified curvature/temporal exterior; not unconditional physical spectrum",physicalMassGapEstablished:false}}

function dot(x,y){return x.reduce((s,v,i)=>add(s,mul(v,y[i])),Q(0n))}

function sum(x){return x.reduce(add,Q(0n))}

function loss(x,q,v){const site=y=>sum([mul(x.K1,pow(sub(y[1],x.c),2n)),mul(x.K2,pow(y[2],2n)),mul(x.K3,pow(y[3],2n))]);return sum([site(q),site(v),mul(Q(x.A),sub(Q(1n),dot(q,v)))])}

function logWeight(x,q,v){const site=y=>sub(mul(Q(x.h),y[1]),sum([mul(x.K1,pow(y[1],2n)),mul(x.K2,pow(y[2],2n)),mul(x.K3,pow(y[3],2n))]));return sum([site(q),site(v),mul(Q(x.A),dot(q,v))])}

function geometry(shape,i,j){if(!Array.isArray(shape)||shape.some(x=>!Number.isSafeInteger(x)||x<3)||shape.reduce((a,x)=>a*x,1)>4096)throw Error("small geometry");const c=coeff(shape.map(BigInt),i,j),V=shape.reduce((a,b)=>a*b,1),str=[1,shape[0],shape[0]*shape[1]],coord=(v,a)=>Math.floor(v/str[a])%shape[a],step=(v,a)=>v+(coord(v,a)===shape[a]-1?1-shape[a]:1)*str[a],src=[],dst=new Set();for(let x=0;x<V;x++)if(coord(x,i)===shape[i]-1){src.push(x);dst.add(step(x,i))}
const signs=new Set(src.slice(0,Number(c.negative))),sign=v=>signs.has(v)?-1:1,field=src.reduce((s,v)=>s+sign(v)*sign(step(v,i)),0);
return {shape,i,j,area:src.length,negative:signs.size,field,targetsDisjoint:src.every(v=>!dst.has(v)),verified:BigInt(field)===c.h&&BigInt(src.length)===c.A&&src.every(v=>!dst.has(v))}}

function finiteAudit(){const x=coeff([3n,3n,3n],0,1),z=Q(0n),o=Q(1n),qs=[[o,z,z,z],[Q(3n,5n),Q(4n,5n),z,z],[Q(-3n,5n),Q(4n,5n),z,z],[z,z,o,z],[Q(5n,13n),z,z,Q(12n,13n)]],ref=y=>[Q(-y[0][0],y[0][1]),...y.slice(1)],sign=y=>cmp(mul(y[0],y[1]),z);let identities=0,symmetries=0,mismatches=0;
for(const a of qs)for(const b of qs){if(cmp(dot(a,a),o)||cmp(dot(b,b),o))throw Error("unit");const E=loss(x,a,b);if(cmp(E,sub(sub(z,x.actionMinimumRelativeToConstant),logWeight(x,a,b))))throw Error("loss identity");identities++;if(cmp(E,loss(x,ref(a),ref(b))))throw Error("reflection");symmetries++;if(sign(a)*sign(b)<0){if(cmp(E,x.g)<0)throw Error("mismatch");mismatches++}}
return {identities,symmetries,mismatches,verified:true}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n),sh=[3n,3n,3n],c=coeff(sh,0,1);
T("odd parity",()=>c.A===9n&&c.h===5n&&c.negative===2n);T("even parity",()=>{const x=coeff([3n,4n,5n],0,1);return x.A===20n&&x.h===8n&&x.negative===6n});T("anisotropy",()=>eq(c.K1,Q(6n))&&eq(c.K2,Q(96n,25n))&&eq(c.K3,Q(246n,25n)));T("minimizers",()=>eq(c.c,Q(5n,12n))&&eq(c.scalarAtMinimumSquared,Q(119n,144n)));T("action minimum",()=>eq(c.actionMinimumRelativeToConstant,Q(-133n,12n)));T("barrier",()=>eq(c.g,Q(3n,32n)));T("cap action",()=>cmp(mul(Q(2n),mul(c.D,c.r)),div(c.g,Q(2n)))<=0);T("cap positive",()=>c.cap[0]>0n);T("uniform scalar margin",()=>cmp(sub(o,add(pow(Q(5n,8n),2n),Q(1n,32n))),Q(1n,4n))>0);T("zero beta trivial",()=>eq(budget(z,sh,0,1).conditionalEvenCorrelationLower,z));T("finite sufficient beta",()=>{const b=budget(z,sh,0,1),x=budget(b.sufficientBetaForProbabilityAtMostOneEighth,sh,0,1);return eq(x.badProbabilityUpper,Q(1n,8n))&&eq(x.conditionalEvenCorrelationLower,Q(3n,4n))});T("diffusion budget",()=>{const b=budget(z,sh,0,1),x=budget(b.sufficientBetaForProbabilityAtMostOneEighth,sh,0,1);return eq(x.conditionalDiffusionGapUpper,Q(36n,7n))});T("large geometry growing obstruction",()=>{const x=budget(Q(100n),[100000n,100000n,100000n],0,1);return x.decayBits>4096n&&x.materializedDecayBits===4096n&&cmp(x.conditionalEvenCorrelationLower,Q(99n,100n))>0});T("geometries",()=>[[3,3,3],[3,4,5],[4,5,6]].every(sh=>[0,1,2].every(i=>[0,1,2].filter(j=>j!==i).every(j=>geometry(sh,i,j).verified))));T("exact finite algebra",()=>finiteAudit().verified&&finiteAudit().mismatches>0);T("scope flags",()=>!budget(z,sh,0,1).physicalMassGapEstablished);T("invalid",()=>[()=>coeff([2n,3n,3n],0,1),()=>coeff(sh,0,0),()=>coeff(sh,3,0),()=>budget(Q(-1n),sh,0,1)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {coeff,budget,loss,logWeight,geometry,finiteAudit,audit};
