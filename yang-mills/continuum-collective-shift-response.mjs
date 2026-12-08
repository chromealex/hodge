function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(a,b){return Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}

function sub(a,b){return Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1])}

function mul(a,b){return Q(a[0]*b[0],a[1]*b[1])}

function div(a,b){return Q(a[0]*b[1],a[1]*b[0])}

function sq(a){return mul(a,a)}

function cmp(a,b){const x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0}

function min(a,b){return cmp(a,b)<=0?a:b}

function max(a,b){return cmp(a,b)>=0?a:b}

function nn(a){if(!Array.isArray(a)||a.length!==2||typeof a[0]!=="bigint"||typeof a[1]!=="bigint"||a[0]<0n||a[1]<=0n)throw Error("nonnegative rational");return Q(...a)}

function renyi(beta,L,s,p){beta=nn(beta);L=nn(L);s=nn(s);p=nn(p);if(cmp(p,Q(1n))<0)throw Error("p>=1");const c=div(mul(mul(beta,L),sq(s)),Q(2n));return {entropyUpper:c,logMomentUpper:mul(c,mul(p,sub(p,Q(1n)))),renyiUpper:mul(c,p),hellingerSquaredUpper:min(Q(2n),c)}}

function budget(N,T,j,beta,a,E,lambda,weight=Q(0n)){if(typeof N!=="bigint"||typeof T!=="bigint"||typeof j!=="bigint"||N<1n||T<1n||j<1n||2n*j>T+1n)throw Error("N,T positive, j nearest-endpoint distance");beta=nn(beta);a=nn(a);E=nn(E);lambda=nn(lambda);weight=nn(weight);if(!beta[0]||!a[0]||!lambda[0]||cmp(weight,Q(1n))>0)throw Error("beta,a,lambda positive and weight<=1");const L=Q(8n*T+2n,N),v=mul(beta,L),res=min(Q(1n),mul(Q(2n*j),mul(a,E))),aux=div(v,mul(Q(4n),sq(lambda))),upper=min(Q(1n),mul(Q(2n),add(res,aux))),deficit=div(max(Q(0n),sub(div(weight,Q(2n)),aux)),Q(2n*j));return {N,T,j,beta,a,E,lambda,L,profile:"w=1/N, alpha=1 on the interior, zero at endpoints",conditionalResidualUpper:res,exteriorAuxiliaryMomentumTailUpper:aux,bandAuxiliaryMomentumWeightUpper:upper,conditionalPhysicalDeficitLowerFromSuppliedWeight:deficit,conditionalPhysicalEnergyLowerFromSuppliedWeight:div(deficit,a),actualMomentumWeightComputed:false,physicalGapCertified:false,continuumCertified:false}}

function cycleAudit(){const root=[1n,2n,3n,4n],pi=root.map(x=>Q(x*x,30n)),f=[Q(3n),Q(-1n,2n),Q(7n,3n),Q(2n)],g=[Q(1n),Q(1n),Q(1n),Q(1n)],shift=(v,s)=>v.map((_,i)=>{const j=(i-s%4+4)%4;return mul(Q(root[j],root[i]),v[j])}),norm=v=>v.reduce((z,x,i)=>add(z,mul(pi[i],sq(x))),Q(0n)),eq=(v,w)=>v.every((x,i)=>cmp(x,w[i])===0);let isometry=true,cocycle=true;for(let s=0;s<4;s++){isometry&&=cmp(norm(shift(f,s)),norm(f))===0;for(let t=0;t<4;t++)cocycle&&=eq(shift(shift(f,t),s),shift(f,s+t))}const ug=shift(g,1),hellinger=norm(ug.map((x,i)=>sub(x,g[i]))),affinity=ug.reduce((z,x,i)=>add(z,mul(pi[i],x)),Q(0n));return {isometry,cocycle,hellinger,affinity,verified:isometry&&cocycle&&cmp(hellinger,mul(Q(2n),sub(Q(1n),affinity)))===0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;const c=renyi(Q(4n),Q(2n),Q(1n,2n),Q(3n));T("entropy",()=>eq(c.entropyUpper,Q(1n)));T("log third moment",()=>eq(c.logMomentUpper,Q(6n))&&eq(c.renyiUpper,Q(3n)));T("chi-square exponent",()=>eq(renyi(Q(4n),Q(2n),Q(1n,2n),Q(2n)).logMomentUpper,Q(2n)));T("identity shift",()=>!renyi(Q(8n),Q(2n),Q(0n),Q(3n)).entropyUpper[0]);T("unitary density cocycle",()=>cycleAudit().verified);const v=budget(100n,4n,2n,Q(2n),Q(1n,100n),Q(1n),Q(2n),Q(1n,2n));T("Hessian profile",()=>eq(v.L,Q(17n,50n)));T("residual",()=>eq(v.conditionalResidualUpper,Q(1n,25n)));T("auxiliary tail",()=>eq(v.exteriorAuxiliaryMomentumTailUpper,Q(17n,400n)));T("all band weight",()=>eq(v.bandAuxiliaryMomentumWeightUpper,Q(33n,200n)));T("conditional deficit",()=>eq(v.conditionalPhysicalDeficitLowerFromSuppliedWeight,Q(83n,1600n)));T("vanishing bound",()=>cmp(budget(1000000000n,1n,1n,Q(100n),Q(1n,1000000000n),Q(1n),Q(1n)).bandAuxiliaryMomentumWeightUpper,Q(1n,100000n))<0);T("scope flags",()=>!v.actualMomentumWeightComputed&&!v.physicalGapCertified&&!v.continuumCertified);T("invalid",()=>[()=>budget(1n,1n,2n,Q(1n),Q(1n),Q(1n),Q(1n)),()=>renyi(Q(1n),Q(1n),Q(1n),Q(0n)),()=>budget(1n,1n,1n,Q(1n),Q(1n),Q(1n),Q(0n))].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualCollectiveGapCertified:false}}

export {renyi,budget,cycleAudit,audit};
