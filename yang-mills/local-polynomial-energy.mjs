function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||b===0n)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function pow(x,n){return Q(x[0]**BigInt(n),x[1]**BigInt(n))}

function degreeCheck(d){if(!Number.isSafeInteger(d)||d<0||d>12)throw Error("implemented degree 0..12");return d}

function gramBound(d){degreeCheck(d);const n=2*d+1,G=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>(i+j)%2?Q(0n):Q(2n,BigInt(i+j+1))));let trace=Q(0n),det=Q(1n);for(let i=0;i<n;i++)trace=add(trace,G[i][i]);for(let i=0;i<n;i++){const pivot=G[i][i];if(pivot[0]<=0n)throw Error("Gram SPD");det=mul(det,pivot);for(let j=i+1;j<n;j++){const a=div(G[j][i],pivot);for(let k=i+1;k<n;k++)G[j][k]=sub(G[j][k],mul(a,G[i][k]));G[j][i]=Q(0n)}}return {n,trace,det,lambdaLower:div(det,pow(trace,n-1))}}

function oneLinkBound(beta,d){beta=rat(beta);if(beta[0]<0n)throw Error("beta >= 0");degreeCheck(d);const h=add(Q(1n),mul(Q(6n),beta));let j=2n;while((1n<<(2n*j))*h[1]<16n*h[0])j++;const r=Q(1n,1n<<j),g=gramBound(d),N=BigInt(g.n)**3n;const kappa=div(mul(pow(r,4*d+3),pow(g.lambdaLower,3)),Q(64n*4n**BigInt(d)*N));return {beta,d,capRadius:r,capDyadicExponent:j,gram:g,kappa}}

function relativeEnergyBound(beta,d,k,p){if(!Number.isSafeInteger(k)||k<0||k>10000)throw Error("implemented neighborhood 0..10000");p=rat(p);if(p[0]<0n||cmp(p,Q(1n))>0)throw Error("0 <= p <= 1");const a=oneLinkBound(beta,d),den=pow(a.kappa,k+1),raw=div(mul(Q(4n),p),den),eta=cmp(raw,Q(1n))<0?raw:Q(1n);return {...a,k,p,energyLowerPerHaarCenteredSupSquared:div(den,Q(4n)),relativeExceptionalEnergyUpper:eta,localPolynomialGradientOnly:true,fullYangMillsGapCertified:false}}

function weightedBudget(beta,d,k,p,rho,row){rho=rat(rho);row=rat(row);if(rho[0]<0n||cmp(rho,Q(1n))>0||row[0]<0n)throw Error("rho in [0,1], row >= 0");const a=relativeEnergyBound(beta,d,k,p);return {...a,rho,row,relativeWeightedExceptionalPenaltyUpper:mul(mul(sub(Q(1n),rho),row),a.relativeExceptionalEnergyUpper)}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,z=Q(0n),o=Q(1n),b=Q(100n);T("constant Gram",()=>eq(gramBound(0).lambdaLower,Q(2n)));T("degree one determinant",()=>eq(gramBound(1).det,Q(32n,135n)));T("degree one trace",()=>eq(gramBound(1).trace,Q(46n,15n)));T("degree two positive",()=>gramBound(2).lambdaLower[0]>0n);T("zero beta cap",()=>eq(oneLinkBound(z,1).capRadius,Q(1n,4n)));T("dyadic cap safety and minimality",()=>{const a=oneLinkBound(b,1),h=Q(601n),v=mul(Q(16n),mul(h,pow(a.capRadius,2)));return cmp(v,o)<=0&&cmp(mul(Q(4n),v),o)>0});T("kappa positive and bounded",()=>{const a=oneLinkBound(b,2);return a.kappa[0]>0n&&cmp(a.kappa,o)<0});T("zero tail",()=>eq(relativeEnergyBound(b,1,2,z).relativeExceptionalEnergyUpper,z));T("trivial probability",()=>eq(relativeEnergyBound(b,1,2,o).relativeExceptionalEnergyUpper,o));T("relative bound nontrivial",()=>{const a=relativeEnergyBound(b,1,2,Q(1n,1n<<4096n));return cmp(a.relativeExceptionalEnergyUpper,Q(1n,2n))<0&&!a.fullYangMillsGapCertified});T("exact half certificate",()=>{const a=oneLinkBound(b,1),p=div(pow(a.kappa,3),Q(8n));return eq(relativeEnergyBound(b,1,2,p).relativeExceptionalEnergyUpper,Q(1n,2n))});T("extra neighborhood costs kappa",()=>{const a=relativeEnergyBound(b,1,2,z),c=relativeEnergyBound(b,1,3,z);return eq(c.energyLowerPerHaarCenteredSupSquared,mul(a.energyLowerPerHaarCenteredSupSquared,a.kappa))});T("weighted penalty",()=>{const a=oneLinkBound(b,1),p=div(pow(a.kappa,3),Q(8n));return eq(weightedBudget(b,1,2,p,Q(1n,4n),Q(2n)).relativeWeightedExceptionalPenaltyUpper,Q(3n,4n))});T("zero weighted penalty",()=>eq(weightedBudget(b,1,2,o,o,Q(2n)).relativeWeightedExceptionalPenaltyUpper,z));T("beta monotonic",()=>cmp(oneLinkBound(Q(1000n),1).kappa,oneLinkBound(b,1).kappa)<=0);T("input validation",()=>[()=>oneLinkBound(Q(-1n),1),()=>gramBound(13),()=>relativeEnergyBound(b,1,-1,o),()=>relativeEnergyBound(b,1,1,Q(2n)),()=>weightedBudget(b,1,1,o,Q(2n),o)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export { gramBound, oneLinkBound, relativeEnergyBound, weightedBudget, audit };
