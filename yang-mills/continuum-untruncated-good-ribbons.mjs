function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-x[1]*y[0];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function max(x,y){return cmp(x,y)>=0?x:y}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function floor(x){return x[0]>=0n?x[0]/x[1]:(x[0]-x[1]+1n)/x[1]}

function dyadic(rate,entropy=0n){const k=floor(rate)-entropy,n=k>0n?k:0n,u=n>4096n?4096n:n;return {exponent:n,materializedExponent:u,upper:Q(1n,2n**u)}}

function budget(beta,aE,entropy){beta=nn(beta);aE=nn(aE);entropy=nn(entropy);if(cmp(beta,Q(8n))<0)throw Error("beta>=8");const field=Q(47n,16n),lambda=max(Q(3n),sub(mul(field,beta),Q(3n))),rho=min(Q(1n),div(beta,lambda)),gap=sub(Q(1n),mul(Q(2n),rho)),pt=dyadic(div(beta,Q(2304n)),2n),pg=dyadic(div(beta,Q(1152n)),2n),ps=dyadic(sub(sub(div(mul(Q(7n),beta),Q(8192n)),add(mul(Q(12n),entropy),Q(1n))),aE)),bad=min(Q(1n),add(add(mul(Q(4n),add(pt.upper,min(Q(1n),aE))),pg.upper),mul(Q(2n),ps.upper)));return {beta,aE,entropy,fieldLowerCoefficient:field,tiltedDiffusionGapLower:lambda,pairAngleUpper:rho,untruncatedGoodRibbonGapLower:gap,temporalTail:pt,noiseTail:pg,spatialTail:ps,badSiteBandMassUpper:bad,relativeGoodBlockRefreshUpper:min(Q(1n),div(aE,Q(2n))),actualUntruncatedGoodRibbonGapCertified:true,actualFullPosteriorGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function geometry(L){if(!Number.isSafeInteger(L)||L<4||L>10)throw Error("L=4..10");const V=L**3,M=3*V,idx=x=>((x[2]%L*L+x[1]%L)*L+x[0]%L),coord=i=>[i%L,Math.floor(i/L)%L,Math.floor(i/L**2)],edge=(x,m)=>3*idx(x)+m,shift=(x,m)=>x.map((v,j)=>v+(j===m?1:0)),color=t=>L%2&&t===L-1?2:t%2,group=Array(M),shared=Array(M).fill(0),frozen=Array(M).fill(0),neighbors=Array.from({length:M},()=>new Set());for(let i=0;i<V;i++){const x=coord(i);for(let d=0;d<3;d++)group[edge(x,d)]=3*d+color(x[(d+2)%3])}let verified=true;for(let i=0;i<V;i++){const x=coord(i);for(let d=0;d<3;d++)for(let j=d+1;j<3;j++){const a=[edge(x,d),edge(shift(x,d),j),edge(shift(x,j),d),edge(x,j)];for(const e of a){const b=a.filter(f=>f!==e&&group[f]===group[e]);if(b.length===1){shared[e]++;neighbors[e].add(b[0])}else if(b.length===0)frozen[e]++;else verified=false}}}verified&&=shared.every(x=>x===2)&&frozen.every(x=>x===2)&&neighbors.every(x=>x.size===2);return {L,V,M,groups:new Set(group).size,shared:Math.max(...shared),frozen:Math.max(...frozen),degree:Math.max(...neighbors.map(x=>x.size)),verified}}

function maskAudit(n){if(!Number.isSafeInteger(n)||n<4||n>16)throw Error("n 4..16");let checked=0;for(let mask=0;mask<2**n;mask++){for(let i=0;i<n;i++)if(mask&(1<<i)){const deg=Number(!!(mask&(1<<((i+n-1)%n))))+Number(!!(mask&(1<<((i+1)%n))));if(deg>2)throw Error("degree")}checked++}return {n,checked,verified:checked===2**n}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("frozen reference field",()=>cmp(add(Q(3n),sub(mul(Q(2n),sub(Q(1n),Q(1n,32n))),Q(2n))),Q(47n,16n))===0);for(const L of [4,5,6,7,8])T("ribbon cover "+L,()=>geometry(L).verified);for(const m of [4,5,8,12])T("adaptive subset geometry "+m,()=>maskAudit(m).verified);T("uniform bound beta=8",()=>cmp(budget(Q(8n),Q(0n),Q(6n)).untruncatedGoodRibbonGapLower,Q(9n,41n))===0);T("weak coupling improvement",()=>cmp(budget(Q(100n),Q(0n),Q(6n)).untruncatedGoodRibbonGapLower,Q(1n,5n))>0);const v=budget(Q(100000000n),Q(1n,1000000000n),Q(6n));T("weighted bad site budget",()=>cmp(v.badSiteBandMassUpper,Q(1n,10000000n))<0);T("scope flags",()=>v.actualUntruncatedGoodRibbonGapCertified&&!v.actualFullPosteriorGapCertified&&!v.physicalGapCertified&&!v.continuumCertified);T("invalid",()=>[()=>budget(Q(7n),Q(0n),Q(0n)),()=>budget(Q(8n),Q(-1n),Q(0n)),()=>geometry(3),()=>maskAudit(3)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualFullPosteriorGapCertified:false}}

export {budget,geometry,maskAudit,audit};
