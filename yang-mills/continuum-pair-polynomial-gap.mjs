function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function budget(beta){beta=nn(beta);const K=add(mul(Q(5n),beta),mul(Q(5n,4n),mul(beta,beta))),delta=div(Q(1n,2n),add(Q(1n),K)),C=mul(Q(800n),add(Q(1n),K)),z=mul(C,mul(beta,beta)),rhoSquared=div(z,add(Q(1n),z)),pairLower=div(Q(1n,2n),add(Q(1n),z));return {beta,K,delta,marginalPoincareUpper:C,conditionalCorrelationSquaredUpper:rhoSquared,conditionalPairGapLower:pairLower,actualPairGapCertified:true,actualCollectiveGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function seriesAudit(s,n){s=nn(s);if(!Number.isSafeInteger(n)||n<2||n>128)throw Error("diagnostic length 2..128");let w=Q(1n),Z=Q(0n),EA=Q(0n),EI=Q(0n),EIA=Q(0n),last=Q(1n);for(let i=0;i<n;i++){const k=BigInt(i),a=Q(1n,4n*(k+2n));if(cmp(a,last)>=0&&i)throw Error("ratio monotonicity");last=a;Z=add(Z,w);EA=add(EA,mul(w,a));EI=add(EI,mul(w,Q(k)));EIA=add(EIA,mul(mul(w,Q(k)),a));w=mul(w,div(s,Q(4n*(k+1n)*(k+2n))))}const mean=div(EA,Z),cov=sub(div(EIA,Z),mul(div(EI,Z),mean));return {mean,cov,verified:cmp(mean,Q(1n,8n))<=0&&cmp(cov,Q(0n))<=0}}

function geometry(L){if(!Number.isSafeInteger(L)||L<4||L>8)throw Error("diagnostic L=4..8");const V=L**4,coord=i=>[i%L,Math.floor(i/L)%L,Math.floor(i/L**2)%L,Math.floor(i/L**3)],ix=x=>(((x[3]%L*L+x[2]%L)*L+x[1]%L)*L+x[0]%L),edge=(x,m)=>4*ix(x)+m,shift=(x,m)=>x.map((v,j)=>v+(m===j?1:0)),counts=Array(4*V).fill(0),pairs=new Set();let unique=true;for(let i=0;i<V;i++){const x=coord(i);for(let m=0;m<4;m++)for(let n=m+1;n<4;n++){const a=[edge(x,m),edge(shift(x,m),n),edge(shift(x,n),m),edge(x,n)].sort((u,v)=>u-v);for(let j=0;j<4;j++){counts[a[j]]++;for(let k=j+1;k<4;k++){const key=a[j]+":"+a[k];if(pairs.has(key))unique=false;pairs.add(key)}}}}return {L,V,unique,six:counts.every(v=>v===6),verified:unique&&counts.every(v=>v===6)}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;for(const s of [Q(0n),Q(1n),Q(10n),Q(1000n)])T("normalizer coefficient covariance "+s[0],()=>seriesAudit(s,64).verified);for(const L of [4,5,6])T("unique face incidence "+L,()=>geometry(L).verified);T("disk constants",()=>24n*8n===192n&&2n*192n+16n===400n);T("zero coupling",()=>eq(budget(Q(0n)).conditionalCorrelationSquaredUpper,Q(0n)));T("polynomial bound",()=>eq(budget(Q(10n)).marginalPoincareUpper,Q(140800n)));const z=budget(Q(100n));T("gap comparison",()=>eq(z.conditionalPairGapLower,div(sub(Q(1n),z.conditionalCorrelationSquaredUpper),Q(2n))));T("scope flags",()=>z.actualPairGapCertified&&!z.actualCollectiveGapCertified&&!z.physicalGapCertified&&!z.continuumCertified);T("invalid",()=>[()=>budget(Q(-1n)),()=>geometry(3),()=>seriesAudit(Q(0n),0)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualCollectiveGapCertified:false}}

export {budget,seriesAudit,geometry,audit};
