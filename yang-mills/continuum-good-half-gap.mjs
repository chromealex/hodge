function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function cap(x){return cmp(x,Q(1n))>0?Q(1n):x}

function floorLogRecip(x){x=nn(x);if(!x[0]||cmp(x,Q(1n))>0)throw Error("0<x<=1");let k=BigInt(x[1].toString(2).length-x[0].toString(2).length);if((x[0]<<k)>x[1])k--;return k}

function correlation(p){p=nn(p);if(cmp(p,Q(1n))>=0)return {p,q:Q(1n),conditionalSumGapLower:Q(0n),conditionalAverageGapLower:Q(0n)};const q=cap(div(add(p,mul(p,p)),sub(Q(1n),p))),g=sub(Q(1n),q);return {p,q,conditionalSumGapLower:g,conditionalAverageGapLower:div(g,Q(2n))}}

function budget(b,beta){if(typeof b!=="bigint"||b<8n||b%2n)throw Error("even b>=8");beta=nn(beta);const h=b/2n,m=h*h*(h-1n),field=add(Q(1n),mul(Q(6n),beta)),chord=Q(30n,b*b),u=cap(mul(Q(16n),mul(mul(field,field),mul(chord,mul(chord,chord))))),k=floorLogRecip(u),e=k*m/2n-m,exponent=e>0n?e:0n,used=exponent>4096n?4096n:exponent,p=Q(1n,2n**used);return {b,beta,halfSize:m,selectedSize:2n*m,thresholdDefect:Q(1280n,3n*b**4n),chord,oneFaceUpper:u,symbolicExponent:exponent,materializedExponent:used,...correlation(p),scope:"actual conditional good-region two-half refresh; not full physical gap",physicalGapCertified:false,continuumCertified:false}}

function geometry(b,m){if(!Number.isSafeInteger(b)||b<2||b%2||b>12||!Number.isSafeInteger(m)||m<2||m>3)throw Error("small compatible geometry");const L=b*m,idx=(x,y,z,mu)=>(((z%L)*L+y%L)*L+x%L)*3+mu,block=(x,y,z)=>`${Math.floor(x/b)},${Math.floor(y/b)},${Math.floor(z/b)}`;const sel=new Map(),cnt=[0,0];for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)if(y%b>=2&&y%2===0&&z%2===0){const id=idx(x,y,z,0);sel.set(id,{block:block(x,y,z),half:x%2});cnt[x%2]++}let independent=true,local=true,baseFaces=0;for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){const v=[x,y,z],edge=(s,mu)=>idx(...s,mu),shift=(s,i)=>s.map((w,j)=>w+(i===j?1:0));for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){const es=[edge(v,i),edge(shift(v,i),j),edge(shift(v,j),i),edge(v,j)];const hit=es.filter(e=>sel.has(e));independent&&=hit.length<=1;if(i===0&&j===1){local&&=hit.every(e=>sel.get(e).block===block(x,y,z));if(sel.has(es[0])){baseFaces++;local&&=hit.length===1}}}}const target=(b/2)**2*(b/2-1)*m**3;return {b,L,counts:cnt,independent,local,baseFaces,verified:independent&&local&&cnt.every(x=>x===target)&&baseFaces===2*target}}

function finiteAudit(n=8){if(!Number.isSafeInteger(n)||n<4||n>128)throw Error("n=4..128");const p=Q(1n,BigInt(n)),c=correlation(p),variance=Q(BigInt(n-1),BigInt(n*n)),cov=Q(-1n,BigInt(n*n)),actual=Q(1n,BigInt(n-1));return {p,bound:c.q,actual,variance,cov,verified:cmp(actual,c.q)<=0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;T("reciprocal logs",()=>[[1n,1n,0n],[1n,2n,1n],[3n,8n,1n],[1n,17n,4n]].every(([a,b,k])=>floorLogRecip(Q(a,b))===k));for(const [b,m] of [[4,2],[6,2],[8,2],[10,2],[8,3]])T("geometry "+b+"/"+m,()=>geometry(b,m).verified);const v=budget(1024n,Q(100n));T("half size",()=>v.halfSize===512n**2n*511n&&v.halfSize%2n===0n);T("threshold",()=>cmp(mul(v.chord,v.chord),mul(Q(2n),v.thresholdDefect))>0);T("gap at p=1/16",()=>eq(correlation(Q(1n,16n)).conditionalSumGapLower,Q(223n,240n)));T("large b",()=>cmp(v.conditionalAverageGapLower,Q(49n,100n))>0);T("vacuous",()=>eq(budget(8n,Q(100000n)).conditionalSumGapLower,Q(0n)));for(const k of [4,8,32])T("finite missing diagonal "+k,()=>finiteAudit(k).verified);T("scope flags",()=>!v.physicalGapCertified&&!v.continuumCertified);T("invalid",()=>[()=>budget(7n,Q(1n)),()=>budget(8n,Q(-1n)),()=>geometry(3,2),()=>correlation(Q(-1n))].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,correlation,geometry,finiteAudit,audit};
