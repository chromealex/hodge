function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function max(x,y){return cmp(x,y)>=0?x:y}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function count(n,lo=1n){if(typeof n!=="bigint"||n<lo)throw Error("integer count");return n}

function ceil(x){return (x[0]+x[1]-1n)/x[1]}

function ceilLog2(n){count(n);return n===1n?0n:BigInt((n-1n).toString(2).length)}

function budget(a,n,c,ell,rho){a=nn(a);c=nn(c);rho=nn(rho);count(n);count(ell);const one=Q(1n);if(!a[0]||!c[0]||cmp(c,one)>0||cmp(rho,one)>0)throw Error("a>0, 0<c<=1, rho in [0,1]");const B=add(Q(2n*n),div(Q(3n),mul(Q(2n),c))),D=add(Q(ell),mul(Q(2n),B)),d=div(sub(one,rho),D);return {a,n,c,ell,rho,historyIntervals:2n*n+1n,linearOverlapLossCoefficient:B,deficitGapLower:d,physicalGapLower:div(d,a),physicalDenominator:mul(a,D),conditionalOnCertifiedHistoryCorrelation:true,fullPhysicalGapCertified:false}}

function necessary(d,n,c,ell){d=nn(d);c=nn(c);count(n);count(ell);const one=Q(1n),zero=Q(0n);if(cmp(d,one)>0||!c[0]||cmp(c,one)>0)throw Error("d in [0,1], c in (0,1]");const B=add(Q(2n*n),div(Q(3n),mul(Q(2n),c))),overlap=max(zero,sub(one,mul(B,d))),lag=max(zero,sub(one,mul(Q(ell),d)));return {d,n,c,ell,observationOverlapLower:overlap,historyCorrelationLower:mul(lag,pow(overlap,2n)),linearHistoryCorrelationLower:max(zero,sub(one,mul(add(Q(ell),mul(Q(2n),B)),d)))}}

function posterior(d,c){d=nn(d);c=nn(c);const one=Q(1n);if(cmp(d,one)>0||!c[0]||cmp(c,one)>0)throw Error("d in [0,1], c in (0,1]");const e=min(one,div(d,c)),i=min(one,mul(Q(2n),d));return {d,c,windowResidualSquaredUpper:e,internalResidualSquaredUpper:i,posteriorMinusHistoryGainLower:Q(-i[0],i[1]),posteriorMinusHistoryGainUpper:e,absoluteDifferenceUpper:max(e,i)}}

function window(beta,m){beta=nn(beta);count(m);const k=ceil(div(mul(Q(2n),beta),Q(69n,100n))),h=ceilLog2(max(Q(1n),Q(ceil(mul(Q(4n*m),beta))))[0]);const base={beta,m,k,h,halfWindowSymbolic:{onePlus:true,coefficient:h,dyadicExponent:k},coefficientSymbolic:{factor:Q(3n,4n),dyadicExponent:-k},log2Lower:Q(69n,100n)};if(k+BigInt(h.toString(2).length)>4096n)return {...base,halfWindow:null,c:null};return {...base,halfWindow:1n+(h<<k),c:Q(3n,4n*(1n<<k))}}

function actualPlan(beta,m,a,ell,rho){a=nn(a);rho=nn(rho);count(ell);if(!a[0]||cmp(rho,Q(1n))>0)throw Error("invalid scale or correlation");const w=window(beta,m);if(w.c===null)return {window:w,a,ell,rho,physicalGapLower:null,denominatorSymbolic:{constant:ell+4n,coefficient:4n*(w.h+1n),dyadicExponent:w.k},fullPhysicalGapCertified:false};return {window:w,...budget(a,w.halfWindow,w.c,ell,rho)}}

function finiteAudit(){
 // Four-slice hidden binary chain with fresh noisy observations. Exact normalized finite sums.
 const r=Q(9n,10n),b=Q(9n,10n),o=Q(1n),z=Q(0n),h=Q(1n,2n),rows=[],groups=Array.from({length:16},()=>({p:z,m:z,t:z}));
 for(let i=0;i<16;i++)for(let j=0;j<16;j++){const H=Array.from({length:4},(_,k)=>(i&(1<<k))?1n:-1n),Y=Array.from({length:4},(_,k)=>(j&(1<<k))?1n:-1n);let p=h;for(let k=0;k<4;k++){p=mul(p,mul(h,add(o,mul(b,Q(H[k]*Y[k])))));if(k)p=mul(p,mul(h,add(o,mul(r,Q(H[k]*H[k-1])))))}const G=groups[j];G.p=add(G.p,p);G.m=add(G.m,mul(p,Q(H[1])));G.t=add(G.t,mul(p,Q(H[0])));rows.push({p,H,Y,j})}
 const norm=groups.reduce((s,g)=>add(s,div(pow(g.m,2n),g.p)),z),overlap=groups.reduce((s,g)=>add(s,div(mul(g.m,g.t),g.p)),z),mean=groups.reduce((s,g)=>add(s,g.m),z),epsilon=sub(o,norm),d=sub(o,r);
 // At lag >=1, the full transfer kills the centered observation noise conditional on hidden state.
 const lag=2n,c=div(d,epsilon),bd=necessary(d,1n,min(c,o),lag),corr=mul(pow(r,lag),pow(overlap,2n)),error=sub(r,overlap),residualIdentity=rows.reduce((s,w)=>{const F=div(groups[w.j].m,groups[w.j].p);return add(s,mul(w.p,mul(Q(w.H[1]),sub(Q(w.H[1]),F))))},z);
 return {totalProbability:groups.reduce((s,g)=>add(s,g.p),z),mean,norm,epsilon,overlap,r,c,correlationOfReflectedHistory:corr,linearOverlapVerified:cmp(overlap,bd.observationOverlapLower)>=0,correlationVerified:cmp(corr,bd.historyCorrelationLower)>=0,orthogonalResidualVerified:cmp(residualIdentity,epsilon)===0,incrementErrorVerified:cmp(pow(sub(error,epsilon),2n),mul(mul(Q(2n),d),epsilon))<=0}
}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n),a=Q(1n,100n),c=Q(1n,4n),rho=Q(1n,2n);T("gap denominator",()=>eq(budget(a,3n,c,5n,rho).physicalDenominator,Q(29n,100n)));T("gap bound",()=>eq(budget(a,3n,c,5n,rho).physicalGapLower,Q(50n,29n)));T("trivial rho",()=>eq(budget(a,3n,c,5n,o).physicalGapLower,z));T("positive rho margin",()=>cmp(budget(a,3n,c,5n,rho).deficitGapLower,z)>0);T("larger window costs",()=>cmp(budget(a,4n,c,5n,rho).physicalGapLower,budget(a,3n,c,5n,rho).physicalGapLower)<0);T("smaller c costs",()=>cmp(budget(a,3n,Q(1n,8n),5n,rho).physicalGapLower,budget(a,3n,c,5n,rho).physicalGapLower)<0);T("necessary zero",()=>eq(necessary(z,3n,c,5n).historyCorrelationLower,o));T("necessary linear",()=>eq(necessary(Q(1n,100n),3n,c,5n).linearHistoryCorrelationLower,Q(71n,100n)));T("product stronger",()=>cmp(necessary(Q(1n,100n),3n,c,5n).historyCorrelationLower,necessary(Q(1n,100n),3n,c,5n).linearHistoryCorrelationLower)>=0);T("threshold cap",()=>eq(necessary(o,3n,c,5n).historyCorrelationLower,z));T("posterior lower",()=>eq(posterior(Q(1n,100n),c).posteriorMinusHistoryGainLower,Q(-1n,50n)));T("posterior upper",()=>eq(posterior(Q(1n,100n),c).posteriorMinusHistoryGainUpper,Q(1n,25n)));T("posterior cap",()=>eq(posterior(o,c).absoluteDifferenceUpper,o));T("window zero beta",()=>{const w=window(z,100n);return w.halfWindow===1n&&eq(w.c,Q(3n,4n))});T("window exponent",()=>window(Q(1n),1n).k===3n);T("window count",()=>{const w=window(Q(1n),10n);return w.h===6n&&w.halfWindow===49n&&eq(w.c,Q(3n,32n))});T("window certified log",()=>{const l=mul(Q(2n),add(add(Q(1n,3n),Q(1n,81n)),Q(1n,1215n)));return cmp(l,Q(69n,100n))>0});T("plan exact",()=>{const x=actualPlan(Q(1n),10n,a,5n,rho);return eq(x.physicalGapLower,budget(a,49n,Q(3n,32n),5n,rho).physicalGapLower)});T("symbolic guard",()=>actualPlan(Q(10000n),1n,a,5n,rho).physicalGapLower===null);T("finite observation audit",()=>{const x=finiteAudit();return eq(x.totalProbability,o)&&eq(x.mean,z)&&x.linearOverlapVerified&&x.correlationVerified&&x.orthogonalResidualVerified&&x.incrementErrorVerified});T("scope flags",()=>!budget(a,1n,c,1n,rho).fullPhysicalGapCertified);T("validation",()=>[()=>budget(z,1n,c,1n,rho),()=>budget(a,0n,c,1n,rho),()=>budget(a,1n,z,1n,rho),()=>budget(a,1n,c,0n,rho),()=>budget(a,1n,c,1n,Q(2n)),()=>window(Q(-1n),1n),()=>window(z,0n)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {budget,necessary,posterior,window,actualPlan,finiteAudit,audit};
