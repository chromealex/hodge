function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||b===0n)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function ceil(x){return (x[0]+x[1]-1n)/x[1]}

function floor(x){return x[0]>=0n?x[0]/x[1]:(x[0]-x[1]+1n)/x[1]}

function budget(beta,V,B,q){beta=nn(beta);q=nn(q);if(!beta[0]||typeof V!=="bigint"||V<1n||typeof B!=="bigint"||B<1n||cmp(q,Q(1n))>=0)throw Error("beta>0,V,B positive,0<=q<1");const M=3n*V,N=ceil(mul(Q(5n*M),beta)),rate=sub(Q(N+1n),mul(Q(2n*M),beta)),e=floor(rate),used=e>4096n?4096n:e,tail=Q(1n,2n**used);const sufficient=cmp(tail,q)<=0;return {beta,V,M,B,proposedBlockedRatio:q,totalOccupationCutoff:N,maximumWalkLength:V*N,tailUpper:tail,tailExponent:e,tailBelowProposedBlockedRatio:sufficient,conditionalConclusion:"if every retained weighted single-walk probe has limsup n-th root of its centered B-step autocorrelation <= q, centered blocked norm <= max(q,p_N^B)",conditionalBlockedNormUpper:cmp(tail,q)<=0?q:tail,actualCorrelationRateInputVerified:false,actualWeakCouplingGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function qm(a,b){const [w,x,y,z]=a,[s,i,j,k]=b;return [sub(sub(sub(mul(w,s),mul(x,i)),mul(y,j)),mul(z,k)),add(add(mul(w,i),mul(x,s)),sub(mul(y,k),mul(z,j))),add(add(mul(w,j),mul(y,s)),sub(mul(z,i),mul(x,k))),add(add(mul(w,k),mul(z,s)),sub(mul(x,j),mul(y,i)))]}

function qc(a){return[a[0],...a.slice(1).map(x=>Q(-x[0],x[1]))]}

function wordProduct(a,b){return [...a,...b]}

function invWord(a){return a.slice().reverse().map(x=>-x)}

function expandTraceProduct(words){let terms=[{word:[],w:Q(1n)}];for(const u of words){terms=terms.flatMap(t=>[{word:wordProduct(t.word,u),w:mul(t.w,Q(1n,2n))},{word:wordProduct(t.word,invWord(u)),w:mul(t.w,Q(1n,2n))}])}return terms}

function evalWord(word,qs){const z=Q(0n);return word.reduce((p,i)=>qm(p,i>0?qs[i-1]:qc(qs[-i-1])),[Q(1n),z,z,z])}

function traceAudit(){const z=Q(0n),qs=[[Q(3n,5n),Q(4n,5n),z,z],[Q(5n,13n),z,Q(12n,13n),z],[Q(0n),z,z,Q(1n)]],words=[[1,2],[-2,3,1],[2,2,-3],[-1,3]],t=expandTraceProduct(words),lhs=words.reduce((p,w)=>mul(p,evalWord(w,qs)[0]),Q(1n)),rhs=t.reduce((p,v)=>add(p,mul(v.w,evalWord(v.word,qs)[0])),Q(0n)),sum=t.reduce((p,v)=>add(p,v.w),Q(0n)),parity=w=>w.reduce((p,x)=>p^(1<<(Math.abs(x)-1)),0),target=words.reduce((p,w)=>p^parity(w),0);return {terms:t.length,verified:cmp(lhs,rhs)===0&&cmp(sum,Q(1n))===0&&t.every(v=>parity(v.word)===target&&v.word.length===words.reduce((s,w)=>s+w.length,0))}}

function finiteDetectionAudit(){// diagonal positive contraction, one retained probe, one omitted direction
 const p=Q(1n,100n),r=Q(9n,10n),u=Q(1n,2n);
 const visible=[r,Q(0n)],hidden=[Q(0n),p],retained=[r,Q(0n)];
 return {verified:cmp(sub(visible[0],retained[0]),Q(0n))===0&&cmp(hidden[1],p)===0&&cmp(r,p)>0&&cmp(u,p)>0,hiddenSlowModeIfNotComplete:Q(99n,100n)}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("exact SU2 signed word expansion and seam parity",()=>traceAudit().verified);T("retained spectral detection toy",()=>finiteDetectionAudit().verified);T("cutoff length and tail",()=>{const v=budget(Q(2n),64n,10n,Q(1n,2n));return v.totalOccupationCutoff===1920n&&v.maximumWalkLength===122880n&&v.tailExponent===1153n&&v.tailBelowProposedBlockedRatio});T("large volume symbolic tail",()=>budget(Q(100n),1000000000n,1n,Q(1n,2n)).tailExponent===900000000001n);T("zero proposed ratio honest",()=>!budget(Q(1n),1n,1n,Q(0n)).tailBelowProposedBlockedRatio);T("scope flags",()=>{const v=budget(Q(1n),64n,1n,Q(1n,2n));return !v.actualCorrelationRateInputVerified&&!v.actualWeakCouplingGapCertified&&!v.continuumCertified});T("invalid",()=>[()=>budget(Q(0n),1n,1n,Q(1n,2n)),()=>budget(Q(1n),0n,1n,Q(1n,2n)),()=>budget(Q(1n),1n,0n,Q(1n,2n)),()=>budget(Q(1n),1n,1n,Q(1n))].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualWeakCouplingGapCertified:false,independentReviewCompleted:false}}

export {budget,expandTraceProduct,traceAudit,audit};
