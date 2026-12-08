function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function ceilLog2(n){if(typeof n!=="bigint"||n<1n)throw Error("positive integer");return BigInt((n-1n).toString(2).length)-(n===1n?1n:0n)}

function budget(beta,b,K,aE=Q(0n)){beta=nn(beta);aE=nn(aE);if(typeof b!=="bigint"||b<4n||typeof K!=="bigint"||K<1n)throw Error("b>=4,K>=1");const x=div(Q(b-2n),add(mul(Q(4n),beta),Q(2n))),d=x[0]/x[1],u=d>4096n?4096n:d,qu=beta[0]?Q(1n,2n**u):Q(0n),eps=mul(Q(32n),qu),safe=cmp(mul(Q(K),eps),Q(1n,2n))<=0,v=safe?min(Q(1n),mul(Q(128n*K),mul(qu,qu))):Q(1n),threshold=11n+ceilLog2(K)+2n*K,entrance=beta[0]===0n||d>=threshold;return {beta,b,K,aE,privateLinksPerPath:b-2n,exponentialRate:x,dyadicExponent:d,materializedExponent:u,oneLinkDensityErrorUpper:beta[0]===0n?Q(0n):d>=1n?eps:null,conditionalProductComparisonUseful:safe,coarseExteriorMaximalCorrelationSquaredUpper:v,bandObservationSquaredNormUpper:min(Q(1n),add(mul(Q(4n),min(Q(1n),aE)),mul(Q(2n),v))),finiteTorusInteractionNormEntranceSufficient:entrance,finiteTorusEntranceDyadicThreshold:threshold,interactionNormUpper:entrance?Q(1n,32n):null,uniformInSurroundingFineVolumeForFixedK:true,uniformThermodynamicRGEntranceCertified:false,physicalObservabilityCertified:false,physicalGapCertified:false,continuumCertified:false}}

function geometry(b,L){if(!Number.isSafeInteger(b)||b<4||b>8||!Number.isSafeInteger(L)||L<2||L>3)throw Error("small geometry");const side=b*L,D=4,base=(x)=>x.reduce((s,v,i)=>s+v*side**i,0),shift=(x,i,k=1)=>x.map((v,j)=>j===i?(v+k+side)%side:v),key=(x,i)=>D*base(x)+i,selected=new Set();let paths=0;for(let n=0;n<L**4;n++){let z=n,X=[];for(let i=0;i<4;i++){X.push((z%L)*b);z=Math.floor(z/L)}for(let i=0;i<4;i++){paths++;for(let k=1;k<=b-2;k++){const e=key(shift(X,i,k),i);if(selected.has(e))throw Error("duplicate private link");selected.add(e)}}}let faces=0;for(let n=0;n<side**4;n++){let z=n,x=[];for(let i=0;i<4;i++){x.push(z%side);z=Math.floor(z/side)}for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const p=[key(x,i),key(shift(x,i),j),key(shift(x,j),i),key(x,j)];if(p.filter(e=>selected.has(e)).length>1)throw Error("two private links in a face");faces++}}return {b,L,paths,privateLinks:selected.size,faces,verified:paths===4*L**4&&selected.size===paths*(b-2)}}

function densityAudit(){const p=Q(1n,8n),rho=[add(Q(1n),p),sub(Q(1n),p)],one=Q(1n),two=Q(2n);let sq=Q(0n),mean=Q(0n);for(const a of rho)for(const b of rho){const x=mul(a,b);mean=add(mean,div(x,Q(4n)));sq=add(sq,div(mul(x,x),Q(4n)))}return {verified:cmp(mean,one)===0&&cmp(sub(sq,one),sub(mul(add(one,mul(p,p)),add(one,mul(p,p))),one))===0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};for(const b of [4,5,6])T("periodic 4D independent paths "+b,()=>geometry(b,2).verified);T("product chi square",()=>densityAudit().verified);T("zero coupling",()=>budget(Q(0n),4n,10000n).coarseExteriorMaximalCorrelationSquaredUpper[0]===0n);T("finite entrance",()=>{const v=budget(Q(100n),1000000000n,100n,Q(1n,1000000000n));return v.finiteTorusInteractionNormEntranceSufficient&&cmp(v.bandObservationSquaredNormUpper,Q(1n,1000000n))<0});T("large volume not uniform",()=>!budget(Q(100n),1000000n,1000000000n).finiteTorusInteractionNormEntranceSufficient);T("short path honest",()=>!budget(Q(100n),4n,1n).conditionalProductComparisonUseful);T("log threshold",()=>ceilLog2(1n)===0n&&ceilLog2(8n)===3n&&ceilLog2(9n)===4n);T("scope flags",()=>{const v=budget(Q(1n),100000n,10n);return !v.uniformThermodynamicRGEntranceCertified&&!v.physicalObservabilityCertified&&!v.physicalGapCertified&&!v.continuumCertified});T("invalid",()=>[()=>budget(Q(-1n),4n,1n),()=>budget(Q(1n),3n,1n),()=>budget(Q(1n),4n,0n)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,physicalGapCertified:false}}

export {budget,geometry,densityAudit,audit};
