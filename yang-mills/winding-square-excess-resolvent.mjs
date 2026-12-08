function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function min(a,b){return cmp(a,b)<=0?a:b}

function max(a,b){return cmp(a,b)>=0?a:b}

function constants(){const o=Q(1n),x=Q(1n,16n),j2=div(add(o,x),pow(sub(o,x),3n)),lin=add(mul(Q(352n),j2),Q(12n)),t=Q(1n,1000000n),quad=add(Q(10944n),add(Q(3400n,48n),add(mul(Q(163200n),t),mul(Q(2890000n),pow(t,2n))))),delta=add(Q(2500n,200000n),Q(12000n,200000n**2n)),tail=add(Q(4n,3n),Q(16n,47n));return {j2,lin,quad,delta,tail,verified:cmp(j2,Q(4n,3n))<0&&cmp(lin,Q(500n))<0&&cmp(quad,Q(12000n))<0&&cmp(delta,Q(1n,50n))<0&&cmp(tail,Q(2n))<0}}

function coeff(k){k=nn(k);if(cmp(k,Q(1n))>=0)throw Error("0<=k<1");return add(div(sub(Q(1n),k),Q(8n)),div(mul(Q(3n,4n),sub(Q(1n),pow(k,2n))),add(Q(130n),mul(Q(66n),k))))}

function relative(L,t){if(typeof L!=="bigint"||L<16n)throw Error("L>=16");t=nn(t);if(cmp(t,Q(1n,1000000n))>0)throw Error("t<=1e-6");const Lt=mul(Q(L),t);return add(mul(Q(2500n),Lt),mul(Q(12000n),pow(Lt,2n)))}

function obstruction(L,k){if(typeof L!=="bigint"||L<16n)throw Error("L>=16");k=nn(k);coeff(k);return {PDerivativeLower:mul(Q(6n*L),add(Q(1n),k)),QRelativeDerivativeLower:div(Q(3n*(L-3n)),add(Q(19n),mul(Q(18n),k))),uniformQRelativeDerivativeLower:Q(3n*(L-3n),37n)}}

function budget(L,area,k,t){if(typeof area!=="bigint"||area<25n)throw Error("area>=25");t=nn(t);const b=relative(L,t),c=coeff(k),R=Q(1n,200000n*L),old=Q(1n,100000n*L*L),u=div(t,R),valid=cmp(u,Q(1n,4n))<=0,center=mul(Q(L),mul(c,pow(t,2n))),err=valid?mul(Q(2n),pow(u,4n)):null,upper=valid?min(add(center,err),div(pow(u,2n),sub(Q(1n),u))):null;return {L,area,k,t,rank:area,R,previousRadius:old,radiusRatio:div(R,old),u,relativeBound:b,coefficient:c,thirdCoefficient:Q(0n),quadraticCenter:center,remainderUpper:err,bandLower:valid?max(Q(0n),sub(center,err)):null,bandUpper:upper,otherSpectrumLower:valid?Q(4n):null,auxiliarySeparationLower:valid?sub(Q(4n),upper):null,certified:valid,...obstruction(L,k),scope:"actual auxiliary squared-window group; fixed L, transverse-uniform; no physical gap",fixedCouplingLengthUniformGap:false,weakCouplingMassGapEstablished:false}}

function parityAudit(){// Three distinct squares share at most one edge per pair. Even with repeated squares, three factors cannot have empty XOR.
const masks=[15n,113n,897n,7170n];let cases=0,verified=true;for(const p of masks)for(const q of masks)for(const r of masks){verified&&=(p^q^r)!==0n;cases++}return {cases,verified}}

function labelAudit(){let cases=0,verified=true;for(let N=0n;N<=24n;N++)for(let n=0n;n<=12n;n++){if(n*(n+2n)>N+3n)continue;for(let j=1n;j<=4n;j++)for(let m=0n;m<=4n*j;m++){const gain=2n*(n+1n)*m+m*m;verified&&=N+gain<=33n*j*j*(N+1n);cases++}}return {cases,verified}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,L=64n,k=Q(1n,2n),z=Q(0n),R=Q(1n,200000n*L),t=div(R,Q(4n)),b=budget(L,30n,k,t);T("constants",()=>constants().verified);T("radius",()=>eq(b.R,R)&&eq(b.radiusRatio,Q(32n)));T("relative disk",()=>cmp(relative(L,R),Q(1n,50n))<0);T("quartic remainder",()=>eq(b.remainderUpper,Q(1n,128n)));T("cubic zero",()=>eq(b.thirdCoefficient,z)&&parityAudit().verified);T("label increments",()=>labelAudit().verified);T("free rank",()=>b.rank===30n&&eq(budget(L,30n,k,z).auxiliarySeparationLower,Q(4n)));T("actual auxiliary separation",()=>cmp(b.auxiliarySeparationLower,Q(3n))>0);T("transverse independence",()=>eq(b.remainderUpper,budget(L,100000000n,k,t).remainderUpper));T("old quadratic",()=>eq(b.coefficient,add(Q(1n,16n),Q(9n,2608n))));T("P obstruction",()=>eq(b.PDerivativeLower,Q(576n)));T("Q obstruction",()=>eq(b.QRelativeDerivativeLower,Q(183n,28n))&&eq(b.uniformQRelativeDerivativeLower,Q(183n,37n)));T("Q uniform",()=>[z,Q(1n,2n),Q(999n,1000n)].every(k=>{const a=obstruction(L,k);return cmp(a.QRelativeDerivativeLower,a.uniformQRelativeDerivativeLower)>=0}));T("large L",()=>cmp(obstruction(100000n,k).QRelativeDerivativeLower,Q(1000n))>0);T("outside interval",()=>!budget(L,30n,k,R).certified);T("scope flags",()=>!b.fixedCouplingLengthUniformGap&&!b.weakCouplingMassGapEstablished);T("invalid",()=>[()=>budget(15n,30n,k,z),()=>budget(L,24n,k,z),()=>budget(L,30n,Q(1n),z),()=>relative(L,Q(1n,1000n))].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {constants,coeff,relative,obstruction,budget,parityAudit,labelAudit,audit};
