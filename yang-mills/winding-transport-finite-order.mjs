function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function factorial(n){let a=1n;for(let i=2n;i<=n;i++)a*=i;return a}

function local(j,b){if(typeof j!=="bigint"||j<1n)throw Error("positive order");b=nn(b);const s=4n*j,R=2n*j+4n,J=mul(Q(3n),b);return {j,s,R,minimumL:2n*R+2n,skew:mul(Q(1n+3n*s),b),normalIncidence:J,defectRelative:mul(Q(2n+6n*s*(2n*R+1n)**3n),J),backgroundPerLength:mul(Q(9n*s*s),J)}}

function recurrence(input){if(!Array.isArray(input)||input.length<1||input.length>16)throw Error("1..16 supplied metric incidence bounds");const n=input.length,B=[Q(0n),...input.map(nn)],records=[];for(let j=1;j<=n;j++){const old=B.slice(),r=local(BigInt(j),old[j]);records.push({...r,inputIncidence:old[j]});B[j]=r.normalIncidence;for(let k=j+1;k<=n;k++){let v=old[k];for(let h=1;h*j<=k;h++){const m=k-h*j;if(m===0){let a=mul(Q(2n),old[j]);for(let l=2;l<=h;l++)a=mul(a,mul(Q(8n*BigInt(l*j)),r.skew));v=add(v,div(a,Q(factorial(BigInt(h)))))}else{let a=old[m];for(let l=1;l<=h;l++)a=mul(a,mul(Q(8n*BigInt(m+l*j)),r.skew));v=add(v,div(a,Q(factorial(BigInt(h)))))}}B[k]=v}}return {records,finalIncidence:B.slice(1),scope:"upper-majorant recursion from supplied metric bounds; not actual coefficient norms or a convergence certificate"}}

function budget(L,area,t,C,B,center,kappa=Q(1n)){if(!Array.isArray(C)||C.length<1||C.length>16)throw Error("1..16 verified relative bounds");const n=BigInt(C.length);if(typeof L!=="bigint"||L<local(n,Q(1n)).minimumL||typeof area!=="bigint"||area<25n)throw Error("longitudinal size or area");t=nn(t);B=nn(B);kappa=nn(kappa);if(!kappa[0]||cmp(t,Q(1n,1000000n))>0)throw Error("t<=1e-6 and positive kappa");if(!Array.isArray(center)||typeof center[0]!=="bigint"||typeof center[1]!=="bigint"||center[1]<=0n)throw Error("verified center");const eps=mul(B,pow(t,n+1n)),alpha=sub(sub(Q(1n),C.reduce((s,c,i)=>add(s,mul(nn(c),pow(t,BigInt(i+1)))),Q(0n))),eps),err=mul(Q(3n*L),eps),raw=sub(mul(Q(6n),alpha),mul(Q(2n),err)),valid=cmp(alpha,Q(0n))>0,gap=valid?(cmp(raw,Q(0n))>0?raw:Q(0n)):null;return {n,L,area,t,rank:area,center,alpha,backgroundRemainder:err,bandLower:valid?sub(center,err):null,bandUpper:valid?add(center,err):null,complementLower:valid?sub(add(center,mul(Q(6n),alpha)),err):null,dimensionlessBandSeparation:gap,physicalBandSeparation:gap?div(gap,mul(Q(2n),kappa)):null,isolatedRankCertified:!!gap&&cmp(gap,Q(0n))>0,scope:"conditional finite-order spectral budget; caller must verify constants, center and applicability",fixedCouplingLengthUniformGap:false,weakCouplingMassGapEstablished:false}}

function cubicCenter(L,t){if(typeof L!=="bigint"||L<18n)throw Error("L>=18");t=nn(t);return sub(Q(3n*L),mul(Q(L,21n),pow(t,2n)))}

function spectralRatioAudit(){let count=0,verified=true;for(let a=1n;a<=60n;a++)for(let d=1n;d<=20n;d++){const E=a+d;verified&&=E<=d*(a+1n)&&a<=d*(a+1n)&&a*E<=d*d*(a+1n)**2n;count++}return {count,verified}}

function parityAudit(){const p=[15n,113n,897n,7170n];let count=0,verified=true;for(const a of p)for(const b of p)for(const c of p){verified&&=(a^b^c)!==0n;count++}return {count,verified}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,z=Q(0n),o=Q(1n),t=Q(1n,10n**9n),L=64n;T("local ratios",()=>spectralRatioAudit().verified);T("cubic face parity",()=>parityAudit().verified);T("support unchanged",()=>local(3n,o).s===12n&&local(3n,o).minimumL===22n);T("generator budget",()=>eq(local(3n,o).skew,Q(37n)));T("zero families",()=>recurrence([z,z,z]).finalIncidence.every(v=>eq(v,z)));const r=recurrence([o,z,z,z,z,z]);T("first removal",()=>eq(r.finalIncidence[0],Q(3n)));T("second bound",()=>cmp(r.records[1].inputIncidence,Q(0n))>0);T("majorant growth",()=>r.records.slice(2).every((v,i)=>cmp(v.inputIncidence,mul(Q(8n*v.j*3n),r.records[i+1].skew))>=0));const b=budget(L,30n,t,[o,o,o],o,cubicCenter(L,t));T("free rank",()=>b.rank===30n);T("cubic center",()=>eq(b.center,sub(Q(192n),Q(64n,21n*10n**18n))));T("quartic remainder",()=>eq(b.backgroundRemainder,Q(192n,10n**36n)));T("free gap",()=>eq(budget(L,30n,z,[o,o,o],o,cubicCenter(L,z)).dimensionlessBandSeparation,Q(6n)));T("area uniform",()=>eq(b.dimensionlessBandSeparation,budget(L,1000000n,t,[o,o,o],o,b.center).dimensionlessBandSeparation));T("units",()=>eq(budget(L,30n,t,[o,o,o],o,b.center,Q(2n)).physicalBandSeparation,div(b.physicalBandSeparation,Q(2n))));T("scope flags",()=>!b.fixedCouplingLengthUniformGap&&!b.weakCouplingMassGapEstablished);T("invalid",()=>[()=>recurrence([]),()=>local(0n,o),()=>budget(20n,30n,t,[o,o,o],o,b.center),()=>budget(L,24n,t,[o],o,b.center)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {local,recurrence,budget,cubicCenter,spectralRatioAudit,parityAudit,audit};
