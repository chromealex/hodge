function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function sq(x){return mul(x,x)}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function max(x,y){return cmp(x,y)>=0?x:y}

function gMajorant(t){t=nn(t);const o=Q(1n),x=mul(Q(128n,3n),t);if(cmp(x,o)>=0)throw Error("x<1");return div(Q(32n,9n),mul(sq(sub(o,x)),sub(o,x)))}

function constants(){const t=Q(1n,1000000n),r=Q(1n,1000n),o=Q(1n),gAtR=gMajorant(r),gAt2t=gMajorant(mul(Q(2n),t)),J=div(o,sub(o,mul(Q(4n),t))),Jweighted=div(o,sub(o,mul(Q(8n),t))),metricWeightedRatio=div(Q(16n),sub(o,mul(Q(16n),t))),derivativeError=add(mul(Q(2n*5016n),sq(J)),mul(Q(40n),add(J,o))),quadratic=div(derivativeError,Q(2n)),relative=sub(sub(Q(3n,4n),mul(Q(11n),t)),mul(Q(12000n),sq(t)));return {gAtR,gAt2t,J,Jweighted,metricWeightedRatio,derivativeError,quadratic,relative,verified:cmp(gAtR,Q(5n))<0&&cmp(gAt2t,Q(4n))<0&&cmp(div(Q(4n),sub(o,mul(Q(4n),t))),Q(5n))<0&&cmp(metricWeightedRatio,Q(17n))<0&&cmp(quadratic,Q(12000n))<0&&cmp(relative,Q(1n,2n))>0&&cmp(Q(4n*4n*96n,81n),Q(25n))<0&&81n+36000n<36100n&&11n*3n>0n}}

function budget(L,area,t,kappa=Q(1n)){if(typeof L!=="bigint"||L<5n||typeof area!=="bigint"||area<25n)throw Error("L>=5, area>=25");t=nn(t);kappa=nn(kappa);if(!kappa[0]||cmp(t,Q(1n,1000000n))>0)throw Error("positive kappa, t<=1e-6");const t2=sq(t),bg=mul(Q(36100n*L),t2),up=mul(Q(36000n*L),t2),base=Q(3n*L),alpha=sub(sub(Q(3n,4n),mul(Q(11n),t)),mul(Q(12000n),t2)),gap=max(Q(0n),sub(Q(3n),mul(Q(72100n*L),t2))),physical=mul(Q(2n),kappa);return {L,area,t,kappa,rank:area,metricDeviationWeightedUpper:mul(Q(17n),t),metricQuadraticRemainderUpper:mul(Q(12000n),t2),relativeFreeExcessLower:alpha,sectorEnergyLower:sub(base,bg),lowestBandUpper:add(base,up),nextEigenvalueLower:sub(add(base,Q(3n)),bg),dimensionlessBandSeparationLower:gap,physicalBandSeparationLower:div(gap,physical),isolatedRankCertified:cmp(gap,Q(0n))>0,scope:"actual finite spatial continuous-time vacuum-relative Hamiltonian, odd sector; sufficient L^-1/2 real separation criterion",fixedCouplingLengthUniformGap:false,weakCouplingMassGapEstablished:false}}

function flagAudit(L,N,flagged){if([L,N,flagged].some(x=>typeof x!=="bigint"||x<0n)||3n*flagged>N)throw Error("3 flags<=N");const C=3n*L+N,dirty=8n*N+48n*flagged;return {C,dirty,upper:24n*N,verified:dirty<=24n*N}}

function cleanParityAudit(){const clean=[0,1,2,4,8];let cases=0,ok=true;for(const m of clean){cases++;ok&&=!clean.includes(m^15)}return {cases,verified:ok}}

function matrixAudit(){// A rational Jacobian for a two-coordinate shear: inverse metric is positive and the linear coefficient is - (B+B^T).
const t=Q(1n,100n),J=[[Q(1n),t],[Q(0n),Q(1n)]],K=[[Q(1n),Q(-1n,100n)],[Q(0n),Q(1n)]],I=[[Q(1n),Q(0n)],[Q(0n),Q(1n)]],tr=M=>M[0].map((_,j)=>M.map(r=>r[j])),prod=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>add(s,mul(x,B[k][j])),Q(0n)))),M=prod(K,tr(K)),det=sub(mul(M[0][0],M[1][1]),mul(M[0][1],M[1][0]));return {M,det,verified:prod(J,K).every((r,i)=>r.every((x,j)=>cmp(x,I[i][j])===0))&&cmp(det,Q(1n))===0&&cmp(M[0][1],Q(-1n,100n))===0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,t=Q(1n,1000000n),z=Q(0n),o=Q(1n),b=budget(64n,30n,t);T("constants",()=>constants().verified);T("transport source",()=>eq(gMajorant(z),Q(32n,9n)));T("free rank",()=>b.rank===30n);T("free lower",()=>eq(budget(64n,30n,z).sectorEnergyLower,Q(192n)));T("free gap conservative",()=>eq(budget(64n,30n,z).dimensionlessBandSeparationLower,Q(3n)));T("center subtraction",()=>eq(b.sectorEnergyLower,sub(Q(192n),Q(36100n*64n,10n**12n))));T("gap",()=>eq(b.dimensionlessBandSeparationLower,sub(Q(3n),Q(72100n*64n,10n**12n))));T("area uniform",()=>eq(b.dimensionlessBandSeparationLower,budget(64n,100000000n,t).dimensionlessBandSeparationLower));T("physical units",()=>eq(budget(64n,30n,t,Q(2n)).physicalBandSeparationLower,div(b.dimensionlessBandSeparationLower,Q(4n))));T("large L",()=>!budget(10n**10n,25n,t).isolatedRankCertified);T("quadratic loss",()=>eq(sub(Q(3n),b.dimensionlessBandSeparationLower),mul(Q(4n),sub(Q(3n),budget(64n,30n,Q(1n,2000000n)).dimensionlessBandSeparationLower))));T("flags",()=>[0n,3n,6n,30n].every(N=>flagAudit(64n,N,N/3n).verified));T("clean parity",()=>cleanParityAudit().verified);T("metric matrix",()=>matrixAudit().verified);T("scope flags",()=>!b.fixedCouplingLengthUniformGap&&!b.weakCouplingMassGapEstablished);T("invalid",()=>[()=>budget(4n,25n,z),()=>budget(64n,24n,z),()=>budget(64n,30n,Q(1n,1000n)),()=>budget(64n,30n,z,z),()=>flagAudit(64n,1n,1n)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {gMajorant,constants,budget,flagAudit,cleanParityAudit,matrixAudit,audit};
