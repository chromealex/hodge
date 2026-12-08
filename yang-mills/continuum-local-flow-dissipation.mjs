function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function min(a,b){return cmp(a,b)<=0?a:b}

function ceil(x){return (x[0]+x[1]-1n)/x[1]}

function budget(R,T,defect,eta=Q(1n)){if(typeof R!=="bigint"||R<1n)throw Error("integer R>=1");T=nn(T);defect=nn(defect);eta=nn(eta);if(!T[0]||!eta[0]||cmp(defect,Q(2n))>0)throw Error("T, eta positive and defect<=2");const exponent=div(mul(Q(32n),T),Q(R*R)),k=ceil(exponent);const multiplier=k<=4096n?Q(3n**k):null;const deterministic=multiplier?min(Q(16n),div(mul(Q(4n),multiplier),T)):Q(16n);const vacuum=min(Q(16n),div(defect,T));return {R,T,defect,eta,exponent,exponentCeil:k,multiplier,allFieldTimeAverageForceUpper:deterministic,translationInvariantVacuumTimeAverageUpper:vacuum,vacuumRandomTimeProbabilityUpper:min(Q(1n),div(vacuum,eta)),scope:"actual finite Wilson spatial gradient flow; time-averaged force, not curvature decay or physical spectrum",actualDefectInputVerified:false,posteriorCertified:false,physicalGapCertified:false,continuumCertified:false}}

function fluxBudget(b){if(typeof b!=="bigint"||b<2n)throw Error("b>=2");return {b,phaseDenominator:b*b,plaquetteDefectUpper:Q(20n,b**4n),coarseMeanNorm:Q(0n),stationaryForceNorm:Q(0n),scope:"exact classical configuration, not typical Wilson probability",physicalGapCertified:false}}

function fluxAudit(b,mx=2,my=2){if(!Number.isSafeInteger(b)||b<2||b>64||!Number.isSafeInteger(mx)||!Number.isSafeInteger(my)||mx<2||my<2||mx>5||my>5)throw Error("small compatible rectangle");const Lx=b*mx,Ly=b*my,n=b*b,mod=x=>(x%n+n)%n;const Ux=(x,y)=>mod(y),Uy=(x,y)=>y===Ly-1?mod(-Ly*x):0;let all=true;const counts=new Map();for(let x=0;x<Lx;x++)for(let y=0;y<Ly;y++){const p=mod(Ux(x,y)+Uy((x+1)%Lx,y)-Ux(x,(y+1)%Ly)-Uy(x,y));all&&=p===n-1;counts.set(p,(counts.get(p)||0)+1)}const phases=Array(b).fill(0);for(let y=0;y<b;y++)for(let x=0;x<b;x++)for(let z=0;z<b;z++){const phase=mod(b*y);if(phase%b!==0)throw Error("bad root");phases[phase/b]++}return {b,Lx,Ly,allPlaquettesConstant:all,counts:[...counts.entries()],rootMultiplicities:phases,verified:all&&phases.every(v=>v===b*b)&&Lx*Ly%n===0}}

function weightCoefficient(){return {faceEdges:4,linkFaces:4,chordSquareBound:2,ratioSquareBound:2,young:Q(1n,2n),coefficient:Q(32n),verified:4n*4n*2n*2n/2n===32n}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;T("weight coefficient",()=>weightCoefficient().verified);T("cosh series bound",()=>{let x=Q(0n),fact=1n;for(let i=1n;i<=12n;i++){fact*=i;if(i%2n===0n)x=add(x,Q(1n,fact))}return cmp(add(x,Q(1n,1000000000n)),Q(1n))<0});for(const [b,x,y] of [[2,2,2],[3,2,3],[8,2,2],[12,3,4],[32,2,3]])T("periodic flux and roots "+b,()=>fluxAudit(b,x,y).verified);T("flux pi bound",()=>2n*22n*22n<20n*7n*7n);T("curvature scaling",()=>eq(fluxBudget(8n).plaquetteDefectUpper,mul(Q(16n),fluxBudget(16n).plaquetteDefectUpper)));const v=budget(32n,Q(32n),Q(1n,100n),Q(1n,100n));T("diffusion budget",()=>eq(v.exponent,Q(1n))&&eq(v.multiplier,Q(3n))&&eq(v.allFieldTimeAverageForceUpper,Q(3n,8n)));T("vacuum budget",()=>eq(v.translationInvariantVacuumTimeAverageUpper,Q(1n,3200n))&&eq(v.vacuumRandomTimeProbabilityUpper,Q(1n,32n)));T("growing physical time",()=>cmp(budget(100000n,Q(100000n**2n,32n),Q(1n,100n)).allFieldTimeAverageForceUpper,Q(1n,1000000n))<0);T("scope flags",()=>!v.actualDefectInputVerified&&!v.posteriorCertified&&!v.physicalGapCertified&&!v.continuumCertified);T("invalid",()=>[()=>budget(0n,Q(1n),Q(0n)),()=>budget(1n,Q(0n),Q(0n)),()=>budget(1n,Q(1n),Q(3n)),()=>fluxAudit(1)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,fluxBudget,fluxAudit,weightCoefficient,audit};
