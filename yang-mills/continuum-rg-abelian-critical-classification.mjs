function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||b===0n)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function budget(L){if(!Array.isArray(L)||L.length!==3||L.some(n=>typeof n!=="bigint"||n<4n))throw Error("three periods >=4");const max=L.reduce((a,b)=>a>b?a:b);return {L,maxPeriod:max,primitiveNormFactorUpper:Q(max,4n),curvatureDeviationOverForceUpper:Q(max,2n),conditionalActionDecayRateLower:Q(8n,max*max),negativeCentralPlaquetteRayleighUpper:Q(-1n),stablePlaquetteTraceNecessaryLower:Q(-3n,4n),scope:"commuting fields, all principal angles strictly inside (-pi/3,pi/3); classical flow rate requires continued chamber membership",allNonAbelianCriticalPointsClassified:false,uniformPhysicalBandRegularizationCertified:false,physicalGapCertified:false,continuumCertified:false}}

function lattice(L){if(!Array.isArray(L)||L.length!==3||L.some(x=>!Number.isSafeInteger(x)||x<4||x>8))throw Error("small geometry");const V=L.reduce((a,b)=>a*b,1),coord=v=>[v%L[0],Math.floor(v/L[0])%L[1],Math.floor(v/(L[0]*L[1]))],idx=x=>x[0]+L[0]*(x[1]+L[1]*x[2]),shift=(x,i)=>x.map((v,j)=>j===i?(v+1)%L[i]:v),edge=(x,i)=>3*idx(x)+i;const faces=[];for(let v=0;v<V;v++){const x=coord(v);for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)faces.push([[edge(x,i),1],[edge(shift(x,i),j),1],[edge(shift(x,j),i),-1],[edge(x,j),-1]])}return {V,faces}}

function centralAudit(L){const {V,faces}=lattice(L),sign=Array(3*V).fill(1);sign[faces[0][0][0]]=-1;const traces=faces.map(p=>p.reduce((s,[e])=>s*sign[e],1));let checked=0;for(let f=0;f<faces.length;f++){const a=new Map(faces[f]);let adjacent=0,H=0;for(let g=0;g<faces.length;g++){const common=faces[g].filter(([e])=>a.has(e)).length;if(g!==f&&common>1)throw Error("multiple common edges");if(g!==f&&common===1)adjacent++;const curl=faces[g].reduce((s,[e,o])=>s+o*(a.get(e)||0),0);H+=traces[g]*curl*curl}if(adjacent!==12)throw Error("neighbor count");if(traces[f]===-1){if(H> -4)throw Error("negative central trial");checked++}}return {checked,verified:checked===4}}

function coboundaryAudit(L){const {V,faces}=lattice(L),a=Array.from({length:3*V},(_,i)=>BigInt((i*17+3)%23)-11n),q=faces.map(p=>p.reduce((s,[e,o])=>s+BigInt(o)*a[e],0n)),d=Array(3*V).fill(0n);for(let p=0;p<faces.length;p++)for(const [e,o] of faces[p])d[e]+=BigInt(o)*q[p];const lhs=q.reduce((s,v)=>s+v*v,0n),rhs=a.reduce((s,v,i)=>s+v*d[i],0n);const sums=[0n,0n,0n];for(let p=0;p<q.length;p++)sums[p%3]+=q[p];return {verified:lhs===rhs&&sums.every(s=>s===0n),nonzero:lhs>0n}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};for(const L of [[4,4,4],[4,5,6],[6,4,8]]){T("central Hessian "+L,()=>centralAudit(L).verified);T("curl adjoint and zero period mean "+L,()=>{const v=coboundaryAudit(L);return v.verified&&v.nonzero})}T("diffusive rate",()=>cmp(budget([32n,64n,32n]).conditionalActionDecayRateLower,Q(1n,512n))===0);T("local trace threshold",()=>cmp(add(mul(Q(16n),Q(-3n,4n)),Q(12n)),Q(0n))===0);T("scope flags",()=>{const v=budget([4n,4n,4n]);return !v.allNonAbelianCriticalPointsClassified&&!v.physicalGapCertified&&!v.continuumCertified});T("invalid",()=>[()=>budget([3n,4n,4n]),()=>budget([4n,4n]),()=>lattice([2,4,4])].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,physicalGapCertified:false,independentReviewCompleted:false}}

export {budget,centralAudit,coboundaryAudit,audit};
