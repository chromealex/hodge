function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function cap(x){return cmp(x,Q(1n))>0?Q(1n):x}

function budget(b,beta,r=Q(1n),eta=Q(1n,2n)){if(typeof b!=="bigint"||b<2n)throw Error("b>=2");beta=nn(beta);r=nn(r);eta=nn(eta);if(!r[0]||cmp(r,Q(1n))>0||!eta[0]||cmp(eta,Q(1n))>0)throw Error("0<r,eta<=1");const x=div(Q(b),add(mul(Q(4n),beta),Q(2n))),k=x[0]/x[1],used=k<4096n?k:4096n,q=beta[0]?Q(1n,2n**used):Q(0n),p=cap(add(Q(1n,b*b),mul(sub(Q(1n),Q(1n,b*b)),q))),eta2=mul(eta,eta),event=cap(div(p,eta2));return {b,beta,r,eta,x,exponentFloor:k,exponentUsed:used,dampingUpper:q,sameTransverseFraction:Q(1n,b*b),conditionalMomentUpper:p,lowBandWeightedMomentUpper:cap(div(p,r)),conditionalLargeMeanProbabilityUpper:event,lowBandLargeMeanWeightUpper:cap(div(event,r)),scope:"actual finite Wilson stationary path, first connector direction; no statement about rescaled mean or full posterior",actualPosteriorBoundCertified:false,physicalGapCertified:false,continuumCertified:false}}

function index(x,L){return x.reduce((s,v,j)=>s+((v%L+L)%L)*L**j,0)}

function path(b,m,u){const L=b*m,base=[0,0,0],next=[b,0,0];function tree(x){let y=x.slice(),out=[];for(let j=0;j<3;j++)for(let k=0;k<u[j];k++){out.push(3*index(y,L)+j);y[j]++}return out}let y=u.slice();const mid=[];for(let k=0;k<b;k++){mid.push(3*index(y,L));y[0]++}return {all:[...tree(base),...mid,...tree(next).reverse()],mid,transverse:u.slice(1).join(",")}}

function geometry(b,m){if(!Number.isSafeInteger(b)||b<2||b>8||!Number.isSafeInteger(m)||m<2||m>3)throw Error("small geometry");const ps=[];for(let x=0;x<b;x++)for(let y=0;y<b;y++)for(let z=0;z<b;z++)ps.push(path(b,m,[x,y,z]));let same=0,distinct=0,ok=true;for(const p of ps)for(const q of ps){if(p.transverse===q.transverse){same++;continue}distinct++;const a=p.transverse!=="0,0"?p:q,other=a===p?q:p,counts=new Map();for(const e of [...a.all,...other.all])counts.set(e,(counts.get(e)||0)+1);ok&&=a.mid.length===b&&new Set(a.mid).size===b&&a.mid.every(e=>counts.get(e)===1)}return {b,m,same,distinct,total:ps.length**2,verified:ok&&same*b*b===ps.length**2}}

function finiteSchurAudit(){const p=Q(1n,3n),w=[Q(0n),Q(1n,2n),Q(1n,2n)],P=[[Q(1n,3n),Q(1n,3n),Q(1n,3n)],[Q(1n,3n),Q(1n,3n),Q(1n,3n)],[Q(1n,3n),Q(1n,3n),Q(1n,3n)]],rows=P.map(row=>row.reduce((s,x,i)=>add(s,mul(x,w[i])),Q(0n)));return {verified:rows.every(x=>cmp(x,p)<=0),rows,p}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,z=Q(0n),o=Q(1n);for(const [b,m] of [[2,2],[3,2],[4,2],[5,3],[8,2]])T("private geometry "+b+"/"+m,()=>geometry(b,m).verified);T("Haar moment",()=>eq(budget(16n,z).conditionalMomentUpper,Q(1n,256n)));T("Haar large event",()=>eq(budget(16n,z).conditionalLargeMeanProbabilityUpper,Q(1n,64n)));const v=budget(100n,Q(2n),Q(1n,2n));T("dyadic exponent",()=>v.exponentFloor===10n&&eq(v.dampingUpper,Q(1n,1024n)));T("weighted band",()=>eq(v.lowBandWeightedMomentUpper,mul(Q(2n),v.conditionalMomentUpper)));T("strong scale",()=>cmp(budget(1000000000n,Q(100n)).conditionalMomentUpper,Q(1n,100000000n))<0);T("materialization cap",()=>budget(10n**20n,Q(1n)).exponentUsed===4096n);T("finite Schur row",()=>finiteSchurAudit().verified);T("scope flags",()=>!v.actualPosteriorBoundCertified&&!v.physicalGapCertified&&!v.continuumCertified);T("invalid",()=>[()=>budget(1n,z),()=>budget(2n,z,z),()=>budget(2n,z,o,Q(2n)),()=>geometry(9,2)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,geometry,finiteSchurAudit,audit};
