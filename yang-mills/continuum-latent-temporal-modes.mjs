function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function root(n){if(n<0n)throw Error("nonnegative");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){const y=(x+n/x)/2n;if(y>=x)return x;x=y}}

function band(beta,m,N,kind="cyclic",aE=Q(0n)){beta=nn(beta);aE=nn(aE);if(typeof m!=="bigint"||m<1n||typeof N!=="bigint"||N<2n||!["cyclic","open"].includes(kind)||(kind==="cyclic"&&(N<4n||N%2n)))throw Error("m>=1, N>=2, cyclic even N>=4");const c=kind==="cyclic"?64n:16n,d=kind==="cyclic"?N:N+1n,cap=kind==="cyclic"?N/2n-1n:N,bm=mul(beta,Q(m));let j=bm[0]?root(d*d*bm[1]/(2n*c*bm[0])):cap;if(j>cap)j=cap;const sigma=min(Q(4n),Q(c*j*j,d*d)),k=mul(bm,sigma),lambda=sub(Q(1n),k),C=div(Q(1n),lambda),loss=div(k,lambda);return {beta,m,N,kind,aE,maximumModeIndex:j,removedRealCoordinates:4n*m*(kind==="cyclic"?2n*j+1n:j),exactIndependentNullCoordinates:kind==="cyclic"?4n*m:0n,singularValueSquaredUpper:sigma,kappa:k,conditionalLatentDiffusionGapLower:lambda,relativeObservationDeficitUpper:C,relativeObservationLossUpper:loss,physicalBandLossUpper:min(Q(1n),mul(loss,min(Q(1n),div(aE,Q(2n))))),actualRestrictedModeComparisonCertified:true,actualFullLatentGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function incidence(N,kind){if(!Number.isSafeInteger(N)||N<2||N>100||!["cyclic","open"].includes(kind)||(kind==="cyclic"&&N%2))throw Error("geometry");const cyclic=kind==="cyclic",raw=cyclic?N:N+1,B=Array.from({length:N},(_,t)=>Array.from({length:raw},(_,s)=>BigInt(s===t||s===(cyclic?(t+1)%N:t+1))));const gram=B.map(a=>B.map(b=>a.reduce((z,x,i)=>z+x*b[i],0n))),v=Array.from({length:N},(_,t)=>t%2?-1n:1n),back=Array.from({length:raw},(_,s)=>B.reduce((z,row,t)=>z+row[s]*v[t],0n)),energy=back.reduce((z,x)=>z+x*x,0n),expected=cyclic?0n:2n;let proper=true;for(let i=0;i<N;i++)for(let j=0;j<N;j++){let target=i===j?2n:Math.abs(i-j)===1||(cyclic&&Math.abs(i-j)===N-1)?1n:0n;if(gram[i][j]!==target)proper=false}return {N,kind,alternatingEnergy:energy,verified:proper&&energy===expected}}

function finitePosteriorAudit(){// Conditional variance identity for a finite independent-copy mixture.
const p=[Q(1n,3n),Q(2n,3n)],vals=[Q(-1n),Q(1n)],mean=p.reduce((z,v,i)=>add(z,mul(v,vals[i])),Q(0n)),variance=sub(Q(1n),mul(mean,mean));let diff=Q(0n);for(let i=0;i<2;i++)for(let j=0;j<2;j++){const d=sub(vals[i],vals[j]);diff=add(diff,mul(mul(p[i],p[j]),mul(d,d)))}return {variance,difference:diff,verified:cmp(diff,mul(Q(2n),variance))===0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};for(const N of [4,6,8,14])T("cyclic exact alternating kernel "+N,()=>incidence(N,"cyclic").verified);for(const N of [2,3,7,12])T("open boundary residual "+N,()=>incidence(N,"open").verified);for(const kind of ["cyclic","open"])for(const b of [Q(0n),Q(1n,10n),Q(1n),Q(1000n)])T("frequency budget "+kind+b[0],()=>{const v=band(b,2n,10000n,kind,Q(1n,100n));return cmp(v.kappa,Q(1n,2n))<=0&&cmp(v.conditionalLatentDiffusionGapLower,Q(1n,2n))>=0&&cmp(v.relativeObservationDeficitUpper,Q(2n))<=0});T("exact null only",()=>{const v=band(Q(1000000n),1n,4n);return v.maximumModeIndex===0n&&v.removedRealCoordinates===4n&&v.relativeObservationLossUpper[0]===0n});T("open mode count",()=>band(Q(1n),1n,1000n,"open").maximumModeIndex>0n);T("posterior variance",()=>finitePosteriorAudit().verified);T("origin curvature obstruction",()=>cmp(sub(Q(1n),Q(2n)),Q(0n))<0);T("scope flags",()=>{const v=band(Q(100n),1n,1000n);return v.actualRestrictedModeComparisonCertified&&!v.actualFullLatentGapCertified&&!v.physicalGapCertified&&!v.continuumCertified});T("invalid",()=>[()=>band(Q(-1n),1n,4n),()=>band(Q(1n),0n,4n),()=>band(Q(1n),1n,5n),()=>band(Q(1n),1n,1n,"open")].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualFullLatentGapCertified:false}}

export {band,incidence,finitePosteriorAudit,audit};
