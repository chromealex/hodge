function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-x[1]*y[0];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function budget(beta,gamma){beta=nn(beta);gamma=nn(gamma);if(!gamma[0])throw Error("positive supplied raw gap");const alpha=mul(Q(2n,3n),beta),rho2=div(alpha,add(Q(1n),alpha)),C=mul(Q(2n),add(Q(1n),alpha)),star=div(Q(1n),C),joint=div(gamma,add(gamma,mul(Q(2n),C)));return {beta,suppliedRawGap:gamma,starSquaredAngleUpper:rho2,starGapLower:star,starComparisonUpper:C,conditionalJointGapLower:joint,rawGapInputVerified:false,actualLocalStarGapCertified:true,volumeUniformWeakCouplingGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function incidence(L,N){if(!Number.isSafeInteger(L)||!Number.isSafeInteger(N)||L<4||L>10||N<4||N%2)throw Error("L=4..10 even N>=4");const V=L**3,M=3*V,S=M*N,idx=x=>((x[2]%L*L+x[1]%L)*L+x[0]%L),coord=i=>[i%L,Math.floor(i/L)%L,Math.floor(i/L**2)],edge=(x,m)=>3*idx(x)+m,shift=(x,m)=>x.map((v,j)=>v+(m===j?1:0)),adj=Array.from({length:M},()=>new Set());for(let i=0;i<V;i++)for(let m=0;m<3;m++)for(let n=m+1;n<3;n++){const x=coord(i),a=[edge(x,m),edge(shift(x,m),n),edge(shift(x,n),m),edge(x,n)];for(const e of a)for(const j of a)if(e!==j)adj[e].add(j)}const c=Array(M).fill(-1);let k=0;for(let i=0;i<M;i++){const u=new Set([...adj[i]].map(j=>c[j]));let j=0;while(u.has(j))j++;c[i]=j;k=Math.max(k,j+1)}const count=Array(S).fill(0),used=new Set();let proper=true;for(let t=0;t<N;t++)for(let e=0;e<M;e++){const col=2*c[e]+t%2;for(const b of [((t+N-1)%N)*M+e,t*M+e]){count[b]++;const key=col+":"+b;if(used.has(key))proper=false;used.add(key)}}return {L,N,V,M,colors:2*k,verified:proper&&count.every(x=>x===2)&&k<=13}}

function twoBlockAudit(r){r=nn(r);if(cmp(r,Q(1n))>=0)throw Error("r<1");const p=div(add(Q(1n),r),Q(4n)),s=div(sub(Q(1n),r),Q(4n));const variance=Q(1n),cov=mul(Q(2n),sub(p,s)),sumDeficit=sub(Q(2n),mul(Q(2n),mul(cov,cov))),sumVariance=mul(Q(2n),add(Q(1n),r));return {r,cov,rayleigh:div(sumDeficit,sumVariance),verified:cmp(cov,r)===0&&cmp(div(sumDeficit,sumVariance),sub(Q(1n),r))===0}}

function tensorAudit(r,n){r=nn(r);if(cmp(r,Q(1n))>=0||!Number.isSafeInteger(n)||n<1||n>16)throw Error("r<1,n 1..16");let checked=0;for(let mask=1;mask<2**n;mask++){let x=Q(1n);for(let i=0;i<n;i++)if(mask&(1<<i))x=mul(x,r);if(cmp(x,r)>0)throw Error("centered product");checked++}return checked}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};for(const b of [Q(0n),Q(1n,10n),Q(1n),Q(8n),Q(1000000n)])T("star root comparison",()=>{const v=budget(b,Q(1n,2n)),x=sub(Q(1n),v.starGapLower);return cmp(mul(x,x),v.starSquaredAngleUpper)>=0});for(const [L,N] of [[4,4],[5,6],[6,4]])T("star incidence "+L+"/"+N,()=>incidence(L,N).verified);for(const r of [Q(0n),Q(1n,4n),Q(9n,10n)])T("two-block sharp "+r[0],()=>twoBlockAudit(r).verified);T("parallel product",()=>tensorAudit(Q(9n,10n),12)===4095);const v=budget(Q(3n),Q(1n,2n));T("global comparison",()=>cmp(v.conditionalJointGapLower,Q(1n,25n))===0);T("scope flags",()=>v.actualLocalStarGapCertified&&!v.rawGapInputVerified&&!v.physicalGapCertified&&!v.continuumCertified);T("invalid",()=>[()=>budget(Q(-1n),Q(1n)),()=>budget(Q(1n),Q(0n)),()=>incidence(4,5),()=>twoBlockAudit(Q(1n))].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualVolumeUniformWeakCouplingGapCertified:false}}

export {budget,incidence,twoBlockAudit,tensorAudit,audit};
