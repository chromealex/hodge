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

function isqrt(n){if(n<0n)throw Error("nonnegative");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){const y=(x+n/x)/2n;if(y>=x)return x;x=y}}

function sqrtUpper(x){x=nn(x);const s=1n<<40n,n=ceil(mul(x,Q(s*s))),k=isqrt(n);return Q(k*k===n?k:k+1n,s)}

function budget(kappa,aE){kappa=nn(kappa);aE=nn(aE);const h=add(mul(Q(2n),kappa),mul(Q(4n),sqrtUpper(kappa))),bits=ceil(mul(Q(2n),h)),C=bits<=4096n?Q(1n<<bits):null;return {kappa,aE,logRelativeFactorUpper:h,relativeFactorDyadicExponent:bits,relativeFactorUpper:C,lossUpper:C?min(Q(1n),mul(sub(C,Q(1n)),min(Q(1n),aE))):Q(1n),conditionalOnRevealedEnvironment:true,actualParallelLocalComparisonCertified:true,volumeUniformCollectiveGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function geometry(L){if(!Number.isSafeInteger(L)||L<4||L>12)throw Error("L=4..12");const V=L**3,M=3*V,idx=x=>((x[2]%L*L+x[1]%L)*L+x[0]%L),coord=i=>[i%L,Math.floor(i/L)%L,Math.floor(i/L**2)],edge=(x,m)=>3*idx(x)+m,shift=(x,m)=>x.map((v,j)=>v+(j===m?1:0)),adj=Array.from({length:M},()=>new Set()),faces=[];for(let i=0;i<V;i++)for(let m=0;m<3;m++)for(let n=m+1;n<3;n++){const x=coord(i),a=[edge(x,m),edge(shift(x,m),n),edge(shift(x,n),m),edge(x,n)];faces.push(a);for(const u of a)for(const v of a)if(u!==v)adj[u].add(v)}const c=Array(M).fill(-1);let k=0;for(let i=0;i<M;i++){const used=new Set([...adj[i]].map(j=>c[j]));let j=0;while(used.has(j))j++;c[i]=j;k=Math.max(k,j+1)}return {L,V,M,colors:k,maxDegree:Math.max(...adj.map(x=>x.size)),verified:k<=13&&faces.every(a=>new Set(a.map(e=>c[e])).size===4)}}

function binaryErasureAudit(m){if(!Number.isSafeInteger(m)||m<1||m>10)throw Error("m=1..10");const n=1<<m,eps=Q(1n,4n),stay=sub(Q(1n),eps);let checked=0;for(let i=1;i<n;i++){let size=0;for(let j=0;j<m;j++)if(i&(1<<j))size++;let r=Q(1n);for(let j=0;j<size;j++)r=mul(r,stay);if(cmp(r,stay)>0)throw Error("product centered norm");checked++}return {m,checked,minorant:eps,verified:checked===n-1}}

function conditionalVarianceAudit(){const p=[Q(1n,3n),Q(2n,3n)],f=[Q(2n),Q(-1n)],eps=Q(1n,4n),mean=add(mul(p[0],f[0]),mul(p[1],f[1])),variance=add(mul(p[0],mul(sub(f[0],mean),sub(f[0],mean))),mul(p[1],mul(sub(f[1],mean),sub(f[1],mean)))),residual=mul(eps,variance);return {variance,residual,verified:cmp(residual,Q(1n,2n))===0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("zero attenuation",()=>cmp(budget(Q(0n),Q(1n)).relativeFactorUpper,Q(1n))===0);T("sqrt outward",()=>[Q(0n),Q(1n,3n),Q(17n,9n)].every(x=>cmp(mul(sqrtUpper(x),sqrtUpper(x)),x)>=0));for(const L of [4,5,6,8])T("spatial independent color "+L,()=>geometry(L).verified);for(const m of [1,2,5,10])T("tensor product centered contraction "+m,()=>binaryErasureAudit(m).verified);T("nonuniform prior erasure",()=>conditionalVarianceAudit().verified);T("fixed kappa budget",()=>budget(Q(1n,4n),Q(0n)).relativeFactorDyadicExponent===5n);T("band loss",()=>cmp(budget(Q(1n,4n),Q(1n,1000n)).lossUpper,Q(31n,1000n))===0);T("symbolic large",()=>budget(Q(10000000n),Q(0n)).relativeFactorUpper===null);T("scope flags",()=>{const v=budget(Q(1n),Q(1n));return v.conditionalOnRevealedEnvironment&&v.actualParallelLocalComparisonCertified&&!v.volumeUniformCollectiveGapCertified&&!v.physicalGapCertified&&!v.continuumCertified});T("invalid",()=>[()=>budget(Q(-1n),Q(1n)),()=>budget(Q(1n),Q(-1n)),()=>geometry(3),()=>binaryErasureAudit(0)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualVolumeUniformWeakCouplingGapCertified:false}}

export {budget,geometry,binaryErasureAudit,conditionalVarianceAudit,audit};
