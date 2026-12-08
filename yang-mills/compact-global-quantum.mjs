function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function pos(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<=0n||x[1]<=0n)throw Error("positive rational");return Q(...x)}

function rootFloor(x,k){x=pos(x);if(typeof k!=="bigint"||k<1n||k>16n)throw Error("root degree");let lo=0n,hi=1n;while(hi**k*x[1]<=x[0])hi*=2n;while(hi-lo>1n){const m=(lo+hi)/2n;if(m**k*x[1]<=x[0])lo=m;else hi=m}return lo}

function budget(t,oddCount=1n){t=pos(t);if(typeof oddCount!=="bigint"||oddCount<1n||oddCount>3n)throw Error("odd count 1..3");const threshold=288n**6n,n=rootFloor(div(t,Q(16n**4n)),4n),valid=cmp(t,Q(threshold))>=0&&n>=1n;const bits=2n*n,cap=bits>4096n?4096n:bits,d=valid?Q(1n,1n<<cap):Q(1n),den=sub(Q(1n),mul(Q(oddCount),d)),upper=valid&&den[0]>0n?div(mul(Q(4n*oddCount),d),den):null;return {t,oddCount,threshold,groundEnergyUpperScaleCoefficient:Q(66n),confinementCoefficientSquared:Q(2n),confinementAdditiveCost:Q(6n),layers:n,decayBits:bits,materializedBits:cap,tailMassUpper:d,oddSectorVacuumDifferenceUpper:upper,conditionalOnAuxiliaryCompactKineticModel:true,fullWilsonTransferGapCertified:false}}

function radialTrial(){const norm=add(sub(Q(1n,3n),Q(2n,5n)),Q(1n,7n)),deriv=Q(4n,5n),ratio=div(mul(Q(2n),deriv),norm);return {norm,deriv,oneSiteCoefficient:ratio,totalCoefficient:add(mul(Q(3n),ratio),Q(3n))}}

function sphereIdentity(w,k){if(!Array.isArray(w)||typeof w[0]!=="bigint"||w[0]<0n||cmp(w,Q(1n))>0)throw Error("w in [0,1]");k=pos(k);const grad2=mul(Q(4n),mul(w,sub(Q(1n),w))),lap=sub(Q(4n),mul(Q(8n),w)),remainder=add(mul(div(k,Q(2n)),lap),sub(mul(mul(k,k),w),mul(div(mul(k,k),Q(4n)),grad2))),lower=sub(mul(Q(2n),k),Q(4n)),square=mul(sub(mul(k,w),Q(2n)),sub(mul(k,w),Q(2n)));return {w,k,grad2,lap,remainder,lower,square,identity:cmp(remainder,add(lower,square))===0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;T("radial normalization",()=>eq(radialTrial().norm,Q(8n,105n)));T("radial kinetic",()=>eq(radialTrial().oneSiteCoefficient,Q(21n)));T("trial coefficient",()=>eq(radialTrial().totalCoefficient,Q(66n)));T("square completion",()=>[Q(0n),Q(1n,7n),Q(1n,2n),Q(1n)].every(w=>[Q(1n,10n),Q(2n),Q(10n)].every(k=>sphereIdentity(w,k).identity)));T("root exact",()=>rootFloor(Q(16n),4n)===2n);T("root rational",()=>rootFloor(Q(255n,16n),4n)===1n);T("threshold",()=>budget(Q(288n**6n-1n)).oddSectorVacuumDifferenceUpper===null);T("valid",()=>budget(Q(288n**6n)).oddSectorVacuumDifferenceUpper!==null);T("layer budget",()=>{const t=Q(288n**6n),b=budget(t);return (16n*b.layers)**4n<=t[0]});T("certified coercivity",()=>{const z=288n;return 6n+66n*z*z<=z*z*z/4n});T("capped upper safe",()=>{const b=budget(Q(10n**40n),3n);return b.materializedBits===4096n&&b.decayBits>=b.materializedBits});T("sector ratio",()=>{const b=budget(Q(288n**6n),3n);return eq(b.oddSectorVacuumDifferenceUpper,div(mul(Q(12n),b.tailMassUpper),sub(Q(1n),mul(Q(3n),b.tailMassUpper))))});T("three sectors cost more",()=>cmp(budget(Q(288n**6n),3n).oddSectorVacuumDifferenceUpper,budget(Q(288n**6n)).oddSectorVacuumDifferenceUpper)>0);T("scope flags",()=>!budget(Q(288n**6n)).fullWilsonTransferGapCertified);T("invalid",()=>[()=>budget(Q(0n)),()=>budget(Q(1n),0n),()=>budget(Q(1n),4n),()=>rootFloor(Q(1n),0n),()=>sphereIdentity(Q(2n),Q(1n))].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,radialTrial,sphereIdentity,audit};
