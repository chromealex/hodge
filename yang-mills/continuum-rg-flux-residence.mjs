function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||b===0n)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function ceilLog2(n){if(typeof n!=="bigint"||n<1n)throw Error("positive");return n===1n?0n:BigInt((n-1n).toString(2).length)}

function budget(b,L,beta,r,T){beta=nn(beta);r=nn(r);T=nn(T);if(typeof b!=="bigint"||b<32n||b%2n||!Array.isArray(L)||L.length!==3||L.some(x=>typeof x!=="bigint"||x<2n*b||x%b)||!r[0]||cmp(r,Q(1n,1000n*b*b))>0)throw Error("even b>=32, compatible periods >=2b, 0<r<=1/(1000 b²)");const V=L.reduce((x,y)=>x*y,1n),M=3n*V,D=3n*M,k=L[1]/b-1n,kappa=Q(3n,4n*b*b),gap=div(kappa,Q(4n*(D+1n))),epsilon=div(gap,Q(8n)),rate=div(kappa,Q(8n)),exponent=mul(mul(Q(k),rate),T);
const d=add(Q(1n),mul(Q(6n),beta)),density=mul(Q(16n),mul(d,d)),g=div(Q(4n*M),r),gcap=mul(Q(8n),mul(mul(g,g),g)),box=mul(Q(4n),r);
const logUpper=x=>cmp(x,Q(1n))<=0?0n:ceilLog2((x[0]+x[1]-1n)/x[1]);const pref=V*logUpper(gcap)+M*logUpper(density)+D*logUpper(box);const e=exponent[0]/exponent[1]-pref,mat=e>4096n?4096n:e>0n?e:0n;return {b,L,beta,r,T,V,M,D,negativeModesLower:k,negativeHessianMagnitudeLower:kappa,spectralGapCutLower:gap,requiredChartDerivativeErrorUpper:epsilon,residenceExponentLower:exponent,prefactorDyadicExponentUpper:pref,conditionalResidenceUpperIfChartVerified:Q(1n,2n**mat),chartRadiusVerified:false,actualUniformPhysicalScaleResidenceCertified:false,physicalGapCertified:false,continuumCertified:false}}

function strips(b,ny){if(!Number.isSafeInteger(b)||b<4||b%2||!Number.isSafeInteger(ny)||ny<2*b||ny%b)throw Error("geometry");const rows=new Map();for(let j=1;j<ny/b;j++)for(let y=j*b-b/2+1;y<j*b+b/2;y++){if(rows.has(y)||y<=0||y>=ny-1)throw Error("support");rows.set(y,j)}let checked=0;for(let y=0;y<ny;y++){const a=rows.get(y),c=rows.get((y+1)%ny);if(a&&c&&a!==c)throw Error("cross strip plaquette");checked++}return {negativeModes:ny/b-1,checked,verified:checked===ny}}

function splitAudit(){const k=Q(1n),vals=[Q(-2n),Q(1n,4n),Q(3n,10n),Q(9n,20n),Q(1n,2n),Q(1n),Q(2n)];const points=[Q(1n,4n),...vals.filter(v=>cmp(v,Q(1n,4n))>0&&cmp(v,Q(1n,2n))<0),Q(1n,2n)];let gap=Q(0n),cut=Q(0n);for(let i=1;i<points.length;i++){const d=sub(points[i],points[i-1]);if(cmp(d,gap)>0){gap=d;cut=div(add(points[i],points[i-1]),Q(2n))}}const lo=vals.filter(x=>cmp(x,cut)<0).at(-1),hi=vals.find(x=>cmp(x,cut)>0);return {gap,cut,verified:cmp(gap,div(k,Q(4n*BigInt(vals.length+1))))>=0&&cmp(sub(hi,lo),gap)>=0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};for(const [b,y] of [[32,64],[32,96],[34,136],[64,512]])T("disjoint strip supports "+b+","+y,()=>strips(b,y).verified);T("spectral cut finite model",()=>splitAudit().verified);T("diffusive rate",()=>{const v=budget(32n,[64n,96n,64n],Q(8n),Q(1n,10000000n),Q(1024n));return cmp(v.residenceExponentLower,Q(3n,16n))===0&&v.negativeModesLower===2n});T("large prefactor honest",()=>budget(32n,[64n,64n,64n],Q(8n),Q(1n,10000000n),Q(1024n)).conditionalResidenceUpperIfChartVerified[1]===1n);T("eventual decay symbolic",()=>budget(32n,[64n,64n,64n],Q(8n),Q(1n,10000000n),Q(10n**20n)).conditionalResidenceUpperIfChartVerified[1]>1n);T("scope flags",()=>{const v=budget(32n,[64n,64n,64n],Q(8n),Q(1n,10000000n),Q(0n));return !v.chartRadiusVerified&&!v.actualUniformPhysicalScaleResidenceCertified&&!v.physicalGapCertified&&!v.continuumCertified});T("invalid",()=>[()=>budget(30n,[60n,60n,60n],Q(8n),Q(1n,10000000n),Q(0n)),()=>budget(32n,[64n,64n,65n],Q(8n),Q(1n,10000000n),Q(0n)),()=>budget(32n,[64n,64n,64n],Q(8n),Q(1n),Q(0n))].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,physicalGapCertified:false,independentReviewCompleted:false}}

export {budget,strips,splitAudit,audit};
