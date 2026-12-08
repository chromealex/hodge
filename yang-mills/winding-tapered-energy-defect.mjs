function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function sq(x){return mul(x,x)}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function check(L,r){if(typeof L!=="bigint"||typeof r!=="bigint"||L<5n||r<1n||r>=L||r>4096n)throw Error("L>=5, 1<=r<L, calculator r<=4096")}

function weights(r,kind="tent"){if(typeof r!=="bigint"||r<1n||r>4096n||!["tent","flat"].includes(kind))throw Error("weight type and 1<=r<=4096");const h=Array.from({length:Number(r)},(_,j)=>{const a=BigInt(j+1),b=r-BigInt(j);return kind==="flat"?1n:(a<b?a:b)}),Z=h.reduce((s,x)=>s+x*x,0n);return {h,Z,w:h.map(x=>Q(x*x,Z))}}

function coefficients(L,r,kind="tent"){check(L,r);const {h,Z,w}=weights(r,kind),zero=Q(0n),pairs=Array.from({length:Number(r)+1},(_,j)=>[j?w[j-1]:zero,j<Number(r)?w[j]:zero]);const channels=[{label:0,weight:Q(1n,16n),ds:3n,dt:3n,d:Q(-1n)},{label:2,weight:Q(3n,16n),ds:11n,dt:3n,d:Q(1n,3n)}];let coeff=zero,metric=zero;for(const [p,q] of pairs)metric=add(metric,div(sq(sub(p,q)),add(p,q)));for(const c of channels){const D=c.ds+c.dt;c.optimum=div(mul(Q(-1n),c.d),Q(D));c.pairCost=pairs.reduce((s,[p,q])=>add(s,div(sq(sub(p,q)),add(mul(Q(c.ds),p),mul(Q(c.dt),q)))),zero);c.minimum=mul(mul(sq(c.d),Q(c.dt*c.dt,D*D)),c.pairCost);coeff=add(coeff,mul(Q(4n),mul(c.weight,c.minimum)))}
return {L,r,kind,h,Z,weights:w,channels,metric,perLinkCoefficient:coeff,wholeCoefficient:mul(Q(L),coeff),universalLower:Q(1n,24n*r*r),tentUpper:kind==="tent"?Q(2n,r*r):null,freeGlobalDefectGap:Q(6n),conditionalFreeGap:Q(3n,Z),scope:"actual weighted conditional energy-defect sum, fixed lattice perturbation; not physical spectral gap",uniformRemainderEstablished:false,weakCouplingMassGapEstablished:false}}

function leastSquares(L,r,kind){const c=coefficients(L,r,kind),z=Q(0n),w=c.weights,pairs=Array.from({length:Number(r)+1},(_,j)=>[j?w[j-1]:z,j<Number(r)?w[j]:z]);return c.channels.every(a=>{const f=v=>pairs.reduce((s,[p,q])=>{const e=add(mul(Q(a.ds),p),mul(Q(a.dt),q)),k=div(mul(Q(-1n),mul(a.d,p)),e);return add(s,mul(e,sq(sub(v,k))))},z);return cmp(f(a.optimum),a.minimum)===0&&[Q(-1n),z,Q(1n,7n),Q(1n)].every(v=>cmp(f(v),add(a.minimum,mul(Q(a.ds+a.dt),sq(sub(v,a.optimum)))))===0)})}

function geometry(L,r,kind){if(!Number.isSafeInteger(L)||!Number.isSafeInteger(r)||L>128)throw Error("small geometry <=128");check(BigInt(L),BigInt(r));const w=weights(BigInt(r),kind).w,z=Q(0n),o=Q(1n),at=(a,l)=>{const j=(l-a+L)%L;return j<r?w[j]:z};let ok=true;for(let l=0;l<L;l++){const m=(l+1)%L;let p=z,q=z,ex0=z,ex2=z;for(let a=0;a<L;a++){const x=at(a,l),y=at(a,m);p=add(p,x);q=add(q,y);ex0=add(ex0,mul(Q(3n),add(x,y)));ex2=add(ex2,add(mul(Q(11n),x),mul(Q(3n),y)))}ok&&=cmp(p,o)===0&&cmp(q,o)===0&&cmp(ex0,Q(6n))===0&&cmp(ex2,Q(14n))===0}return {L,r,kind,verified:ok}}

function auditReal(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,z=Q(0n),a=coefficients(64n,1n),b=coefficients(64n,8n);T("free global gap",()=>eq(a.freeGlobalDefectGap,Q(6n)));T("global lift",()=>eq(b.channels[0].optimum,Q(1n,6n))&&eq(b.channels[1].optimum,Q(-1n,42n)));T("single layer coefficient",()=>eq(a.perLinkCoefficient,add(Q(1n,24n),Q(1n,616n))));T("flat scaling",()=>[1n,2n,8n,31n].every(r=>eq(coefficients(64n,r,"flat").perLinkCoefficient,div(a.perLinkCoefficient,Q(r)))));T("tent normalization",()=>eq(b.weights.reduce(add,z),Q(1n)));T("tent better",()=>cmp(b.perLinkCoefficient,coefficients(64n,8n,"flat").perLinkCoefficient)<0);for(const r of [1n,2n,3n,4n,8n,16n,32n,63n]){T("bounds "+r,()=>{const c=coefficients(64n,r);return cmp(c.perLinkCoefficient,c.universalLower)>=0&&cmp(c.perLinkCoefficient,c.tentUpper)<=0&&c.Z*12n>=r*r*r});T("least squares "+r,()=>leastSquares(64n,r,"tent")&&leastSquares(64n,r,"flat"))}for(const [L,r] of [[5,1],[5,4],[16,8],[64,63]])T("periodic weights "+L+"/"+r,()=>geometry(L,r,"tent").verified&&geometry(L,r,"flat").verified);T("scope flags",()=>!b.uniformRemainderEstablished&&!b.weakCouplingMassGapEstablished);T("validation",()=>[()=>coefficients(4n,1n),()=>coefficients(64n,64n),()=>weights(1n,"bad"),()=>geometry(129,1,"tent")].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {weights,coefficients,leastSquares,geometry,auditReal as audit};
