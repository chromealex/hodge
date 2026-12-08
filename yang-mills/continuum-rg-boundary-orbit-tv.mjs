function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function pos(x){return cmp(x,Q(0n))>=0?x:Q(0n)}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function budget(beta,B,entropy){beta=nn(beta);entropy=nn(entropy);if(cmp(beta,Q(8n))<0||typeof B!=="bigint"||B<4n||B%2n)throw Error("beta>=8, even B>=4");const R=pos(sub(mul(Q(7n,32n),beta),mul(Q(24n),entropy))),k=R[0]/R[1],j=k>4096n?4096n:k,meanTail=min(Q(1n),div(mul(Q(48n),entropy),mul(Q(7n),beta))),p=min(meanTail,Q(1n,2n**j)),m=B*B/4n,h=m>4096n?4096n:m,haar=Q(15n**h,16n**h);return {beta,B,entropyUpper:entropy,entropyInputVerified:false,spatialPlaquetteSignTailExponent:R,badProbabilityUpper:p,disjointRetainedPlaquettes:m,haarLowerTailUpper:haar,orbitAndRawTotalVariationLower:pos(sub(sub(Q(1n),mul(Q(4n),p)),haar)),scope:"actual Stage218 stepped skeleton with compatible fine periodic extents divisible by four; inherited Stage18/53 entropy bounds",actualBoundaryCorrelationUpperProved:false,physicalGapCertified:false,continuumCertified:false}}

function packing(B){if(!Number.isSafeInteger(B)||B<4||B>128||B%2)throw Error("even B 4..128");const used=new Set();let faces=0;for(let x=0;x<B;x+=2)for(let y=0;y<B;y+=2){for(const [a,b] of [[x,y],[x+1,y],[x+1,y+1],[x,y+1]]){const id=a+B*b;if(used.has(id))throw Error("overlap");used.add(id)}faces++}return {B,faces,vertices:used.size,verified:4*faces===B*B&&used.size===B*B}}

function binomialAudit(){for(let m=4n;m<=64n;m+=4n){let count=0n,choose=1n;for(let k=0n;k<=m/4n;k++){count+=choose;choose=choose*(m-k)/(k+1n)}if(cmp(Q(count,2n**m),Q(15n**m,16n**m))>0)return false}return true}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};for(const B of [4,8,16,32,64])T("disjoint retained packing "+B,()=>packing(B).verified);T("fair-sign binomial upper",()=>binomialAudit());T("weak coupling separation",()=>cmp(budget(Q(10000n),1024n,Q(10n)).orbitAndRawTotalVariationLower,Q(99n,100n))>0);T("weak finite bound honest",()=>budget(Q(8n),4n,Q(6n)).orbitAndRawTotalVariationLower[0]===0n);T("scope flags",()=>{const v=budget(Q(10000n),1024n,Q(10n));return !v.actualBoundaryCorrelationUpperProved&&!v.physicalGapCertified&&!v.continuumCertified&&!v.entropyInputVerified});T("invalid",()=>[()=>budget(Q(7n),4n,Q(1n)),()=>budget(Q(8n),3n,Q(1n)),()=>budget(Q(8n),4n,Q(-1n)),()=>packing(5)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,physicalGapCertified:false,independentReviewCompleted:false}}

export {budget,packing,binomialAudit,audit};
