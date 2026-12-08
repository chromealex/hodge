function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(a,b){return Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}

function sub(a,b){return Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1])}

function mul(a,b){return Q(a[0]*b[0],a[1]*b[1])}

function div(a,b){return Q(a[0]*b[1],a[1]*b[0])}

function cmp(a,b){const x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0}

function min(a,b){return cmp(a,b)<=0?a:b}

function nn(a){if(!Array.isArray(a)||a.length!==2||typeof a[0]!=="bigint"||typeof a[1]!=="bigint"||a[0]<0n||a[1]<=0n)throw Error("nonnegative rational");return Q(...a)}

function pow(a,n){return Q(a[0]**n,a[1]**n)}

function budget(beta,L,r,eta,tau){beta=nn(beta);r=nn(r);eta=nn(eta);tau=nn(tau);if(typeof L!=="bigint"||L<4n||!r[0]||cmp(r,Q(1n))>0||!eta[0]||cmp(eta,Q(1n))>0||!tau[0])throw Error("L>=4, 0<r,eta<=1, tau>0");const D=mul(Q(16n),pow(add(Q(1n),mul(Q(6n),beta)),2n)),bad=min(Q(1n),mul(Q(2n),mul(D,eta))),badBand=min(Q(1n),div(bad,r)),goodError=min(Q(1n),div(mul(Q(27n),tau),mul(Q(4n),pow(eta,4n)))),x=div(Q(L-1n),add(mul(Q(4n),beta),Q(2n))),d=x[0]/x[1],u=beta[0]===0n?Q(0n):Q(1n,2n**(d>4096n?4096n:d)),v=cmp(u,Q(1n,64n))<=0?min(Q(1n),mul(Q(64n),pow(u,2n))):Q(1n);return {beta,L,r,eta,tau,privateWindingLinks:L-1n,anchorDegeneracyConditionalUpper:bad,anchorDegeneracyBandUpper:badBand,goodRegularizationAbsoluteErrorUpper:goodError,weightedReconstructionSquaredErrorUpper:min(Q(1n),add(pow(goodError,2n),badBand)),windingInnovationTransferSquaredNormUpper:v,windingInnovationBandSquaredNormUpper:min(Q(1n),div(v,pow(r,2n))),exactNeutralReconstructionDerived:true,allGlobalModesControlled:false,physicalGapCertified:false,continuumCertified:false}}

function qm(a,b){const [w,x,y,z]=a,[s,i,j,k]=b;return [sub(sub(sub(mul(w,s),mul(x,i)),mul(y,j)),mul(z,k)),add(add(mul(w,i),mul(x,s)),sub(mul(y,k),mul(z,j))),add(add(mul(w,j),mul(y,s)),sub(mul(z,i),mul(x,k))),add(add(mul(w,k),mul(z,s)),sub(mul(x,j),mul(y,i)))]}

function qc(a){return[a[0],...a.slice(1).map(x=>Q(-x[0],x[1]))]}

function dot(a,b){return a.reduce((s,x,i)=>add(s,mul(x,b[i])),Q(0n))}

function det(a){return add(sub(mul(a[0][0],sub(mul(a[1][1],a[2][2]),mul(a[1][2],a[2][1]))),mul(a[0][1],sub(mul(a[1][0],a[2][2]),mul(a[1][2],a[2][0])))),mul(a[0][2],sub(mul(a[1][0],a[2][1]),mul(a[1][1],a[2][0]))))}

function inv(a){const d=det(a);if(!d[0])throw Error("singular");return Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>{const rows=[0,1,2].filter(k=>k!==j),cols=[0,1,2].filter(k=>k!==i);return div(mul(Q((i+j)%2?-1n:1n),sub(mul(a[rows[0]][cols[0]],a[rows[1]][cols[1]]),mul(a[rows[0]][cols[1]],a[rows[1]][cols[0]]))),d)}))}

function traceProduct(a,b){let t=Q(0n);for(let i=0;i<3;i++)for(let j=0;j<3;j++)t=add(t,mul(a[i][j],b[j][i]));return t}

function reconstructionAudit(){const z=Q(0n),one=Q(1n),A=[Q(3n,5n),Q(4n,5n),z,z],B=[Q(5n,13n),z,Q(12n,13n),z],base=[A,B,qm(A,B)],u=base.map(q=>q.slice(1)),G=u.map(a=>u.map(b=>dot(a,b))),cross2=sub(mul(dot(u[0],u[0]),dot(u[1],u[1])),pow(dot(u[0],u[1]),2n));if(cmp(det(G),pow(cross2,2n))!==0)throw Error("Gram determinant");let n=0;for(const W of [[one,z,z,z],[z,z,z,one],[Q(5n,13n),z,z,Q(12n,13n)],[Q(1n,2n),Q(1n,2n),Q(1n,2n),Q(1n,2n)]]){const K=base.map(a=>base.map(b=>sub(mul(a[0],b[0]),qm(qm(qm(a,W),b),qc(W))[0]))),rot=u.map(a=>u.map(b=>dot(a,qm(qm(W,[z,...b]),qc(W)).slice(1))));if(K.some((row,i)=>row.some((v,j)=>cmp(v,rot[i][j])!==0)))throw Error("trace polarization");const x=div(add(one,traceProduct(inv(G),K)),Q(4n));if(cmp(x,pow(W[0],2n))!==0)throw Error("reconstruction");const tau=Q(1n,1000n),Gt=G.map((row,i)=>row.map((v,j)=>i===j?add(v,tau):v)),y=div(add(one,traceProduct(inv(Gt),K)),Q(4n)),diff=sub(y,x),abs=Q(diff[0]<0n?-diff[0]:diff[0],diff[1]);if(cmp(abs,div(mul(Q(27n),tau),mul(Q(4n),pow(cross2,2n))))>0)throw Error("regularization");n++}return {checked:n,verified:n===4}}

function geometry(L){if(!Number.isSafeInteger(L)||L<4||L>16)throw Error("4<=L<=16");const key=(x,y,z,i)=>`${x%L},${y%L},${z%L},${i}`,a=key(0,1,0,0),b=key(0,0,1,0),F=new Set([a,b]),Z=new Set(Array.from({length:L-1},(_,i)=>key(0,0,i+1,2)));let faces=0;for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){const v=[x,y,z],w=v.map((s,k)=>s+(i===k?1:0)),t=v.map((s,k)=>s+(j===k?1:0)),p=[key(...v,i),key(...w,j),key(...t,i),key(...v,j)];if(p.filter(k=>F.has(k)).length>1||p.filter(k=>Z.has(k)).length>1)throw Error("private conflict");faces++}const A=[key(0,0,0,0),key(1,0,0,1),a,key(0,0,0,1)],B=[key(0,0,0,0),key(1,0,0,2),b,key(0,0,0,2)];return {verified:A.filter(x=>F.has(x)).length===1&&B.filter(x=>F.has(x)).length===1&&[...A,...B].every(x=>!Z.has(x))&&faces===3*L**3}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("exact quaternion Gram reconstruction",()=>reconstructionAudit().verified);for(const L of [4,5,8,12])T("private anchor and winding geometry "+L,()=>geometry(L).verified);T("zero coupling exact innovation",()=>budget(Q(0n),4n,Q(1n),Q(1n,1000n),Q(1n,10n**20n)).windingInnovationTransferSquaredNormUpper[0]===0n);T("bounded spectral-band reconstruction",()=>cmp(budget(Q(100n),100000n,Q(1n,2n),Q(1n,10n**12n),Q(1n,10n**60n)).weightedReconstructionSquaredErrorUpper,Q(1n,1000n))<0);T("long winding innovation",()=>cmp(budget(Q(100n),100000n,Q(1n,2n),Q(1n,100n),Q(1n,10n)).windingInnovationBandSquaredNormUpper,Q(1n,1000n))<0);T("short winding honest",()=>cmp(budget(Q(100n),4n,Q(1n),Q(1n,100n),Q(1n,10n)).windingInnovationTransferSquaredNormUpper,Q(1n))===0);T("scope flags",()=>{const v=budget(Q(1n),10n,Q(1n),Q(1n,2n),Q(1n));return !v.allGlobalModesControlled&&!v.physicalGapCertified&&!v.continuumCertified});T("invalid",()=>[()=>budget(Q(-1n),4n,Q(1n),Q(1n),Q(1n)),()=>budget(Q(1n),3n,Q(1n),Q(1n),Q(1n)),()=>budget(Q(1n),4n,Q(0n),Q(1n),Q(1n)),()=>budget(Q(1n),4n,Q(1n),Q(0n),Q(1n))].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,physicalGapCertified:false,independentReviewCompleted:false}}

export {budget,reconstructionAudit,geometry,audit};
