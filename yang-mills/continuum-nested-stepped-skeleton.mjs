function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function budget(b,B,k,aE=Q(0n)){if(typeof b!=="bigint"||b<4n||b%2n||typeof B!=="bigint"||B<b||B%b||typeof k!=="bigint"||k<1n||!Array.isArray(aE)||typeof aE[0]!=="bigint"||typeof aE[1]!=="bigint"||aE[0]<0n||aE[1]<=0n)throw Error("even b>=4, B multiple b, k>=1, aE>=0");return {b,B,k,retainedFractionUpper:min(Q(1n),Q(10n,B)),retainedFractionAtBase:Q(b**3n-(b-1n)**3n,b**3n),centralBandSquaredErrorUpper:min(Q(1n),Q(b*aE[0],aE[1])),positiveWindowBandSquaredErrorUpper:min(Q(1n),Q(6n*b*aE[0],aE[1])),spectralComparisonErrorUpper:min(Q(1n),Q(6n,k+1n)),nestedGeometryDerived:true,baseScaleRelativeObservabilityDerived:true,uniformCoarseCorrelationBoundDerived:false,physicalGapCertified:false,continuumCertified:false}}

function geometry(b,B,D=B){if(!Number.isSafeInteger(b)||b<4||b%2||!Number.isSafeInteger(B)||B<b||B%b||!Number.isSafeInteger(D)||D<B||D%B||D>12)throw Error("diagnostic scales");const N=2*D,T=2*D,h=b/2,mod=(a,n)=>(a%n+n)%n,shift=(x,i,d=1)=>x.map((v,j)=>j===i?mod(v+d,j===3?T:N):v);
function incident(x,i){let out=[[]];for(let j=0;j<3;j++){const c=Math.floor(x[j]/b),choices=i!==j&&x[j]%b===0?[mod(c-1,N/b),c]:[c];out=out.flatMap(y=>choices.map(z=>[...y,z]))}return out.flatMap(c=>{const o=c[0]%2*h,t=mod(x[3]-o,T),n=Math.floor(t/b),ts=i!==3&&t%b===0?[mod(n-1,T/b),n]:[n];return ts.map(j=>({c,t:mod(o+j*b,T)}))})}
function label(f,S){const c=f.c.map(x=>Math.floor(x*b/S)).join(","),t=f.t,odd=f.c[0]%2!==0;if(odd&&mod(t+h,S)===0)return c+"|s"+(mod(t+h,T)/S);return c+"|l"+Math.floor(t/S)}
function labels(x,i,S){return new Set(incident(x,i).map(f=>label(f,S)))}
let total=0,retB=0,retD=0,base=0,faces=0,reflected=true,nested=true,central=true,hiddenAtZero=0,hiddenAtH=0;
// Full small periodic geometry; loops over all positive edges and faces.
for(let t=0;t<T;t++)for(let z=0;z<N;z++)for(let y=0;y<N;y++)for(let x=0;x<N;x++){const p=[x,y,z,t],Ls=Array.from({length:4},(_,i)=>labels(p,i,B));for(let i=0;i<4;i++){const a=Ls[i],d=labels(p,i,D),r=labels(p,i,b);total++;base+=Number(r.size>1);retB+=Number(a.size>1);retD+=Number(d.size>1);if(d.size>1&&a.size===1||a.size>1&&r.size===1)nested=false;const q=[...p];q[3]=mod(-t-(i===3?1:0),T);if((a.size>1)!==(labels(q,i,B).size>1))reflected=false;if(i<3&&a.size===1&&t===0){hiddenAtZero++;if(![...a][0].endsWith("|s0"))central=false}if(i<3&&a.size===1&&t===h){hiddenAtH++;if(![...a][0].endsWith("|l0"))central=false}for(let j=i+1;j<4;j++){const f=[a,labels(shift(p,i),j,B),labels(shift(p,j),i,B),Ls[j]].filter(v=>v.size===1).map(v=>[...v][0]);if(new Set(f).size>1)throw Error("cross-cell hidden plaquette");faces++}}}
return {b,B,D,total,retB,retD,base,faces,hiddenAtZero,hiddenAtH,verified:nested&&reflected&&central&&hiddenAtZero>0&&hiddenAtH>0&&retB*B<=10*total&&base*b**3===total*(b**3-(b-1)**3)}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("base periodic geometry",()=>geometry(4,4).verified);T("two scale periodic geometry",()=>geometry(4,8).verified);T("nested local geometry",()=>geometry(4,4,8).verified);T("observation error independent of coarse size",()=>cmp(budget(4n,1024n,8n,Q(1n,10000n)).positiveWindowBandSquaredErrorUpper,Q(24n,10000n))===0);T("sparse coarse size",()=>cmp(budget(4n,1024n,8n).retainedFractionUpper,Q(10n,1024n))===0);T("comparison",()=>cmp(budget(4n,1024n,999n).spectralComparisonErrorUpper,Q(6n,1000n))===0);T("scope flags",()=>{const v=budget(4n,8n,1n);return v.nestedGeometryDerived&&v.baseScaleRelativeObservabilityDerived&&!v.uniformCoarseCorrelationBoundDerived&&!v.physicalGapCertified&&!v.continuumCertified});T("invalid",()=>[()=>budget(3n,8n,1n),()=>budget(4n,9n,1n),()=>budget(4n,8n,0n)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,physicalGapCertified:false,independentReviewCompleted:false}}

export {budget,geometry,audit};
