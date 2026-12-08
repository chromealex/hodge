function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[0+1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function max(x,y){return cmp(x,y)>=0?x:y}

function cube(n){return (4n*BigInt(n)+5n)**3n}

function bracket(p,q,a,b){return 2n*cube(p+q)*a*b}

function majorant(order){if(!Number.isSafeInteger(order)||order<1||order>8)throw Error("1<=order<=8 for calculator");let m=Array(order+1).fill(0n);m[1]=6n;let rem=0n;const coefficients=[],steps=[];
for(let j=1;j<=order;j++){const v=m[j],s=2n*v,old=m,next=old.slice();let stepRem=0n;for(let k=1;k<=order;k++){if(!old[k])continue;let p=k,w=old[k];while(true){w=bracket(p,j,w,s);p+=j;if(p>order){stepRem+=w;break}next[p]+=w}}
let p=j,w=2n*v;while(true){w=bracket(p,j,w,s);p+=j;if(p>order){stepRem+=w;break}next[p]+=w}
next[j]=v; m=next;rem+=stepRem;coefficients.push({order:j,anchoredNorm:v,relative:Q(2n*cube(j)*v,3n)});steps.push({order:j,skewNorm:s,remainderPerVertex:stepRem})}
return {order,coefficients,steps,remainderPerVertex:rem,scope:"finite-order absolute local majorant, not a convergent all-order bound"}}

function budget(shape,i,order,t,kappa=Q(1n)){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>typeof x!=="bigint"||x<=4n*BigInt(order)+4n)||![0,1,2].includes(i))throw Error("all extents >4 order+4; axis 0..2");t=nn(t);kappa=nn(kappa);if(!kappa[0]||cmp(t,Q(1n))>0)throw Error("positive kappa and t<=1");const m=majorant(order),V=shape.reduce((a,b)=>a*b,1n),L=shape[i];let alpha=Q(1n),p=Q(1n);for(const c of m.coefficients){p=mul(p,t);const d=c.order===1?Q(8n,3n):c.order===2?Q(600n):c.relative;alpha=sub(alpha,mul(d,p))}const r=mul(Q(V*m.remainderPerVertex),mul(p,t)),valid=cmp(alpha,Q(0n))>0,sep=valid?max(Q(0n),sub(mul(Q(6n),alpha),mul(Q(2n),r))):null;
return {shape,i,order,L,V,rank:V/L,t,kappa,alpha,remainderUpper:r,dimensionlessBandSeparationLower:sep,physicalBandSeparationLower:sep?Q(sep[0]*kappa[1],sep[1]*2n*kappa[0]):null,isolatedRankCertified:!!sep&&cmp(sep,Q(0n))>0,formalCoefficientBounds:m.coefficients,allOrderConvergenceEstablished:false,fixedCouplingLengthUniformFullGap:false,weakCouplingMassGapEstablished:false}}

function backgroundAudit(L,a,b){if(![L,a,b].every(v=>Number.isSafeInteger(v)&&v>=9&&v<=32))throw Error("9..32");const pick=Array.from({length:L},(_,z)=>[(z*z+1)%a,(2*z+3)%b]);const vacuum=-7n,local=(x,y)=>x===0&&y===0?3n:x===1&&y===0?-2n:x===0&&y===1?5n:0n;let sum=0n;for(let z=0;z<L;z++)for(let y=0;y<b;y++)for(let x=0;x<a;x++)sum+=vacuum+local((pick[z][0]-x+a)%a,(pick[z][1]-y+b)%b);const expected=vacuum*BigInt(L*a*b)+6n*BigInt(L);return {sum,expected,verified:sum===expected}}

function parityAudit(L){if(!Number.isSafeInteger(L)||L<5||L>16)throw Error("5..16");let cases=0,verified=true;for(let m=0;m<(1<<L)-1;m++){let even=true;for(let z=0;z<L;z++)if(((m>>z)&1)!==((m>>((z+L-1)%L))&1)){even=false;break}if(even){cases++;verified&&=m===0}}return {L,properMaskEvenCycles:cases,verified:verified&&cases===1}}

function minimumAudit(){// local longitudinal planes with required odd parity; minimal Casimir 3 per such plane
let cases=0,verified=true;for(let a=0n;a<=3n;a++)for(let b=0n;b<=3n;b++)for(let c=0n;c<=3n;c++)for(let d=0n;d<=3n;d++){const p=(a+b)%2n,q=(c+d)%2n,E=[a,b,c,d].reduce((s,n)=>s+n*(n+2n),0n),min=3n*(p+q);verified&&=E>=min;if(E===min){cases++;verified&&=a+b===p&&c+d===q}}return {cases,verified}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,z=Q(0n),o=Q(1n);T("free rank",()=>budget([64n,13n,14n],0,2,z).rank===182n);T("free gap",()=>eq(budget([64n,13n,14n],0,2,z).dimensionlessBandSeparationLower,Q(6n)));T("physical units",()=>eq(budget([64n,13n,14n],0,2,z,Q(2n)).physicalBandSeparationLower,Q(3n,2n)));T("one order source",()=>majorant(1).coefficients[0].anchoredNorm===6n);T("first remainder",()=>majorant(1).remainderPerVertex===bracket(1,1,6n,12n)+bracket(1,1,12n,12n));T("finite coefficient consistency",()=>{const a=majorant(4),b=majorant(5);return a.coefficients.every((c,i)=>c.anchoredNorm===b.coefficients[i].anchoredNorm)});T("majorant growth",()=>{const a=majorant(6).coefficients;return a.slice(2).every((c,i)=>c.anchoredNorm>=24n*cube(c.order)*a[i+1].anchoredNorm)});T("cube bound",()=>cube(3)===4913n);T("local minima",()=>minimumAudit().verified);for(const L of [5,8,12,16])T("parity "+L,()=>parityAudit(L).verified);for(const sh of [[9,9,9],[11,13,9],[16,10,12]])T("background "+sh,()=>backgroundAudit(...sh).verified);T("positive finite regime",()=>budget([64n,17n,17n],0,3,Q(1n,10n**20n)).isolatedRankCertified);T("no convergence claim",()=>!budget([64n,17n,17n],0,3,z).allOrderConvergenceEstablished);T("invalid",()=>[()=>majorant(0),()=>majorant(9),()=>budget([64n,16n,17n],0,3,z),()=>budget([64n,17n,17n],0,3,o,z),()=>parityAudit(4)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {majorant,budget,backgroundAudit,parityAudit,minimumAudit,audit};
