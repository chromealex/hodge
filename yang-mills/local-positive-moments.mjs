import {Q,add,sub,mul,div,cmp,pow,neg,min,max,serialize} from "./two-plaquettes.mjs";
import {logBounds} from "./uv-bridge.mjs";
export function rat(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[1]<=0n)throw Error("rational pair required");return Q(...x)}

export function nn(x){x=rat(x);if(x[0]<0n)throw Error("nonnegative required");return x}

export function pos(x){x=nn(x);if(!x[0])throw Error("positive required");return x}

export function count(n,lo=1n){if(typeof n!=="bigint"||n<lo)throw Error("integer budget");return n}

export function ceilQ(x){x=nn(x);return (x[0]+x[1]-1n)/x[1]}

export function ceilLog2(n){count(n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

export function sum(xs){return xs.reduce(add,Q(0n))}

export function geometry(sizes){if(!Array.isArray(sizes)||sizes.length>4096)throw Error("component list budget");sizes=sizes.map(x=>count(x));return {sizes,links:sizes.reduce((a,b)=>a+b,0n),largest:sizes.reduce((a,b)=>a>b?a:b,0n)}}

export function localBuffer(beta,sizes,j,K=24){
 beta=pos(beta);count(j);const g=geometry(sizes);if(!Number.isSafeInteger(K)||K<4||K>64)throw Error("log precision 4..64");
 if(!g.links)return {...g,beta,j,K,marginExponent:0n,dampingBits:0n,buffer:1n,relativeErrorExponent:j,actualConditionalBound:true};
 const k=ceilQ(div(mul(Q(2n*g.largest),beta),logBounds(Q(2n),K)[0])),h=ceilLog2(ceilQ(max(Q(1n),mul(Q(8n*g.links),beta))))+j+2n,n=k<=4096n?1n+(h<<k):null;
 return {...g,beta,j,K,marginExponent:k,dampingBits:h,buffer:n,bufferExpression:"1 + "+h+" * 2^"+k,relativeErrorExponent:j,actualConditionalBound:true,scope:"fixed retained environment; only components touched by nonnegative core integrand; no exterior-marginal estimate"};
}

export function localTaylor(beta,links,n,lag,j){
 beta=pos(beta);count(links,0n);count(n);count(lag,0n);count(j);
 const sites=lag+2n*n+1n,terms=links*(5n*sites-1n);
 if(!terms)return {beta,links,n,lag,j,terms,firstOmittedDegree:1n,perFactorDegree:0n};
 const m=[1n,ceilQ(mul(Q(16n),beta)),ceilLog2(terms)+j+1n].reduce((a,b)=>a>b?a:b);
 return {beta,links,n,lag,j,terms,firstOmittedDegree:m,perFactorDegree:m-1n,scope:"free-end component integral only; spatial factors touching component plus temporal bonds; exact integration required"};
}

export function relativeProduct(j,k){count(j);count(k);if(j>4096n||k>4096n)throw Error("materialized error exponent <=4096");const e=Q(1n,1n<<j),d=Q(1n,1n<<k),lo=mul(sub(Q(1n),e),sub(Q(1n),d)),hi=mul(add(Q(1n),e),add(Q(1n),d));return {j,k,lower:lo,upper:hi,relativeError:max(sub(Q(1n),lo),sub(hi,Q(1n))),conditionalOnExactExteriorLaw:true,fullYangMillsGapCertified:false}}

export function plan(beta,sizes,j,lag,K=24){count(lag,0n);const w=localBuffer(beta,sizes,j,K),t=w.buffer===null?null:localTaylor(beta,w.links,w.buffer,lag,j);return {window:w,localPolynomial:t,comparison:j<=4096n?relativeProduct(j,j):null,actualConditionalBound:true,fullYangMillsGapCertified:false,scope:"conditional local positive pair integral with exact retained environment; not unconditional finite-volume approximation"}}

export function verifyPlan(beta,sizes,j,lag,c){try{return serialize(c)===serialize(plan(beta,sizes,j,lag,c.window.K))}catch{return false}}

export function bond(a,x,y){return x===y?a:div(Q(1n),a)}

export function law(a,n,lag,sites,left=null,right=null){
 a=pos(a);if(cmp(a,Q(1n))<0||!Number.isSafeInteger(n)||n<1||n>16||!Number.isSafeInteger(lag)||lag<1||lag>8||sites.length!==2*n+lag+1||sites.some(s=>s.length!==2))throw Error("binary chain diagnostic budget");
 const N=sites.length;sites=sites.map(s=>s.map(pos));let l=sites[0].map((w,x)=>left===null||left===x?w:Q(0n)),r=sites[N-1].map((w,x)=>right===null||right===x?w:Q(0n));
 for(let t=1;t<=n;t++)l=[0,1].map(y=>mul(sites[t][y],sum(l.map((w,x)=>mul(w,bond(a,x,y))))));
 for(let t=N-2;t>=n+lag;t--)r=[0,1].map(x=>mul(sites[t][x],sum(r.map((w,y)=>mul(w,bond(a,x,y))))));
 let H=[[Q(1n),Q(0n)],[Q(0n),Q(1n)]];
 for(let t=n+1;t<=n+lag;t++)H=H.map(row=>[0,1].map(y=>mul(t===n+lag?Q(1n):sites[t][y],sum(row.map((w,x)=>mul(w,bond(a,x,y)))))));
 const raw=H.flatMap((row,x)=>row.map((w,y)=>mul(w,mul(l[x],r[y])))),Z=sum(raw);return raw.map(x=>div(x,Z));
}

export function endpointAudit(n=4,lag=2,a=Q(2n)){
 const sites=Array.from({length:2*n+lag+1},(_,i)=>[Q(BigInt(i%3+1)),Q(BigInt((i+1)%5+1))]),free=law(a,n,lag,sites),rows=[];for(let x=0;x<2;x++)for(let y=0;y<2;y++)rows.push(law(a,n,lag,sites,x,y));
 const a2=pow(a,2),theta=div(sub(a2,Q(1n)),add(a2,Q(1n))),d=mul(mul(Q(8n),logBounds(a,24)[1]),pow(theta,n-1));let ratio=Q(1n);
 for(const x of rows)for(const y of [...rows,free])for(let i=0;i<4;i++){ratio=max(ratio,div(x[i],y[i]));ratio=max(ratio,div(y[i],x[i]))}
 if(cmp(logBounds(ratio,24)[1],d)>0&&cmp(ratio,Q(1n))!==0)throw Error("endpoint relative comparison");
 const obs=[Q(0n),Q(1n),Q(1n),Q(0n)],E=x=>sum(x.map((w,i)=>mul(w,obs[i]))),values=rows.map(E),ref=E(free);
 if(values.some(v=>cmp(v,mul(ratio,ref))>0||cmp(v,div(ref,ratio))<0))throw Error("positive integrand comparison");
 return {n,lag,a,theta,free,rows,observedRatioUpper:ratio,analyticLogRatioUpper:d,referenceDifference:ref,verified:true,scope:"exact rational binary chains with inhomogeneous site weights; not Wilson spectrum"};
}

export function exteriorObstruction(r){r=nn(r);if(cmp(r,Q(1n))>=0)throw Error("ratio <1");return {hiddenConditionalComparisonError:Q(0n),retainedEigenvalue:r,fullDeficit:sub(Q(1n),r),scope:"product of independent hidden refresh and slow retained binary Markov chain; exact hidden mixing does not imply full gap"}}
