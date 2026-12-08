function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function ceil(x){return (x[0]+x[1]-1n)/x[1]}

function floor(x){return x[0]>=0n?x[0]/x[1]:(x[0]-x[1]+1n)/x[1]}

function decay(x){const k=floor(x),e=k>0n?k:0n,u=e>4096n?4096n:e;return Q(1n,2n**u)}

function expUpper(x){const e=ceil(mul(Q(2n),x));return e<=4096n?Q(2n**e):null}

function budget(beta,ell,q,delta2){beta=nn(beta);q=nn(q);delta2=nn(delta2);if(cmp(beta,Q(1n))<0||typeof ell!=="bigint"||ell<3n||ell>4096n||cmp(q,Q(1n))>0||cmp(delta2,Q(1n))>0)throw Error("beta>=1, 3<=ell<=4096, q,delta²<=1");const growth=expUpper(div(beta,Q(64n))),weighted=q[0]===0n?Q(0n):growth?min(Q(1n),mul(mul(Q(2n),q),growth)):Q(1n),low=min(Q(1n),add(add(decay(div(beta,Q(1024n))),mul(Q(8192n),decay(div(beta,Q(4n))))),weighted)),j=ceil(div(beta,Q(4n))),base=div(Q(12n**(ell+1n)),beta),count=cmp(base,Q(1n,2n))<=0?decay(Q(j)):Q(1n),bad=min(Q(1n),add(mul(Q(ell),low),count)),err=min(Q(1n),add(bad,mul(Q(8n),delta2)));return {beta,ell,q,delta2,localLowOccupationUpper:low,countThreshold:j,countTailUpper:count,residualFailureUpper:bad,coherentProjectionSquaredErrorUpper:err,actualLocalCoherenceCertified:true,actualCenteredContractionCertified:false,physicalGapCertified:false,continuumCertified:false}}

function birth(beta,ds,parity,j){beta=nn(beta);if(!Array.isArray(ds)||ds.length<3||ds.some(d=>typeof d!=="bigint"||d<0n||d%2n)||![0n,1n].includes(parity)||typeof j!=="bigint"||j<0n)throw Error("degrees/parity/count");const k=parity+2n*j,l=BigInt(ds.length),den=ds.reduce((a,d)=>a*(4n+d+2n*k)*(6n+d+2n*k),1n);return Q(8n*beta[0]**(2n*l),beta[1]**(2n*l)*(2n*j+2n*parity+1n)*den)}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};for(const e of [0n,1n])T("decreasing parity birth "+e,()=>{let prev=birth(Q(100n),[100n,102n,104n,106n],e,0n);if(cmp(prev,Q(8n))>0)return false;for(let j=1n;j<50n;j++){let v=birth(Q(100n),[100n,102n,104n,106n],e,j);if(cmp(v,prev)>0)return false;prev=v}return true});T("large count tail nontrivial",()=>cmp(budget(Q(100000000n),4n,Q(0n),Q(0n)).countTailUpper,Q(1n,2n**4096n))===0);T("below sufficient threshold",()=>cmp(budget(Q(100n),4n,Q(0n),Q(0n)).countTailUpper,Q(1n))===0);T("zero energy local concentration",()=>cmp(budget(Q(100000000n),4n,Q(0n),Q(1n,1000000n)).coherentProjectionSquaredErrorUpper,Q(1n,10000n))<0);T("small beta honest",()=>cmp(budget(Q(1n),4n,Q(0n),Q(0n)).coherentProjectionSquaredErrorUpper,Q(1n))===0);T("nonzero q symbolic conservative",()=>cmp(budget(Q(100000000n),4n,Q(1n,100n),Q(0n)).coherentProjectionSquaredErrorUpper,Q(1n))===0);T("scope flags",()=>!budget(Q(100n),4n,Q(0n),Q(0n)).physicalGapCertified);T("invalid",()=>[()=>budget(Q(0n),4n,Q(0n),Q(0n)),()=>budget(Q(1n),2n,Q(0n),Q(0n)),()=>birth(Q(1n),[0n,1n,2n],0n,0n)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualCenteredContractionCertified:false}}

export {budget,birth,audit};
