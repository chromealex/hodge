function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-x[1]*y[0];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function ceil(x){return (x[0]+x[1]-1n)/x[1]}

function ceilLog2(n){if(typeof n!=="bigint"||n<1n)throw Error("positive integer");return n===1n?0n:BigInt((n-1n).toString(2).length)}

function budget(beta,eta,aE,d=6n,k=169n){beta=nn(beta);eta=nn(eta);aE=nn(aE);if(!beta[0]||!eta[0]||typeof d!=="bigint"||d<0n||typeof k!=="bigint"||k<1n)throw Error("beta,eta positive; d>=0,k>=1");const B=128n*(1n+d*d),L=16n*B*k,x=div(mul(beta,eta),Q(L)),n=x[0]/x[1]-1n,exp=n>0n?n:0n,used=exp>4096n?4096n:exp,q=min(Q(1n),aE),logUpper=q[0]?1n+ceilLog2(ceil(div(Q(1n),q))):0n;return {beta,eta,aE,d,k,B,L,tailExponent:exp,materializedExponent:used,endpointWeightedTailUpper:Q(1n,2n**used),latentWeightedTailUpper:Q(1n,2n**used),directionalResponseUpper:mul(Q(L*logUpper),q),conditionalOnLocalVectorFieldBudgets:true,actualCollectiveGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function linearSteinAudit(A,c){const n=c.length;if(A.length!==n||A.some(r=>r.length!==n))throw Error("shape");const tr=A.reduce((s,r,i)=>s+r[i],0n),linear=c.reduce((s,v)=>s+v*v,0n),frob=A.flat().reduce((s,v)=>s+v*v,0n),tr2=A.reduce((s,r,i)=>s+r.reduce((z,v,j)=>z+v*A[j][i],0n),0n);let fourth=0n;const eq=(i,j)=>i===j?1n:0n;for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)for(let l=0;l<n;l++)fourth+=A[i][j]*A[k][l]*(eq(i,j)*eq(k,l)+eq(i,k)*eq(j,l)+eq(i,l)*eq(j,k));const actual=linear+fourth-tr*tr,stein=linear+frob+tr2;return {actual,stein,frob,tr2,verified:actual===stein&&actual>=0n}}

function posteriorAudit(){const p=[Q(1n,3n),Q(2n,3n)],vals=[-1n,1n],v=Q(3n,5n),sqrtBeta=2n,f=[Q(5n,2n),Q(-2n,3n)],mu=add(mul(p[0],Q(-1n)),p[1]),cov=sub(Q(1n),mul(mu,mu)),expected=mul(Q(sqrtBeta**2n),mul(mul(v,v),cov));let weighted=Q(0n),norm=Q(0n);for(let i=0;i<2;i++){const ds=vals.map(x=>sub(Q(7n),mul(v,Q(sqrtBeta*(vals[i]+x))))),m=add(mul(p[0],ds[0]),mul(p[1],ds[1])),varc=ds.reduce((s,x,j)=>add(s,mul(p[j],mul(sub(x,m),sub(x,m)))),Q(0n)),w=mul(p[i],mul(f[i],f[i]));weighted=add(weighted,mul(w,varc));norm=add(norm,w)}return {weighted,expected:mul(norm,expected),verified:cmp(weighted,mul(norm,expected))===0}}

function geometry(L){if(!Number.isSafeInteger(L)||L<4||L>12)throw Error("L=4..12");const V=L**3,M=3*V,coord=i=>[i%L,Math.floor(i/L)%L,Math.floor(i/L**2)],idx=x=>(((x[2]%L+L)%L*L+(x[1]%L+L)%L)*L+(x[0]%L+L)%L),edge=(x,m)=>3*idx(x)+m,shift=(x,m)=>x.map((v,j)=>v+(j===m?1:0)),N=Array.from({length:M},(_,i)=>new Set([i])),inc=Array(M).fill(0),absWeights=Array(M).fill(0n);let bnorm=0n,p=0;for(let i=0;i<V;i++){const x=coord(i);for(let m=0;m<3;m++)for(let n=m+1;n<3;n++){const face=[edge(x,m),edge(shift(x,m),n),edge(shift(x,n),m),edge(x,n)],b=BigInt(p%9-4),ab=b<0n?-b:b;bnorm+=b*b;p++;for(const e of face){inc[e]++;absWeights[e]+=ab;for(const j of face)N[e].add(j)}}}const col=Array(M).fill(-1);let k=0,maxN=0,maxDegree=0;for(let i=0;i<M;i++){maxN=Math.max(maxN,N[i].size);const adj=new Set();for(const e of N[i])for(const j of N[e])if(j!==i)adj.add(j);maxDegree=Math.max(maxDegree,adj.size);const used=new Set([...adj].map(j=>col[j]));let c=0;while(used.has(c))c++;col[i]=c;k=Math.max(k,c+1)}let proper=true;for(let i=0;i<M;i++)for(const e of N[i])for(const j of N[e])if(j!==i&&col[j]===col[i])proper=false;const wnorm=absWeights.reduce((s,x)=>s+x*x,0n);return {L,V,M,p,maxN,maxDegree,colors:k,proper,weightNormNumerator:wnorm,weightNormUpper:16n*bnorm,verified:inc.every(x=>x===4)&&p===3*V&&maxN<=13&&maxDegree<=168&&k<=169&&proper&&wnorm<=16n*bnorm}}

function radialAudit(){for(const t of [Q(0n),Q(1n,8n),Q(1n),Q(10n),Q(100000n)]){const a=add(Q(1n),t),a2=mul(a,a),a3=mul(a2,a),a5=mul(a3,a2),r=add(Q(4n),mul(Q(3n),t)),l=add(Q(6n),mul(Q(3n),t));if(cmp(mul(r,r),mul(Q(16n),a3))>0||cmp(mul(t,mul(l,l)),mul(Q(36n),a5))>0)throw Error("radial derivative bound")}return true}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("conditional posterior variance",()=>posteriorAudit().verified);T("Gaussian linear Stein",()=>linearSteinAudit([[1n,2n],[-3n,4n]],[5n,-2n]).verified);T("skew field cancellation",()=>{const a=linearSteinAudit([[0n,1n],[-1n,0n]],[2n,3n]);return a.verified&&a.actual===13n});T("radial derivative constants",()=>radialAudit());for(const L of [4,5,6])T("periodic dependency colors "+L,()=>geometry(L).verified);T("symmetrization constant",()=>16n**4n*32n<2n*15n**4n*29n);const v=budget(Q(1000000000n),Q(1n),Q(1n,1000n));T("tail budget",()=>v.L===12806144n&&v.tailExponent===77n);T("response budget",()=>cmp(v.directionalResponseUpper,Q(12806144n*11n,1000n))===0);T("radial special case",()=>budget(Q(1000n),Q(1n),Q(0n),4n,1n).L===34816n);T("zero physical deficit",()=>budget(Q(1n),Q(1n),Q(0n)).directionalResponseUpper[0]===0n);T("trivial small beta",()=>cmp(budget(Q(1n),Q(1n),Q(1n)).endpointWeightedTailUpper,Q(1n))===0);T("scope flags",()=>!v.actualCollectiveGapCertified&&!v.physicalGapCertified&&!v.continuumCertified);T("invalid",()=>[()=>budget(Q(0n),Q(1n),Q(1n)),()=>budget(Q(1n),Q(0n),Q(1n)),()=>budget(Q(1n),Q(1n),Q(1n),0n,0n),()=>geometry(3)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualCollectiveGapCertified:false}}

export {budget,linearSteinAudit,posteriorAudit,geometry,radialAudit,audit};
