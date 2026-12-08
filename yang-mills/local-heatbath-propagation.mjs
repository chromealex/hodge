function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||b===0n)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair");return Q(...x)}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function pow(x,n){return Q(x[0]**BigInt(n),x[1]**BigInt(n))}

function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative rational");return x}

function count(x,lo=1n){if(typeof x!=="bigint"||x<lo)throw Error("count");return x}

function ceil(x){x=nn(x);return (x[0]+x[1]-1n)/x[1]}

function cap(x){return cmp(x,Q(1n))>=0?Q(1n):x}

function exp2Cap(x,bits){x=nn(x);count(bits,0n);if(!x[0])return x;if(cmp(x,Q(1n))>=0||bits>=BigInt(x[1].toString(2).length))return Q(1n);return cap(Q(x[0]<<bits,x[1]))}

function relativeBudget(kappa,p,s,t,delta=18n){kappa=nn(kappa);p=nn(p);t=nn(t);count(s);count(delta,0n);if(!kappa[0]||cmp(kappa,Q(1n))>0||cmp(p,Q(1n))>0||s>10000n)throw Error("0<kappa<=1, 0<=p<=1, implemented support <=10000");const lower=div(pow(kappa,s),Q(4n*s*s)),raw=div(mul(Q(s),p),lower),timeAmplificationBits=ceil(mul(Q(2n*(delta+2n*s)),t));return {kappa,p,s,t,delta,initialEnergyLowerPerMidrangeSupSquared:lower,timeAmplificationBits,relativeExceptionalEnergyUpper:exp2Cap(raw,timeAmplificationBits),scope:"one evolved bounded-support polynomial seed, not all spectral vectors",fullYangMillsGapCertified:false}}

function weightedBudget(kappa,p,s,t,rho,row,delta=18n){rho=nn(rho);row=nn(row);if(cmp(rho,Q(1n))>0)throw Error("rho<=1");const a=relativeBudget(kappa,p,s,t,delta);return {...a,rho,row,relativeWeightedCorrectionUpper:mul(mul(sub(Q(1n),rho),row),a.relativeExceptionalEnergyUpper)}}

function factorial(n){count(n,0n);if(n>10000n)throw Error("implemented radius <=10000");let f=1n;for(let i=2n;i<=n;i++)f*=i;return f}

function pathTerm(x,n){return div(pow(nn(x),count(n,0n)),Q(factorial(n)))}

function spatialBudget(s,t,r,delta=18n){count(s);t=nn(t);count(r,0n);count(delta,0n);if(r>9998n)throw Error("implemented radius <=9998");const x=mul(Q(delta),t),prefix=cap(mul(Q(s),pathTerm(x,r+1n))),n=r+2n,ratio=div(x,Q(n+1n)),ball=4n*s*(2n*r+3n)**4n;let tail=null,energy=null;if(cmp(ratio,Q(1n))<0){tail=div(pathTerm(x,n),sub(Q(1n),ratio));energy=add(mul(Q(4n*ball),pow(prefix,2n)),mul(Q(s),tail))}return {s,t,r,delta,haloLinkCountUpper:ball,exitProbabilityUpper:prefix,outsidePathTailUpper:tail,l2ErrorPerMidrangeSupUpper:mul(Q(2n),prefix),energyNormErrorSquaredPerMidrangeSupSquaredUpper:energy,tailCertified:tail!==null,scope:"actual local-clock truncation with one dependency halo; no eigenvector approximation claim"}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n),h=Q(1n,2n);T("zero time energy lower",()=>eq(relativeBudget(h,z,2n,z).initialEnergyLowerPerMidrangeSupSquared,Q(1n,64n)));T("zero probability",()=>eq(relativeBudget(h,z,2n,Q(1000000000n)).relativeExceptionalEnergyUpper,z));T("saturation",()=>eq(relativeBudget(h,o,2n,z).relativeExceptionalEnergyUpper,o));T("nontrivial zero time",()=>eq(relativeBudget(h,Q(1n,256n),2n,z).relativeExceptionalEnergyUpper,h));T("time factor",()=>relativeBudget(h,z,2n,Q(1n,4n)).timeAmplificationBits===11n);T("exact small evolved bound",()=>eq(relativeBudget(h,Q(1n,1n<<20n),2n,Q(1n,4n)).relativeExceptionalEnergyUpper,Q(1n,4n)));T("large time safe saturation",()=>eq(relativeBudget(h,Q(1n,256n),2n,Q(1000000000n)).relativeExceptionalEnergyUpper,o));T("weighted bound",()=>eq(weightedBudget(h,Q(1n,256n),2n,z,Q(1n,4n),Q(2n)).relativeWeightedCorrectionUpper,Q(3n,4n)));T("weighted zero",()=>eq(weightedBudget(h,o,2n,z,o,Q(2n)).relativeWeightedCorrectionUpper,z));T("no clocks",()=>{const a=spatialBudget(1n,z,0n);return eq(a.exitProbabilityUpper,z)&&eq(a.energyNormErrorSquaredPerMidrangeSupSquaredUpper,z)});T("path prefix",()=>eq(spatialBudget(2n,Q(1n,18n),2n).exitProbabilityUpper,Q(1n,3n)));T("geometric tail",()=>eq(spatialBudget(2n,Q(1n,18n),2n).outsidePathTailUpper,Q(5n,96n)));T("halo geometry",()=>spatialBudget(2n,z,2n).haloLinkCountUpper===8n*7n**4n);T("uncertified tail guarded",()=>!spatialBudget(1n,o,0n).tailCertified);T("large radius works",()=>{const a=spatialBudget(1n,o,100n);return a.tailCertified&&cmp(a.energyNormErrorSquaredPerMidrangeSupSquaredUpper,Q(1n,1000000n))<0});T("larger support costs more",()=>cmp(relativeBudget(h,Q(1n,1n<<60n),4n,z).relativeExceptionalEnergyUpper,relativeBudget(h,Q(1n,1n<<60n),2n,z).relativeExceptionalEnergyUpper)>0);T("scope flags",()=>!relativeBudget(h,z,1n,z).fullYangMillsGapCertified);T("validation",()=>[()=>relativeBudget(z,z,1n,z),()=>relativeBudget(h,Q(2n),1n,z),()=>relativeBudget(h,z,0n,z),()=>spatialBudget(1n,z,-1n),()=>weightedBudget(h,z,1n,z,Q(2n),o)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export { relativeBudget, weightedBudget, spatialBudget, audit };
