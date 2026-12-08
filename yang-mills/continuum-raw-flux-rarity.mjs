function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function cap(x){return cmp(x,Q(1n))>0?Q(1n):x}

function floorLogRecip(x){x=nn(x);if(!x[0]||cmp(x,Q(1n))>0)throw Error("0<x<=1");let k=BigInt(x[1].toString(2).length-x[0].toString(2).length);if((x[0]<<k)>x[1])k--;return k}

function budget(b,beta,r=Q(1n)){if(typeof b!=="bigint"||b<8n||b%2n)throw Error("even b>=8");beta=nn(beta);r=nn(r);if(!r[0]||cmp(r,Q(1n))>0)throw Error("0<r<=1");const m=b**3n/4n,field=add(Q(1n),mul(Q(6n),beta)),chord=Q(9n,b*b),u=cap(mul(Q(16n),mul(mul(field,field),mul(chord,mul(chord,chord))))),k=floorLogRecip(u),power=k*m/2n-m-2n,exponent=power>0n?power:0n,used=exponent>4096n?4096n:exponent,p=Q(1n,2n**used);return {b,beta,r,blockFaces:b**3n,independentClassSize:m,thresholdDefect:Q(40n,b**4n),meanDefectThreshold:Q(20n,b**4n),chord,oneFaceUpper:u,dyadicSingleExponent:k,symbolicEventExponent:exponent,materializedExponent:used,uniformEntryUpper:p,lowBandMassUpper:cap(div(p,r)),relativeInteriorEnergyFactorUpper:p,scope:"raw low-curvature xy block, not post-flow event; actual finite Wilson conditional law",posteriorCertified:false,physicalGapCertified:false,continuumCertified:false}}

function geometry(b,m){if(!Number.isSafeInteger(b)||b<2||b%2||b>16||!Number.isSafeInteger(m)||m<2||m>3)throw Error("small compatible geometry");const L=b*m,idx=(x,y,z,mu)=>(((z%L)*L+y%L)*L+x%L)*3+mu,sets=Array.from({length:4},()=>new Set());for(let x=0;x<b;x++)for(let y=0;y<b;y++)for(let z=0;z<b;z++)sets[2*(y%2)+z%2].add(idx(x,y,z,0));let maxCount=0,privateOK=true;for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){const base=[x,y,z],edge=(s,mu)=>idx(...s,mu),shift=(s,i)=>s.map((v,j)=>v+(i===j?1:0));for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){const es=[edge(base,i),edge(shift(base,i),j),edge(shift(base,j),i),edge(base,j)];for(const set of sets)maxCount=Math.max(maxCount,es.filter(e=>set.has(e)).length);if(i===0&&j===1&&x<b&&y<b&&z<b)privateOK&&=es.filter(e=>sets[2*(y%2)+z%2].has(e)).length===1}}return {b,L,classSizes:sets.map(s=>s.size),maxCount,privateOK,verified:maxCount===1&&privateOK&&sets.every(s=>s.size===b**3/4)}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;T("log reciprocals",()=>[[1n,1n,0n],[1n,2n,1n],[3n,8n,1n],[1n,16n,4n],[1n,17n,4n]].every(([a,b,k])=>floorLogRecip(Q(a,b))===k));for(const [b,m] of [[2,2],[4,2],[6,3],[8,2],[12,2]])T("geometry "+b+"/"+m,()=>geometry(b,m).verified);const v=budget(1024n,Q(100n),Q(1n,2n));T("moment threshold",()=>eq(v.thresholdDefect,Q(40n,1024n**4n))&&cmp(mul(v.chord,v.chord),Q(80n,1024n**4n))>0);T("exponential volume bound",()=>v.dyadicSingleExponent>=4n&&v.symbolicEventExponent>=v.independentClassSize-2n);T("weighted spectral",()=>eq(v.lowBandMassUpper,mul(Q(2n),v.uniformEntryUpper)));T("outward materialization",()=>v.materializedExponent===4096n&&v.symbolicEventExponent>v.materializedExponent);T("vacuous regime",()=>eq(budget(8n,Q(100000n)).uniformEntryUpper,Q(1n)));T("scope flags",()=>!v.posteriorCertified&&!v.physicalGapCertified&&!v.continuumCertified);T("invalid",()=>[()=>budget(7n,Q(1n)),()=>budget(8n,Q(-1n)),()=>budget(8n,Q(1n),Q(0n)),()=>geometry(3,2)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,geometry,audit};
