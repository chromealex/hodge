function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function budget(b,k,aE=Q(0n)){if(typeof b!=="bigint"||b<4n||b%2n||typeof k!=="bigint"||k<1n||!Array.isArray(aE)||typeof aE[0]!=="bigint"||typeof aE[1]!=="bigint"||aE[0]<0n||aE[1]<=0n)throw Error("even b>=4, k>=1, aE>=0");return {b,k,retainedSpacetimeFraction:Q(b**3n-(b-1n)**3n,b**3n),deletedSpacetimeFraction:Q((b-1n)**3n,b**3n),maxDeletedLinksPerCell:4n*b*(b-1n)**3n,centralBandSquaredErrorUpper:min(Q(1n),Q(b*aE[0],aE[1])),positiveWindowBandSquaredErrorUpper:min(Q(1n),Q(6n*b*aE[0],aE[1])),blockedSpectralComparisonErrorUpper:min(Q(1n),Q(6n,k+1n)),actualRelativePathObservabilityDerived:true,fullSpatialSliceRetained:false,uniformCoarseCorrelationBoundDerived:false,physicalGapCertified:false,continuumCertified:false}}

function geometry(b,L=2,T=2){if(!Number.isSafeInteger(b)||b<4||b>8||b%2||!Number.isSafeInteger(L)||L<2||L>2||!Number.isSafeInteger(T)||T<2||T>3)throw Error("diagnostic even b=4..8,L=2,T=2..3");const sizes=[b*L,b*L,b*L,b*T],V=sizes.reduce((a,v)=>a*v,1),h=b/2;
const mod=(x,n)=>(x%n+n)%n,shift=(x,i,k=1)=>x.map((v,j)=>j===i?mod(v+k,sizes[j]):v);
const coord=id=>sizes.map(n=>{const x=id%n;id=Math.floor(id/n);return x});
const cell=x=>x.slice(0,3).map(v=>Math.floor(v/b));
const offset=c=>c[0]%2*h;
function info(x,i){if(i===3){if(x.slice(0,3).some(v=>v%b===0))return null;const c=cell(x);return [...c,Math.floor(mod(x[3]-offset(c),sizes[3])/b)].join(",")}if(x.slice(0,3).some((v,j)=>j!==i&&v%b===0))return null;const c=cell(x);if(mod(x[3]-offset(c),b)===0)return null;return [...c,Math.floor(mod(x[3]-offset(c),sizes[3])/b)].join(",")}
let deleted=0,faces=0,byTime=Array(sizes[3]).fill(0),counts=new Map();let reflected=true;
for(let id=0;id<V;id++){const x=coord(id);for(let i=0;i<4;i++){const c=info(x,i);if(c!==null){deleted++;counts.set(c,(counts.get(c)||0)+1);if(i<3)byTime[x[3]]++}
const y=[...x];y[3]=mod(-x[3]-(i===3?1:0),sizes[3]);if((c===null)!==(info(y,i)===null))reflected=false;
for(let j=i+1;j<4;j++){const f=[info(x,i),info(shift(x,i),j),info(shift(x,j),i),info(x,j)].filter(v=>v!==null);if(new Set(f).size>1)throw Error("cross-cell hidden plaquette");faces++}}}
const spatialV=sizes[0]*sizes[1]*sizes[2],cells=L**3*T,expected=4*b*(b-1)**3;return {b,L,T,V,deleted,faces,cells,maxCell:Math.max(...counts.values()),verified:deleted*b**3===4*V*(b-1)**3&&counts.size===cells&&[...counts.values()].every(n=>n===expected)&&byTime.every(n=>n>0&&n<3*spatialV)&&reflected}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};for(const b of [4,6,8])T("shifted periodic cell geometry and reflection "+b,()=>geometry(b).verified);T("retained fraction",()=>cmp(budget(8n,1n).retainedSpacetimeFraction,Q(169n,512n))===0);T("large block",()=>cmp(budget(1024n,1000n,Q(1n,1000000000n)).retainedSpacetimeFraction,Q(3n,1024n))<0);T("band error",()=>cmp(budget(32n,10n,Q(1n,10000n)).positiveWindowBandSquaredErrorUpper,Q(192n,10000n))===0);T("spectral comparison",()=>cmp(budget(32n,999n).blockedSpectralComparisonErrorUpper,Q(6n,1000n))===0);T("honest flags",()=>{const v=budget(8n,1n);return v.actualRelativePathObservabilityDerived&&!v.fullSpatialSliceRetained&&!v.uniformCoarseCorrelationBoundDerived&&!v.physicalGapCertified&&!v.continuumCertified});T("invalid",()=>[()=>budget(3n,1n),()=>budget(8n,0n),()=>budget(8n,1n,Q(-1n))].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,physicalGapCertified:false,independentReviewCompleted:false}}

export {budget,geometry,audit};
