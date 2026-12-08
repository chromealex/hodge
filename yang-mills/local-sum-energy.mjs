function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||b===0n)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function count(n,lo=0n){if(typeof n!=="bigint"||n<lo||n>10000n)throw Error("implemented integer range");return n}

function ceil(x){return (x[0]+x[1]-1n)/x[1]}

function capDyadic(x,bits){if(!x[0])return x;if(cmp(x,Q(1n))>=0||bits>=BigInt(x[1].toString(2).length))return Q(1n);const z=Q(x[0]<<bits,x[1]);return cmp(z,Q(1n))>=0?Q(1n):z}

function ballUpper(R,delta=18n){count(R);count(delta);const r=R<1n?1n:R,grid=4n*(2n*r+1n)**4n;let tree=1n,term=delta;for(let i=1n;i<=r&&tree<grid;i++){tree+=term;term*=delta>0n?delta-1n:0n}return tree<grid?tree:grid}

function budget(kappa,p,b,R,t,delta=18n){kappa=nn(kappa);p=nn(p);t=nn(t);count(b,1n);count(R);count(delta);if(delta>18n||!kappa[0]||cmp(kappa,Q(1n))>0||cmp(p,Q(1n))>0)throw Error("0<kappa<=1, 0<=p<=1, 0<=delta<=18");const K=ballUpper(R,delta),kpow=pow(kappa,b),energyLower=div(kpow,Q(4n)),rate=2n*(delta-1n+K),bits=ceil(mul(Q(2n*rate),t)),raw=div(p,energyLower);return {kappa,p,b,R,t,delta,crossTermRowUpper:K,initialEnergyLowerPerSquaredOscillationVector:energyLower,canonicalComponentEnergySumUpperFactor:div(Q(4n*(1n<<(3n*(b-1n)))),kpow),relativeRate:rate,dyadicAmplificationBits:bits,relativeExceptionalEnergyUpper:capDyadic(raw,bits),fullSpectrumGapCertified:false,scope:"common-time evolution of arbitrary bounded-radius bounded-degree local polynomial sums"}}

function weighted(kappa,p,b,R,t,rho,C,delta=18n){rho=nn(rho);C=nn(C);if(cmp(rho,Q(1n))>0)throw Error("rho<=1");const a=budget(kappa,p,b,R,t,delta);return {...a,rho,C,weightedCorrectionRelativeUpper:mul(mul(sub(Q(1n),rho),C),a.relativeExceptionalEnergyUpper)}}

function applyInfluence(v,adj,i){const z=v.map(x=>Q(...x));for(const j of adj[i])z[j]=add(z[j],v[i]);z[i]=Q(0n);return z}

function binaryAnova(values,n){if(!Number.isSafeInteger(n)||n<1||n>8||values.length!==2**n||values.some(x=>typeof x!=="bigint"))throw Error("binary audit");const size=2**n,coeff=Array.from({length:size},(_,mask)=>Q(values.reduce((acc,x,i)=>{let p=i&mask,s=1n;while(p){s=-s;p&=p-1}return acc+s*x},0n),BigInt(size)));const pnorms=[],components=[];for(let e=0;e<n;e++){let M=Q(0n);for(let i=0;i<size;i++){const a=Q(values[i]-values[i^(1<<e)],2n),abs=Q(a[0]<0n?-a[0]:a[0],a[1]);if(cmp(abs,M)>0)M=abs}pnorms.push(M)}for(let m=1;m<size;m++){const c=coeff[m],abs=Q(c[0]<0n?-c[0]:c[0],c[1]);components.push({mask:m,amplitude:abs})}return {coeff,pnorms,components,componentSupBudgetVerified:components.every(({mask,amplitude})=>pnorms.every((M,e)=>!(mask&(1<<e))||cmp(amplitude,M)<=0))}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n),h=Q(1n,2n);T("radius one degree bound",()=>ballUpper(0n)===19n&&ballUpper(1n)===19n);T("radius two degree bound",()=>ballUpper(2n)===325n);T("grid upper",()=>ballUpper(5n)<=4n*11n**4n);T("isolated graph",()=>ballUpper(3n,0n)===1n);T("initial energy coefficient",()=>eq(budget(h,z,3n,1n,z).initialEnergyLowerPerSquaredOscillationVector,Q(1n,32n)));T("zero tail",()=>eq(budget(h,z,3n,1n,Q(1000000000n)).relativeExceptionalEnergyUpper,z));T("half tail",()=>eq(budget(h,Q(1n,64n),3n,1n,z).relativeExceptionalEnergyUpper,h));T("time rate",()=>budget(h,z,3n,1n,o).relativeRate===72n);T("dyadic time",()=>budget(h,z,3n,1n,Q(1n,4n)).dyadicAmplificationBits===36n);T("no interaction cancels time cost",()=>budget(h,z,1n,0n,o,0n).relativeRate===0n);T("canonical decomposition factor",()=>eq(budget(h,z,3n,1n,z).canonicalComponentEnergySumUpperFactor,Q(2048n)));T("weighted bound",()=>eq(weighted(h,Q(1n,64n),3n,1n,z,Q(1n,4n),Q(2n)).weightedCorrectionRelativeUpper,Q(3n,4n)));T("saturation",()=>eq(budget(h,o,3n,1n,o).relativeExceptionalEnergyUpper,o));T("clock resets updated coordinate",()=>{const v=applyInfluence([Q(2n),Q(3n),Q(4n)],[[1],[0,2],[1]],1);return eq(v[0],Q(5n))&&eq(v[1],z)&&eq(v[2],Q(7n))});T("clock leaves nonneighbor",()=>{const v=applyInfluence([Q(2n),Q(3n),Q(4n)],[[1],[0,2],[1]],0);return eq(v[0],z)&&eq(v[1],Q(5n))&&eq(v[2],Q(4n))});T("canonical cancellation",()=>{const a=binaryAnova([1n,1n,1n,1n],2);return a.components.every(x=>eq(x.amplitude,z))});T("canonical component control",()=>binaryAnova([0n,8n,-2n,6n,7n,-9n,4n,3n],3).componentSupBudgetVerified);T("canonical reconstruction",()=>{const a=binaryAnova([0n,8n,-2n,6n],2);return eq(a.coeff.reduce(add,z),z)});T("scope flags",()=>!budget(h,z,3n,1n,z).fullSpectrumGapCertified);T("invalid inputs",()=>[()=>budget(z,z,1n,1n,z),()=>budget(h,Q(2n),1n,1n,z),()=>budget(h,z,0n,1n,z),()=>budget(h,z,1n,-1n,z),()=>budget(h,z,1n,1n,z,19n),()=>weighted(h,z,1n,1n,z,Q(2n),o)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {ballUpper,budget,weighted,applyInfluence,binaryAnova,audit};
