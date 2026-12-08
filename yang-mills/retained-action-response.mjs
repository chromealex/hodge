function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function count(n,lo=1n){if(typeof n!=="bigint"||n<lo)throw Error("integer count");return n}

function ceil(x){return (x[0]+x[1]-1n)/x[1]}

function thetaBound(beta){beta=nn(beta);const k=ceil(div(mul(Q(2n),beta),Q(69n,100n))),cap=k>4096n?null:k;const d=cap===null?Q(1n):sub(Q(1n),Q(1n,1n<<cap));return min(beta,d)}

function rowBudget(beta,w,theta=thetaBound(beta)){beta=nn(beta);w=nn(w);theta=nn(theta);const o=Q(1n);if(cmp(w,o)<=0||cmp(theta,o)>0)throw Error("w>1, theta<=1");const wt=mul(w,theta),direct=mul(Q(18n),mul(beta,w));if(cmp(wt,o)>=0)return {beta,w,theta,directHessianRowUpper:direct,covarianceRowUpper:null,alpha:null,weightedContractionCertified:false};const series=add(o,div(mul(Q(2n),w),sub(o,wt))),cov=mul(mul(Q(84n),pow(beta,2n)),series),alpha=mul(Q(4n),add(direct,cov));return {beta,w,theta,directHessianRowUpper:direct,covarianceRowUpper:cov,alpha,weightedContractionCertified:cmp(alpha,o)<0}}

function correlation(beta,w,N,ell,theta=thetaBound(beta)){count(N);count(ell);const b=rowBudget(beta,w,theta),o=Q(1n);if(!b.weightedContractionCertified)return {...b,N,ell,rhoUpper:o,scope:"no nontrivial certificate",fullWeakCouplingGapCertified:false};const k=ell>4096n?4096n:ell,err=div(mul(Q(N),b.alpha),mul(sub(o,b.alpha),pow(b.w,k)));return {...b,N,ell,materializedLag:k,rhoUpper:min(o,err),scope:"all L2 retained windows each with at most N raw variables, temporal anchor distance >=ell",fullWeakCouplingGapCertified:false}}

function gap(beta,w,N,ell,a,n,c,theta=thetaBound(beta)){a=nn(a);c=nn(c);count(n);if(!a[0]||!c[0]||cmp(c,Q(1n))>0)throw Error("a>0, c in (0,1]");const b=correlation(beta,w,N,ell,theta),den=mul(a,add(Q(ell+4n*n),div(Q(3n),c)));return {...b,a,n,c,physicalGapLower:div(sub(Q(1n),b.rhoUpper),den),scope:"Stage109 bridge, requires actual certified Stage35 n,c; no weak-coupling or continuum claim"}}

function pairBound(beta,theta,d,nx,ny,direct){beta=nn(beta);theta=nn(theta);count(d,0n);count(nx,0n);count(ny,0n);count(direct,0n);if(cmp(theta,Q(1n))>0||d>4096n)throw Error("theta<=1 and materialized distance<=4096");return add(mul(beta,Q(direct)),mul(mul(pow(beta,2n),Q(nx*ny)),pow(theta,d)))}

function binaryAudit(){// finite inhomogeneous chain with two local score directions; exact mixed response covariance
 const o=Q(1n),z=Q(0n),h=Q(1n,2n),states=[-1n,1n],rows=[];let Z=z;
 for(const x of states)for(const y of states)for(const t of states){const p=mul(mul(add(o,mul(Q(1n,2n),Q(x*y))),add(o,mul(Q(1n,3n),Q(y*t)))),mul(add(o,mul(Q(1n,4n),Q(x))),add(o,mul(Q(1n,5n),Q(t)))));rows.push({x,y,t,p});Z=add(Z,p)}
 const E=f=>div(rows.reduce((s,r)=>add(s,mul(r.p,Q(f(r)))),z),Z),cov=sub(E(r=>r.x*r.t),mul(E(r=>r.x),E(r=>r.t))),v1=sub(o,pow(E(r=>r.x),2n)),v2=sub(o,pow(E(r=>r.t),2n)),bound=Q(1n,6n);
 return {Z,cov,v1,v2,conditionalContractionProduct:bound,covarianceVerified:cmp(pow(cov,2n),mul(pow(bound,2n),mul(v1,v2)))<=0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n),w=Q(2n),beta=Q(1n,1000n);T("zero",()=>eq(rowBudget(z,w).alpha,z));T("theta small",()=>eq(thetaBound(beta),beta));T("theta conservative",()=>eq(thetaBound(Q(1n)),Q(7n,8n)));T("large beta theta safe",()=>eq(thetaBound(Q(10000n)),o));T("direct row",()=>eq(rowBudget(beta,w).directHessianRowUpper,Q(9n,250n)));T("covariance row",()=>eq(rowBudget(beta,w).covarianceRowUpper,mul(Q(84n,1000000n),add(o,div(Q(4n),Q(499n,500n))))));T("small beta contraction",()=>rowBudget(beta,w).weightedContractionCertified);T("large beta fails",()=>!rowBudget(Q(10n),w).weightedContractionCertified);T("row threshold failure",()=>!rowBudget(Q(1n,10n),Q(101n,100n)).weightedContractionCertified);T("lag decay",()=>{const a=correlation(beta,w,10n,20n),b=correlation(beta,w,10n,21n);return eq(b.rhoUpper,div(a.rhoUpper,w))});T("window size",()=>{const a=correlation(beta,w,10n,20n),b=correlation(beta,w,20n,20n);return eq(b.rhoUpper,mul(Q(2n),a.rhoUpper))});T("trivial short bound",()=>eq(correlation(beta,w,100000n,1n).rhoUpper,o));T("lag cap",()=>correlation(beta,w,1n,1000000n).materializedLag===4096n);T("pair covariance",()=>eq(pairBound(Q(2n),Q(1n,2n),3n,2n,3n,0n),Q(3n)));T("pair direct",()=>eq(pairBound(Q(2n),Q(1n,2n),0n,2n,3n,1n),Q(26n)));T("gap bridge",()=>{const b=gap(beta,w,10n,20n,Q(1n,100n),1n,Q(1n,2n));return eq(b.physicalGapLower,div(sub(o,b.rhoUpper),Q(3n,10n)))});T("failed correlation gap zero",()=>eq(gap(Q(10n),w,1n,20n,o,1n,o).physicalGapLower,z));T("binary covariance",()=>binaryAudit().covarianceVerified);T("scope flags",()=>!correlation(beta,w,1n,10n).fullWeakCouplingGapCertified);T("invalid",()=>[()=>rowBudget(Q(-1n),w),()=>rowBudget(beta,o),()=>rowBudget(beta,w,Q(2n)),()=>correlation(beta,w,0n,1n),()=>gap(beta,w,1n,1n,z,1n,o),()=>pairBound(beta,o,-1n,1n,1n,0n)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {thetaBound,rowBudget,correlation,gap,pairBound,binaryAudit,audit};
