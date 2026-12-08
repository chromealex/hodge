function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-x[1]*y[0];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function budget(beta,C,a,E,defect){beta=nn(beta);C=nn(C);a=nn(a);E=nn(E);defect=nn(defect);if(!a[0]||cmp(defect,Q(2n))>0)throw Error("a>0, defect<=2");const z=mul(beta,C),gap=div(Q(1n),add(Q(1n),z)),x=mul(a,E);return {beta,C,a,E,defect,latentOriginPotentialHessian:sub(Q(1n),div(beta,Q(2n))),meanPosteriorCovarianceUpper:div(defect,Q(4n)),conditionalCenteredTransferNormUpper:div(z,add(Q(1n),z)),conditionalPhysicalMassLower:div(gap,a),conditionalTargetPoincareUpper:!x[0]||!beta[0]||cmp(x,Q(1n))>=0?null:div(sub(div(Q(1n),x),Q(1n)),beta),conditionalOnActualGaugeInvariantWeightedPoincare:true,actualPoincareInputVerified:false,actualCollectiveGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function finiteAudit(){// Exact two-replica model given a latent binary variable; conditional copies are independent.
const probs=[[Q(3n,4n),Q(1n,4n)],[Q(1n,3n),Q(2n,3n)]],nu=[Q(2n,5n),Q(3n,5n)],x=[Q(-1n),Q(1n)],f=[Q(2n),Q(-3n)],sum=xs=>xs.reduce(add,Q(0n)),dot=(u,v)=>sum(u.map((z,i)=>mul(z,v[i]))),marg=x.map((_,i)=>sum(nu.map((z,j)=>mul(z,probs[j][i])))),joint=x.map((_,i)=>x.map((_,j)=>sum(nu.map((z,k)=>mul(z,mul(probs[k][i],probs[k][j])))))),g=probs.map(p=>dot(p,f)),norm=dot(marg,f.map(z=>mul(z,z))),cross=sum(joint.flatMap((row,i)=>row.map((p,j)=>mul(p,mul(f[i],f[j]))))),posteriorResidual=sum(nu.map((p,k)=>mul(p,sub(dot(probs[k],f.map(z=>mul(z,z))),mul(g[k],g[k]))))),covMean=sum(nu.map((p,k)=>mul(p,sub(dot(probs[k],x.map(z=>mul(z,z))),mul(dot(probs[k],x),dot(probs[k],x)))))),diffMoment=div(sum(joint.flatMap((row,i)=>row.map((p,j)=>mul(p,mul(sub(x[i],x[j]),sub(x[i],x[j])))))),Q(2n)),verified=cmp(cross,dot(nu,g.map(z=>mul(z,z))))===0&&cmp(sub(norm,cross),posteriorResidual)===0&&cmp(covMean,diffMoment)===0;return {norm,cross,posteriorResidual,covMean,diffMoment,verified}}

function gaugeGeometry(L){if(!Number.isSafeInteger(L)||L<3||L>12)throw Error("L=3..12");const V=L**3,coord=i=>[i%L,Math.floor(i/L)%L,Math.floor(i/L**2)],idx=x=>((x[2]%L*L+x[1]%L)*L+x[0]%L),ends=new Set();let unique=true;for(let i=0;i<V;i++){const x=coord(i);for(let d=0;d<3;d++){const j=idx(x.map((v,k)=>v+(k===d?1:0))),key=[i,j].sort((a,b)=>a-b).join(":");if(i===j||ends.has(key))unique=false;ends.add(key)}}return {L,V,edges:ends.size,verified:unique&&ends.size===3*V}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;T("exact conditional Gram and covariance",()=>finiteAudit().verified);for(const L of [3,4,5,8])T("unique unordered endpoint pair "+L,()=>gaugeGeometry(L).verified);const v=budget(Q(10n),Q(2n),Q(1n,100n),Q(1n),Q(1n,5n));T("origin curvature",()=>eq(v.latentOriginPotentialHessian,Q(-4n)));T("mean covariance",()=>eq(v.meanPosteriorCovarianceUpper,Q(1n,20n)));T("conditional gap",()=>eq(v.conditionalCenteredTransferNormUpper,Q(20n,21n))&&eq(v.conditionalPhysicalMassLower,Q(100n,21n)));T("target inversion",()=>eq(budget(Q(10n),v.conditionalTargetPoincareUpper,v.a,v.E,Q(0n)).conditionalPhysicalMassLower,Q(1n)));T("beta zero",()=>eq(budget(Q(0n),Q(0n),Q(1n),Q(1n),Q(0n)).conditionalCenteredTransferNormUpper,Q(0n)));T("scope flags",()=>!v.actualPoincareInputVerified&&!v.actualCollectiveGapCertified&&!v.physicalGapCertified&&!v.continuumCertified);T("invalid",()=>[()=>budget(Q(-1n),Q(1n),Q(1n),Q(1n),Q(0n)),()=>budget(Q(1n),Q(1n),Q(0n),Q(1n),Q(0n)),()=>budget(Q(1n),Q(1n),Q(1n),Q(1n),Q(3n)),()=>gaugeGeometry(2)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualCollectiveGapCertified:false}}

export {budget,finiteAudit,gaugeGeometry,audit};
