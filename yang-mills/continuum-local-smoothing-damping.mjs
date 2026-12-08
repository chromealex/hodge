function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function sq(x){return mul(x,x)}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function cap(x){return cmp(x,Q(1n))>0?Q(1n):x}

function budget(b,beta,D,H,r=Q(1n)){if(typeof b!=="bigint"||b<2n||typeof D!=="bigint"||D<0n||D>256n)throw Error("b>=2, diagnostic depth 0..256");beta=nn(beta);H=nn(H);r=nn(r);if(cmp(H,Q(1n))<0||!r[0]||cmp(r,Q(1n))>0)throw Error("verified H>=1 and 0<r<=1");const R=D+1n,incidence=13n**R,spacing=4n*R+1n,m=(b+spacing-1n)/spacing,K=mul(mul(Q(incidence),H),add(mul(Q(6n),beta),Q(D))),gamma=div(Q(1n,256n),add(Q(1n),K)),exponent=mul(Q(m),gamma),k=exponent[0]/exponent[1],used=k<4096n?k:4096n,q=Q(1n,2n**used),p=add(Q(1n,b*b),mul(sub(Q(1n),Q(1n,b*b)),q));return {b,beta,D,H,R,incidence,spacing,m,K,gamma,exponent,dyadicExponent:used,conditionalMomentUpper:p,lowBandWeightedMomentUpper:cap(div(p,r)),scope:"actual finite-depth spatial color flow, conditional on verified local derivative budget H; fixed depth, no growing-depth estimate",actualHComputed:false,physicalGapCertified:false,continuumCertified:false}}

function boost(q,k,c){const one=Q(1n),den=add(one,mul(k,q[0]));if(cmp(add(sq(k),sq(c)),one)!==0||cmp(c,Q(0n))<=0||q.length!==4||cmp(q.reduce((s,x)=>add(s,sq(x)),Q(0n)),one)!==0)throw Error("unit input and valid boost");return [div(add(q[0],k),den),...q.slice(1).map(x=>div(mul(c,x),den))]}

function geometry(b,L,D){if(!Number.isSafeInteger(b)||!Number.isSafeInteger(L)||!Number.isSafeInteger(D)||b<2||L<2*b||D<0||b>4096)throw Error("small geometry");const R=D+1,available=new Set(Array.from({length:b},(_,i)=>i)),selected=[],dist=(i,j)=>Math.min(Math.abs(i-j),L-Math.abs(i-j));while(available.size){const x=available.values().next().value;selected.push(x);for(const y of available)if(dist(x,y)<=2*R)available.delete(y)}return {b,L,D,selected,minimum:Math.ceil(b/(4*R+1)),verified:selected.length>=Math.ceil(b/(4*R+1))&&selected.every((x,i)=>selected.slice(i+1).every(y=>dist(x,y)>2*R))}}

function capConstants(){return {densityFactor:128n,smallCapDenominator:8n,probabilityUpper:Q(1n,4n),meanDeficit:Q(3n,512n),outward:Q(1n,256n),verified:128n*4n===8n**3n&&cmp(Q(3n,512n),Q(1n,256n))>0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,z=Q(0n),o=Q(1n);T("cap constants",()=>capConstants().verified);const v=[Q(3n,5n),Q(4n,5n),z,z],k=Q(3n,5n),c=Q(4n,5n),u=boost(v,k,c);T("exact unit boost",()=>eq(u.reduce((s,x)=>add(s,sq(x)),z),o));T("inverse boost",()=>boost(u,Q(-3n,5n),c).every((x,i)=>eq(x,v[i])));T("monotone local action",()=>cmp(u[0],v[0])>0);for(const [b,L,D] of [[2,4,0],[16,32,1],[128,256,2],[1024,2048,8],[100,211,4]])T("packing "+b+"/"+D,()=>geometry(b,L,D).verified);const a=budget(100n,Q(1n),1n,Q(1n));T("incidence",()=>a.incidence===169n&&a.spacing===9n&&a.m===12n&&eq(a.K,Q(1183n)));T("band scaling",()=>{const v=budget(10n**15n,Q(8n),1n,Q(1n),Q(1n,2n));return eq(v.lowBandWeightedMomentUpper,mul(Q(2n),v.conditionalMomentUpper))&&cmp(v.conditionalMomentUpper,Q(1n,1000000n))<0});T("fixed depth deterioration",()=>cmp(budget(100n,Q(1n),2n,o).gamma,a.gamma)<0);T("scope flags",()=>!a.actualHComputed&&!a.physicalGapCertified&&!a.continuumCertified);T("invalid",()=>[()=>budget(1n,z,1n,o),()=>budget(2n,z,-1n,o),()=>budget(2n,z,1n,z),()=>geometry(4,7,0)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,boost,geometry,capConstants,audit};
