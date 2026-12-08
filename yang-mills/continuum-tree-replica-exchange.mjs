function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function cap(x){return cmp(x,Q(1n))>0?Q(1n):x}

function localBudget(beta,ell,defect){beta=nn(beta);defect=nn(defect);if(typeof ell!=="bigint"||ell<0n||cmp(defect,Q(2n))>0)throw Error("ell>=0, defect<=2");return {beta,ell,defect,meanActivationUpper:cap(mul(Q(32n*ell*ell),mul(beta,defect))),scope:"unconditional two replicas; nonwrapping face in fixed axial tree; not conditional connectivity",actualConditionalConnectivityCertified:false,physicalGapCertified:false,continuumCertified:false}}

function signFace(a,b){if(a.length!==4||b.length!==4||[...a,...b].some(x=>x!==1n&&x!==-1n))throw Error("central signs");let worst=0n,verified=true;const sum=a.reduce((s,x,i)=>s+(x-b[i])**2n,0n),base=a.reduce((s,x)=>s*x,1n)+b.reduce((s,x)=>s*x,1n);for(let m=0;m<16;m++){let x=1n,y=1n,ds=0n,dt=0n;for(let i=0;i<4;i++){const swap=(m>>i)&1,delta=a[i]===b[i]?0n:2n;x*=swap?b[i]:a[i];y*=swap?a[i]:b[i];if(swap)ds+=delta;else dt+=delta}const d=base-x-y,abs=d<0n?-d:d;verified&&=abs<=ds*dt&&ds*dt<=sum;if(d>worst)worst=d}return {base,worst,sum,verified}}

function geometry(L){if(!Number.isSafeInteger(L)||L<4||L>10)throw Error("diagnostic L=4..10");const V=L**4,coord=i=>[i%L,Math.floor(i/L)%L,Math.floor(i/L**2)%L,Math.floor(i/L**3)],tree=(x,mu)=>x[mu]<L-1&&x.slice(mu+1).every(v=>v===0),seam=(x,mu)=>mu===0&&x[0]===L-1?-1n:1n,shift=(x,mu)=>x.map((v,j)=>j===mu?(v+1)%L:v);let trees=0,flat=true,seamFaces=0,seamActivation=true,treeIdentity=true,triangle=true;for(let i=0;i<V;i++){const x=coord(i);for(let mu=0;mu<4;mu++){if(tree(x,mu)){trees++;treeIdentity&&=seam(x,mu)===1n}if(x[mu]<L-1){let y=x.slice(),steps=0;while(!tree(y,mu)){const nu=y.findLastIndex((v,j)=>j>mu&&v>0);if(nu<=mu){triangle=false;break}y[nu]--;triangle&&=tree(y,nu)&&tree(shift(y,mu),nu);steps++}triangle&&=steps===x.slice(mu+1).reduce((a,b)=>a+b,0)}for(let nu=mu+1;nu<4;nu++){const signs=[seam(x,mu),seam(shift(x,mu),nu),seam(shift(x,nu),mu),seam(x,nu)];flat&&=signs.reduce((a,b)=>a*b,1n)===1n;if(signs.includes(-1n)){seamFaces++;seamActivation&&=signFace([1n,1n,1n,1n],signs).worst===4n}}}}return {L,trees,V,seamFaces,verified:trees===V-1&&flat&&seamActivation&&treeIdentity&&triangle&&seamFaces===3*L**3}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("all central pair swaps",()=>{const v=m=>Array.from({length:4},(_,i)=>(m>>i)&1?-1n:1n);return Array.from({length:16},(_,i)=>i).every(i=>Array.from({length:16},(_,j)=>j).every(j=>signFace(v(i),v(j)).verified))});T("two mismatched seam links",()=>signFace([1n,1n,1n,1n],[-1n,1n,-1n,1n]).worst===4n);T("identical pair",()=>signFace([1n,1n,-1n,-1n],[1n,1n,-1n,-1n]).worst===0n);for(const L of [4,5,6,8])T("axial tree and seam "+L,()=>geometry(L).verified);T("local bound",()=>cmp(localBudget(Q(1n),1n,Q(1n,128n)).meanActivationUpper,Q(1n,4n))===0);T("zero defects",()=>localBudget(Q(100n),20n,Q(0n)).meanActivationUpper[0]===0n);T("vacuous regime",()=>cmp(localBudget(Q(100n),1n,Q(1n,100n)).meanActivationUpper,Q(1n))===0);T("scope flags",()=>!localBudget(Q(1n),1n,Q(0n)).physicalGapCertified);T("invalid",()=>[()=>geometry(3),()=>localBudget(Q(-1n),1n,Q(0n)),()=>localBudget(Q(1n),-1n,Q(0n))].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualWeakCouplingGapCertified:false}}

export {localBudget,signFace,geometry,audit};
