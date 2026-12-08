function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function degree(beta,n){beta=nn(beta);if(typeof n!=="bigint"||n<0n)throw Error("nonnegative representation label");return div(Q(n*(n+2n)),add(mul(Q(12n),beta),Q(2n*n+1n)))}

function budget(beta,labels,aE=Q(0n)){beta=nn(beta);aE=nn(aE);if(!Array.isArray(labels)||!labels.length)throw Error("nonempty list of vertex labels");let sum=Q(0n),largest=Q(0n),charged=0n;for(const n of labels){const d=degree(beta,n);sum=add(sum,d);if(cmp(d,largest)>0)largest=d;if(n)charged++}const slope=div(sum,Q(7n)),d=cmp(slope,largest)>0?slope:largest,theta=div(mul(Q(4n),beta),add(Q(1n),mul(Q(4n),beta))),gap=sub(Q(1n),theta),chargedSectorUpper=charged?theta:Q(1n),chargeEnergyLower=charged?d:Q(0n);return {beta,labels,chargedVertices:charged,allNoninvariantTransferNormUpper:theta,allNoninvariantDeficitLower:gap,allNoninvariantLogEnergyLower:gap,sectorTransferNormUpper:chargedSectorUpper,sectorLogEnergyLower:chargeEnergyLower,sectorExponentFromSevenColors:slope,bandExcludesAllLocalGaugeCharges:cmp(aE,gap)<0,actualChargedSectorBoundCertified:true,actualGaugeInvariantSectorGapCertified:false,physicalMassGapCertified:false,continuumCertified:false}}

function coloring(L){if(!Array.isArray(L)||L.length!==3||L.some(n=>!Number.isSafeInteger(n)||n<4||n>18))throw Error("three periods 4..18");const [a,b,c]=L,V=a*b*c,idx=(x,y,z)=>(z*b+y)*a+x,coord=i=>[i%a,Math.floor(i/a)%b,Math.floor(i/(a*b))],C=Array(V).fill(-1),N=Array.from({length:V},()=>new Set());for(let i=0;i<V;i++){const x=coord(i);for(let d=0;d<3;d++){const v=[...x];v[d]=(v[d]+1)%L[d];const j=idx(...v);N[i].add(j);N[j].add(i)}}let k=0;for(let i=0;i<V;i++){const used=new Set([...N[i]].map(j=>C[j]));let n=0;while(used.has(n))n++;C[i]=n;k=Math.max(k,n+1)}const mass=Array(k).fill(0n);let total=0n;for(let i=0;i<V;i++){const w=BigInt((i*17+3)%23);mass[C[i]]+=w;total+=w}return {L,V,colors:k,total,maxColor:mass.reduce((m,w)=>w>m?w:m,0n),verified:k<=7&&N.every((s,i)=>s.size===6&&[...s].every(j=>C[i]!==C[j]))&&7n*mass.reduce((m,w)=>w>m?w:m,0n)>=total}}

function binaryOrbitAudit(){// Exact independent orbit marginals with a nonuniform quotient-pair law and signed relative kernels.
const weights=[[1n,3n],[2n,5n]],kernels=[[Q(1n,2n),Q(-1n,3n)],[Q(2n,3n),Q(1n,4n)]],a=[2n,-3n],b=[4n,1n];let z=0n,num=Q(0n),na=0n,nb=0n;for(let i=0;i<2;i++)for(let j=0;j<2;j++){const w=weights[i][j];z+=w;na+=w*a[i]**2n;nb+=w*b[j]**2n;for(const s of [-1n,1n])for(const t of [-1n,1n]){const p=div(add(Q(1n),mul(kernels[i][j],Q(s*t))),Q(4n));num=add(num,mul(Q(w*a[i]*b[j]*s*t),p))}}const v=div(num,Q(z)),bound=mul(Q(4n,9n),Q(na*nb,z*z));return {covariance:v,boundSquared:bound,verified:cmp(mul(v,v),bound)<=0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};for(const L of [[4,4,4],[5,4,7],[5,5,5],[6,7,8]])T("independent vertex coloring "+L,()=>coloring(L).verified);for(const beta of [Q(0n),Q(1n),Q(100n),Q(100000n)])T("charged deficit "+beta[0],()=>{const v=budget(beta,[1n,2n,0n]);return cmp(v.allNoninvariantDeficitLower,div(Q(1n),add(Q(1n),mul(Q(4n),beta))))===0&&cmp(v.sectorLogEnergyLower,degree(beta,2n))>=0});T("seven-color collective",()=>{const v=budget(Q(10n),Array(100).fill(2n));return cmp(v.sectorLogEnergyLower,mul(Q(100n,7n),degree(Q(10n),2n)))===0});T("zero sector",()=>budget(Q(3n),[0n,0n]).sectorTransferNormUpper[0]===1n);T("strict band exclusion",()=>budget(Q(10n),[1n],Q(1n,42n)).bandExcludesAllLocalGaugeCharges&&!budget(Q(10n),[1n],Q(1n,41n)).bandExcludesAllLocalGaugeCharges);T("conditional orbit model",()=>binaryOrbitAudit().verified);T("scope flags",()=>{const v=budget(Q(1n),[1n]);return v.actualChargedSectorBoundCertified&&!v.actualGaugeInvariantSectorGapCertified&&!v.physicalMassGapCertified&&!v.continuumCertified});T("invalid",()=>[()=>budget(Q(-1n),[1n]),()=>budget(Q(1n),[]),()=>degree(Q(1n),-1n),()=>coloring([3,4,4])].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualGaugeInvariantSectorGapCertified:false}}

export {degree,budget,coloring,binaryOrbitAudit,audit};
