function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-x[1]*y[0];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function pow(x,n){let out=Q(1n);for(let i=0;i<n;i++)out=mul(out,x);return out}

function budget(r){r=nn(r);if(cmp(r,Q(1n))>0)throw Error("0<=r<=1");const q=sub(Q(1n),r),two=div(q,add(Q(1n),r));return {transferRatio:r,oneSidedResidual:q,twoSidedAdditiveResidual:two,twoSidedResidualUpper:two,relativeFactor:div(Q(1n),add(Q(1n),r)),optimalAdditiveWeight:div(Q(1n),add(Q(1n),r)),actualTwoSidedConditionalComparisonCertified:true,actualCollectiveGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function additiveAudit(r,N){r=nn(r);if(cmp(r,Q(1n))>0||!Number.isSafeInteger(N)||N<1||N>30)throw Error("r in [0,1], N 1..30");const b=budget(r),w=b.optimalAdditiveWeight,cross=j=>pow(r,j<0?-j:j+1),cov=(i,j)=>pow(r,Math.abs(i-j)+1);let ok=true,checked=0;for(let j=-N;j<N;j++){ok&&=cmp(cross(j),mul(w,add(cov(-1,j),cov(0,j))))===0;checked++}const residual=add(sub(Q(1n),mul(Q(4n),mul(w,r))),mul(Q(2n),mul(mul(w,w),add(r,mul(r,r)))));return {checked,orthogonalToAllSingleBondCopies:ok,residual,verified:ok&&cmp(residual,b.twoSidedAdditiveResidual)===0}}

function factorAudit(){// finite positive nearest-neighbor factorization using a nonconstant site weight and arbitrary bond labels.
const b=[2n,5n],w=[3n,7n],F=[[2n,3n],[5n,11n]],Y=[0,1];let total=0n,mid=[0n,0n],ends=[[0n,0n],[0n,0n]];for(let x=0;x<2;x++)for(let u=0;u<2;u++)for(let v=0;v<2;v++){const p=b[x]*F[Y[0]][x]*w[u]*F[Y[0]][u]*F[Y[1]][u]*b[v]*F[Y[1]][v];total+=p;mid[u]+=p;ends[x][v]+=p}const z0=b[0]*F[Y[0]][0]+b[1]*F[Y[0]][1],z2=b[0]*F[Y[1]][0]+b[1]*F[Y[1]][1],z1=w[0]*F[Y[0]][0]*F[Y[1]][0]+w[1]*F[Y[0]][1]*F[Y[1]][1];return {total,mid,verified:total===z0*z1*z2&&mid.every((p,u)=>p===z0*z2*w[u]*F[Y[0]][u]*F[Y[1]][u])&&ends.every((row,x)=>row.every((p,v)=>p===b[x]*F[Y[0]][x]*z1*b[v]*F[Y[1]][v]))}}

function geometry(L){if(!Number.isSafeInteger(L)||L<4||L>16)throw Error("L=4..16");const mod=x=>(x+L)%L,key=x=>x.map(mod).join(","),z=[0,0],e0=[1,0],e1=[0,1],neg=[-1,0],free=[z,e0,neg,e1].map(key),neighbors=x=>[[1,0],[-1,0],[0,1],[0,-1]].map(y=>key([x[0]+y[0],x[1]+y[1]])),leaves=[e0,neg,e1];return {L,free,verified:new Set(free).size===4&&leaves.every(x=>neighbors(x).filter(y=>free.includes(y)).length===1&&neighbors(x).includes(free[0]))}}

function barrierAudit(){const c=Q(3n,4n),b=Q(3n,5n),root=Q(5n,4n),mx=mul(Q(3n),root),curv=Q(18n,343n),capLoss=mul(Q(30n),Q(1n,4096n));return {max:mx,stationarity:sub(div(c,root),b),curv,capLoss,verified:cmp(mx,Q(15n,4n))===0&&cmp(div(c,root),b)===0&&cmp(curv,Q(1n,20n))>=0&&cmp(capLoss,Q(1n,128n))<0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("exact finite layer factorization",()=>factorAudit().verified);for(const r of [Q(0n),Q(1n,10n),Q(1n,2n),Q(9n,10n),Q(1n)])T("additive normal equations "+r[0]+"/"+r[1],()=>additiveAudit(r,12).verified);T("two sided improvement",()=>cmp(budget(Q(9n,10n)).twoSidedResidualUpper,Q(1n,19n))===0);for(const L of [4,5,6,8])T("spatial star "+L,()=>geometry(L).verified);T("two well constants",()=>barrierAudit().verified);T("scope flags",()=>!budget(Q(1n,2n)).actualCollectiveGapCertified&&!budget(Q(1n,2n)).physicalGapCertified);T("invalid",()=>[()=>budget(Q(-1n)),()=>budget(Q(2n)),()=>additiveAudit(Q(1n),0),()=>geometry(3)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualCollectiveGapCertified:false}}

export {budget,additiveAudit,factorAudit,geometry,barrierAudit,audit};
