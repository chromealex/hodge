function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function unit(x){x=nn(x);if(cmp(x,Q(1n))>0)throw Error("probability <=1");return x}

function sqrtUpper(v,bits=32n){v=unit(v);if(typeof bits!=="bigint"||bits<1n||bits>128n)throw Error("sqrt precision 1..128");let lo=0n,hi=1n<<bits;const D=hi;if(!v[0])return Q(0n);while(hi-lo>1n){const m=(lo+hi)/2n;if(m*m*v[1]>=v[0]*D*D)hi=m;else lo=m}return min(Q(hi,D),div(add(Q(1n),v),Q(2n)))}

function budget(v,n=0n,bits=32n){v=unit(v);if(typeof n!=="bigint"||n<0n||n>10000n)throw Error("memory order 0..10000");const o=Q(1n),z=Q(0n),sigma=sqrtUpper(v,bits),eta=sub(o,sigma),cross=mul(Q(2n),v);if(!eta[0])return {v,n,sigma,eta,crossSquaredRelativeUpper:cross,memoryRelativeUpper:o,schurRelativeLower:z,tailRelativeToCompressionUpper:null,tailRelativeToSchurUpper:null,informative:false,fullPhysicalGapCertified:false};const raw=div(cross,eta),rho=min(o,raw),margin=sub(o,rho),tail=raw[0]?mul(raw,pow(sigma,n)):z;return {v,n,sigma,eta,crossSquaredRelativeUpper:cross,memoryRelativeUpper:rho,rawMemoryRelativeUpper:raw,schurRelativeLower:margin,tailRelativeToCompressionUpper:min(o,tail),tailRelativeToSchurUpper:margin[0]?div(tail,margin):null,informative:margin[0]>0n,fullPhysicalGapCertified:false,scope:"Schur complement of actual transfer compressed to retained-plus-product space only"}}

function gapBudget(v,gamma,bits=32n){gamma=unit(gamma);const b=budget(v,0n,bits),o=Q(1n),z=Q(0n),root=sqrtUpper(b.memoryRelativeUpper,bits);const d=mul(sub(o,root),min(gamma,b.eta));return {...b,gamma,blockComparisonLower:sub(o,root),compressedDeficitGapLower:d,fullPhysicalGapCertified:false}}

function obstruction(t){t=unit(t);if(!t[0]||cmp(t,Q(1n,4n))>0)throw Error("0<t<=1/4");const o=Q(1n),a=div(mul(pow(t,2n),add(o,t)),sub(o,t)),c=sub(o,a),b=t,R=t,F=sub(o,R),M=div(pow(b,2n),F),S=sub(a,M);return {t,A:a,C:c,B:b,R,F,M,S,Pdet:sub(mul(c,R),pow(b,2n)),Ldet:sub(mul(a,F),pow(b,2n)),innovationNormSquared:add(pow(b,2n),pow(R,2n)),memoryFraction:div(M,a),isPositiveContraction:cmp(c,Q(0n))>=0&&cmp(sub(mul(c,R),pow(b,2n)),Q(0n))>=0&&cmp(sub(mul(a,F),pow(b,2n)),Q(0n))>=0,scope:"abstract centered two-dimensional positive contraction, not Wilson or asserted Markov"}}

function finiteAudit(){// stationary path of two independent refreshable binary variables with a coupling between current product and next retained
 const o=Q(1n),z=Q(0n),s=[-1n,1n],states=[];for(const y of s)for(const x of s)states.push({y,x});
 // Symmetric joint kernel K=1+a yy'+b(yx'+xy')+c xx' relative to product uniform; nonnegative and PSD.
 const a=Q(1n,2n),b=Q(1n,8n),c=Q(1n,8n);
 const K=(u,w)=>add(o,add(mul(a,Q(u.y*w.y)),add(mul(b,Q(u.y*w.x+u.x*w.y)),mul(c,Q(u.x*w.x)))));
 let pairEnergy=z,cross=z,normPrediction=z,incrementCross=z;
 for(const u of states)for(const w of states){const p=div(K(u,w),Q(16n));pairEnergy=add(pairEnergy,mul(p,Q((u.y-w.y)**2n,2n)));cross=add(cross,mul(p,Q(u.x*w.y)));incrementCross=add(incrementCross,mul(p,Q(u.x*(w.y-u.y))))}
 // Z=(Y0,full next state); calculate conditional X0 mean at each Z and its squared norm.
 for(const y of s)for(const w of states){let p=z,num=z;for(const x of s){const q=div(K({y,x},w),Q(16n));p=add(p,q);num=add(num,mul(q,Q(x)))}normPrediction=add(normPrediction,div(pow(num,2n),p))}
 const F=sub(o,c),M=div(pow(b,2n),F),S=sub(pairEnergy,M),bd=budget(normPrediction,4n);
 return {pairEnergy,cross,incrementCross,normPrediction,M,S,minimumKernelPositive:states.every(u=>states.every(w=>cmp(K(u,w),z)>0)),positiveSpectrumBlock:cmp(sub(mul(a,c),pow(b,2n)),z)>0,identityVerified:cmp(cross,incrementCross)===0&&cmp(cross,b)===0&&cmp(pairEnergy,sub(o,a))===0,relativeCrossVerified:cmp(pow(cross,2n),mul(mul(Q(2n),normPrediction),pairEnergy))<=0,memoryVerified:cmp(M,mul(bd.memoryRelativeUpper,pairEnergy))<=0,tailVerified:cmp(mul(M,pow(c,4n)),mul(bd.tailRelativeToCompressionUpper,pairEnergy))<=0}
}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n),v=Q(1n,16n);T("zero",()=>{const a=budget(z,5n);return eq(a.sigma,z)&&eq(a.schurRelativeLower,o)&&eq(a.tailRelativeToSchurUpper,z)});T("exact root",()=>eq(sqrtUpper(v),Q(1n,4n)));T("outward root",()=>{const s=sqrtUpper(Q(2n,7n));return cmp(pow(s,2n),Q(2n,7n))>=0&&cmp(s,Q(3n,5n))<0});T("endpoint root",()=>eq(sqrtUpper(o),o));T("cross factor",()=>eq(budget(v).crossSquaredRelativeUpper,Q(1n,8n)));T("fiber floor",()=>eq(budget(v).eta,Q(3n,4n)));T("relative memory",()=>eq(budget(v).memoryRelativeUpper,Q(1n,6n)));T("Schur lower",()=>eq(budget(v).schurRelativeLower,Q(5n,6n)));T("relative tail",()=>eq(budget(v,2n).tailRelativeToCompressionUpper,Q(1n,96n)));T("tail to Schur",()=>eq(budget(v,2n).tailRelativeToSchurUpper,Q(1n,80n)));T("trivial at one",()=>!budget(o).informative&&budget(o).tailRelativeToSchurUpper===null);T("large cross trivial",()=>!budget(Q(1n,2n)).informative);T("gap example",()=>eq(gapBudget(Q(1n,4n),Q(1n,10n)).compressedDeficitGapLower,z));T("positive compressed gap",()=>cmp(gapBudget(v,Q(1n,10n)).compressedDeficitGapLower,z)>0);T("zero v gap",()=>eq(gapBudget(z,Q(1n,10n)).compressedDeficitGapLower,Q(1n,10n)));T("obstruction positive",()=>obstruction(Q(1n,4n)).isPositiveContraction);T("obstruction relative fraction",()=>eq(obstruction(Q(1n,100n)).memoryFraction,Q(100n,101n)));T("obstruction small norm",()=>eq(obstruction(Q(1n,100n)).innovationNormSquared,Q(1n,5000n)));T("obstruction nearly full memory",()=>cmp(obstruction(Q(1n,10000n)).memoryFraction,Q(99n,100n))>0);T("finite path",()=>{const a=finiteAudit();return a.minimumKernelPositive&&a.positiveSpectrumBlock&&a.identityVerified&&a.relativeCrossVerified&&a.memoryVerified&&a.tailVerified});T("scope flags",()=>!budget(v).fullPhysicalGapCertified&&!gapBudget(v,Q(1n,2n)).fullPhysicalGapCertified);T("invalid",()=>[()=>budget(Q(2n)),()=>budget(v,-1n),()=>sqrtUpper(v,0n),()=>gapBudget(v,Q(2n)),()=>obstruction(z),()=>obstruction(Q(1n,2n))].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {sqrtUpper,budget,gapBudget,obstruction,finiteAudit,audit};
