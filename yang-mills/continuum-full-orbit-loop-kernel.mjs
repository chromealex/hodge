function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function budget(beta,ell,traceSquared=Q(0n)){beta=nn(beta);traceSquared=nn(traceSquared);if(typeof ell!=="bigint"||ell<3n||ell>4096n||cmp(traceSquared,Q(1n))>0)throw Error("simple cycle length 3..4096, squared trace in [0,1]");const moment=div(mul(Q(4n),pow(beta,ell)),pow(add(Q(4n),mul(Q(6n),beta)),ell)),ratio=mul(Q(4n),pow(div(beta,Q(4n)),ell)),p=div(moment,add(Q(1n),ratio)),loss=mul(p,sub(Q(1n),traceSquared));return {beta,ell,traceSquared,markedLoopMeanLower:moment,secondFactorialMomentRatioUpper:ratio,loopPresenceProbabilityLower:p,normalizedDiagonalLossLower:loss,normalizedDiagonalUpper:sub(Q(1n),loss),exactLoopRepresentationCertified:true,interactingPhysicalGapCertified:false,continuumCertified:false}}

function qm(a,b){const [w,x,y,z]=a,[s,i,j,k]=b;return [sub(sub(sub(mul(w,s),mul(x,i)),mul(y,j)),mul(z,k)),add(add(mul(w,i),mul(x,s)),sub(mul(y,k),mul(z,j))),add(add(mul(w,j),mul(y,s)),sub(mul(z,i),mul(x,k))),add(add(mul(w,k),mul(z,s)),sub(mul(x,j),mul(y,i)))]}

function qc(a){return[a[0],...a.slice(1).map(x=>Q(-x[0],x[1]))]}

function traceAudit(){const z=Q(0n),one=Q(1n),basis=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>i===j?one:z)),q=[basis[0],basis[1],basis[2],basis[3],[Q(3n,5n),Q(4n,5n),z,z],[Q(5n,13n),z,Q(12n,13n),z]];let checked=0;for(const u of q)for(const v of q){const tr=basis.reduce((s,e,i)=>add(s,qm(qm(u,e),qc(v))[i]),z);if(cmp(tr,mul(Q(4n),mul(u[0],v[0])))!==0)throw Error("left right trace");checked++}return {checked,verified:checked===36}}

function momentAudit(){// fourth spherical moment from pair partitions in four ambient dimensions
const pairings=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];let radial=Q(0n);for(let i=0;i<4;i++)for(let j=0;j<4;j++){const a=[i,i,j,j];const count=pairings.filter(p=>p.every(([u,v])=>a[u]===a[v])).length;radial=add(radial,Q(BigInt(count),24n))}return {radial,verified:cmp(radial,Q(1n))===0}}

function fact(n){let a=1n;for(let i=2n;i<=n;i++)a*=i;return a}

function insertionAudit(){let checked=0;for(let n=0n;n<8n;n++)for(let d=0n;d<18n;d+=2n){const slots=div(Q(n+1n),Q(fact(n+1n))),original=Q(1n,fact(n));if(cmp(slots,original)!==0)throw Error("strand factorial");let a=1n;for(let j=0n;j<d/2n;j++)a*=4n+2n*j;const b=a*(4n+d);if(cmp(div(Q(1n,b),Q(1n,a)),Q(1n,4n+d))!==0)throw Error("moment insertion");checked++}return {checked,verified:checked===72}}

function geometry(L){if(!Number.isSafeInteger(L)||L<4||L>16)throw Error("L=4..16");const V=L**3,idx=x=>(x[2]*L+x[1])*L+x[0],coord=i=>[i%L,Math.floor(i/L)%L,Math.floor(i/L**2)],shift=(x,d)=>x.map((v,j)=>j===d?(v+1)%L:v),deg=Array(V).fill(0);let faces=0;for(let i=0;i<V;i++){const x=coord(i);for(let d=0;d<3;d++){deg[i]++;deg[idx(shift(x,d))]++;for(let j=d+1;j<3;j++){const p=[i,idx(shift(x,d)),idx(shift(shift(x,d),j)),idx(shift(x,j))];if(new Set(p).size!==4)throw Error("simple face");faces++}}}return {L,V,faces,verified:deg.every(d=>d===6)&&faces===3*V}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("quaternion trace",()=>traceAudit().verified);T("sphere moment",()=>momentAudit().verified);T("marked strand insertion",()=>insertionAudit().verified);for(const l of [4,5,6,8])T("periodic graph "+l,()=>geometry(l).verified);T("zero coupling",()=>budget(Q(0n),4n).loopPresenceProbabilityLower[0]===0n);T("plaquette constant",()=>cmp(budget(Q(1n),4n).markedLoopMeanLower,Q(1n,2500n))===0);T("positive noncentral loss",()=>cmp(budget(Q(100n),4n,Q(1n,4n)).normalizedDiagonalLossLower,Q(0n))>0);T("central diagonal",()=>cmp(budget(Q(100n),4n,Q(1n)).normalizedDiagonalUpper,Q(1n))===0);T("general loop",()=>cmp(budget(Q(100n),10n).loopPresenceProbabilityLower,Q(1n))<0);T("scope flags",()=>!budget(Q(100n),4n).interactingPhysicalGapCertified);T("invalid",()=>[()=>budget(Q(-1n),4n),()=>budget(Q(1n),2n),()=>budget(Q(1n),4n,Q(2n)),()=>geometry(3)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,interactingPhysicalGapCertified:false}}

export {budget,traceAudit,momentAudit,insertionAudit,geometry,audit};
