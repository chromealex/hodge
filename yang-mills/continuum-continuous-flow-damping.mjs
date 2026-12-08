function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function cap(x){return cmp(x,Q(1n))>0?Q(1n):x}

function ceil(x){return (x[0]+x[1]-1n)/x[1]}

function ceilLog2(n){if(typeof n!=="bigint"||n<1n)throw Error("positive integer");return BigInt((n-1n).toString(2).length)-(n===1n?1n:0n)}

function budget(b,beta,t,r=Q(1n)){if(typeof b!=="bigint"||b<2n)throw Error("b>=2");beta=nn(beta);t=nn(t);r=nn(r);if(!r[0]||cmp(r,Q(1n))>0)throw Error("0<r<=1");const T=ceil(t);if(T>256n)throw Error("diagnostic materialization time <=256; analytic theorem unrestricted");const C=add(Q(1n),add(beta,mul(Q(8n),t))),R=1n+64n*T+ceilLog2(ceil(mul(Q(48n*b**3n),C))),m=(b+4n*R)/(4n*R+1n),L=mul(add(mul(Q(6n),beta),mul(Q(48n),t)),Q(2n**(40n*T))),K=add(Q(1n),L),gamma=div(Q(1n,256n),mul(K,K)),err=mul(mul(Q(2n*m),add(mul(Q(6n),beta),mul(Q(48n),t))),Q(1n,2n**(R-1n-64n*T))),exponent=mul(Q(m),gamma),k=exponent[0]/exponent[1],used=k<4096n?k:4096n,q=cap(add(Q(1n,2n**used),mul(Q(2n),err))),p=add(Q(1n,b*b),mul(sub(Q(1n),Q(1n,b*b)),q));return {b,beta,t,T,R,m,L,gamma,logErrorUpper:err,exponent,dyadicExponent:used,conditionalMomentUpper:p,lowBandWeightedMomentUpper:cap(div(p,r)),scope:"actual finite Wilson continuous spatial flow, sufficient outward bound; not a physical diffusion-time estimate",physicalGapCertified:false,posteriorCertified:false,continuumCertified:false}}

function packing(b,L,R){if(!Number.isSafeInteger(b)||!Number.isSafeInteger(L)||!Number.isSafeInteger(R)||b<2||L<2*b||R<1||b>8192)throw Error("small geometry");const avail=new Set(Array.from({length:b},(_,i)=>i)),selected=[],dist=(i,j)=>Math.min(Math.abs(i-j),L-Math.abs(i-j));while(avail.size){const x=avail.values().next().value;selected.push(x);for(const y of avail)if(dist(x,y)<=2*R)avail.delete(y)}return {selected,minimum:Math.ceil(b/(4*R+1)),verified:selected.length>=Math.ceil(b/(4*R+1))&&selected.every((x,i)=>selected.slice(i+1).every(y=>dist(x,y)>2*R))}}

function allocationAudit(L,selected,R){if(!Number.isSafeInteger(L)||L<4||!Number.isSafeInteger(R)||R<1||selected.length<1)throw Error("geometry");const dist=(i,j)=>Math.min(Math.abs(i-j),L-Math.abs(i-j));if(new Set(selected).size!==selected.length||selected.some(x=>!Number.isInteger(x)||x<0||x>=L)||selected.some((x,i)=>selected.slice(i+1).some(y=>dist(x,y)<=2*R)))throw Error("separation");let ignored=0,min=L;for(let i=0;i<L;i++){const j=selected.reduce((x,y)=>dist(i,x)<=dist(i,y)?x:y);for(const k of selected)if(k!==j){ignored++;min=Math.min(min,dist(i,k))}}return {ignored,min,verified:!ignored||min>R}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,z=Q(0n),o=Q(1n);T("ceil log",()=>[1n,2n,3n,4n,5n,8n,9n].map(ceilLog2).every((x,i)=>x===[0n,1n,2n,2n,3n,3n,4n][i]));T("weighted generator",()=>8n+12n===20n&&8n+2n*12n===32n);T("cap constants",()=>24n*4n<512n&&cmp(Q(3n,512n),Q(1n,256n))>0);for(const [b,L,R] of [[2,4,1],[32,64,3],[100,205,5],[512,1024,16]])T("packing "+b,()=>packing(b,L,R).verified);T("anchor allocation",()=>allocationAudit(40,[0,10,20,30],4).verified);for(const [b,B,t] of [[2n,0n,0n],[64n,8n,1n],[10000n,10n,3n],[10n**20n,100n,0n]]){const v=budget(b,Q(B),Q(t));T("error budget "+b,()=>cmp(v.logErrorUpper,Q(1n,4n*b*b))<=0)}const v=budget(10n**15n,Q(8n),z,Q(1n,2n));T("nontrivial band bound",()=>cmp(v.conditionalMomentUpper,Q(1n,1000n))<0&&eq(v.lowBandWeightedMomentUpper,mul(Q(2n),v.conditionalMomentUpper)));T("scope flags",()=>!v.physicalGapCertified&&!v.posteriorCertified&&!v.continuumCertified);T("invalid",()=>[()=>budget(1n,z,z),()=>budget(2n,z,Q(-1n)),()=>budget(2n,z,z,z),()=>allocationAudit(10,[0,1],2)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,packing,allocationAudit,audit};
