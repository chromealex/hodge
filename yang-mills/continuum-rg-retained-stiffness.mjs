function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function max(x,y){return cmp(x,y)>=0?x:y}

function budget(beta,B){beta=nn(beta);if(typeof B!=="bigint"||B<4n)throw Error("B>=4");const k=beta[0]/(2n*beta[1]),used=k>4096n?4096n:k,expBound=Q(1n,2n**used),influence=max(Q(0n),sub(Q(1n),mul(Q(16n),expBound))),row=mul(Q(6n),influence),norm=mul(Q(1536n),beta);return {beta,B,retainedTemporalWitnessDensityAmongTemporalLinks:Q(1n,B**3n),conditionalLogOscillationAtIdentity:mul(Q(12n),beta),gaugeInvariantInteractionNormLower:norm,arbitraryInteractionNormLower:mul(Q(24n),beta),singleInfluenceLower:influence,dobrushinRowLower:row,stage16SmallNormExcluded:cmp(norm,Q(1n,32n))>0,rawDobrushinCriterionExcluded:cmp(row,Q(1n))>=0,scope:"original raw retained links; product Haar reference; gauge invariant interaction supports, girth at least four",physicalQuotientGapExcluded:false,actualPhysicalGapCertified:false,continuumCertified:false}}

function cancelAudit(){const z=Q(0n),one=Q(1n),minus=Q(-1n),p=Q(1n,2n),m=Q(-1n,2n);const I=[one,z,z,z],N=[minus,z,z,z],v=[m,p,p,p],w=[m,m,m,m],qs=[I,N,I,v,w];const sum=qs.reduce((s,q)=>s.map((a,i)=>add(a,q[i])),[z,z,z,z]),norm=q=>q.reduce((s,x)=>add(s,mul(x,x)),z);return {unit:qs.every(q=>cmp(norm(q),one)===0),zero:sum.every(x=>x[0]===0n),verified:qs.every(q=>cmp(norm(q),one)===0)&&sum.every(x=>x[0]===0n)}}

function geometry(b,B){if(!Number.isSafeInteger(b)||b<4||b%2||!Number.isSafeInteger(B)||B<b||B%b||B>16)throw Error("diagnostic scales");const N=2*B,T=2*B,h=b/2,mod=(a,n)=>(a%n+n)%n,shift=(x,i,d=1)=>x.map((v,j)=>j===i?mod(v+d,j===3?T:N):v);
function incident(x,i){let out=[[]];for(let j=0;j<3;j++){const c=Math.floor(x[j]/b),choices=i!==j&&x[j]%b===0?[mod(c-1,N/b),c]:[c];out=out.flatMap(y=>choices.map(z=>[...y,z]))}return out.flatMap(c=>{const o=c[0]%2*h,t=mod(x[3]-o,T),n=Math.floor(t/b),ts=i!==3&&t%b===0?[mod(n-1,T/b),n]:[n];return ts.map(j=>({c,t:mod(o+j*b,T)}))})}
function label(f){const c=f.c.map(x=>Math.floor(x*b/B)).join(","),t=f.t,odd=f.c[0]%2!==0;if(odd&&mod(t+h,B)===0)return c+"|s"+(mod(t+h,T)/B);return c+"|l"+Math.floor(t/B)}
const retained=(x,i)=>new Set(incident(x,i).map(label)).size>1,key=(x,i)=>x.join(",")+":"+i;
let witnesses=0,faces=0;
for(let t=0;t<T;t++)for(let x=0;x<N;x+=B)for(let y=0;y<N;y+=B)for(let z=0;z<N;z+=B){const p=[x,y,z,t],opposite=new Set();if(!retained(p,3))throw Error("temporal witness omitted");for(let i=0;i<3;i++)for(const d of [-1,1]){const v=shift(p,i,d),base=d===1?p:v;if(!retained(v,3)||!retained(base,i)||!retained(shift(base,3),i))throw Error("witness face not wholly retained");opposite.add(key(v,3));faces++}if(opposite.size!==6)throw Error("staple controls not distinct");witnesses++}
return {b,B,witnesses,faces,verified:witnesses===8*T&&faces===6*witnesses}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("five unit staples cancel",()=>cancelAudit().verified);for(const [b,B] of [[4,4],[4,8],[4,16],[6,12]])T("untouched faces periodic "+b+"/"+B,()=>geometry(b,B).verified);T("exact norm lower",()=>cmp(budget(Q(8n),128n).gaugeInvariantInteractionNormLower,Q(12288n))===0);T("large block same obstruction",()=>cmp(budget(Q(10n),4n).gaugeInvariantInteractionNormLower,budget(Q(10n),1000000000n).gaugeInvariantInteractionNormLower)===0);T("raw influence nontrivial",()=>{const v=budget(Q(20n),1024n);return v.rawDobrushinCriterionExcluded&&cmp(v.dobrushinRowLower,Q(5n))>0});T("zero coupling honest",()=>!budget(Q(0n),4n).stage16SmallNormExcluded&&!budget(Q(0n),4n).rawDobrushinCriterionExcluded);T("scope flags",()=>{const v=budget(Q(100n),128n);return !v.physicalQuotientGapExcluded&&!v.actualPhysicalGapCertified&&!v.continuumCertified});T("invalid",()=>[()=>budget(Q(-1n),4n),()=>budget(Q(1n),3n),()=>geometry(4,5)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualPhysicalGapCertified:false,independentReviewCompleted:false}}

export {budget,cancelAudit,geometry,audit};
