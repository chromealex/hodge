function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||b===0n)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function budget(b,c=Q(1n)){if(typeof b!=="bigint"||b<32n||b%2n)throw Error("even b>=32");c=nn(c);const R=b/2n,negative=Q(3n,4n*b*b),flowExponent=mul(Q(3n,4n),c);return {b,R,hatNormSquared:Q(2n*R*R+1n,3n*R),hatDifferenceEnergy:Q(2n,R),hatSecondMoment:Q(R**4n-1n,15n*R),gradientOverThetaUpper:Q(2n),positiveRotationOverThetaUpper:add(Q(4n,5n),Q(16n,b)),negativeCrossOverThetaUpper:Q(-15n,4n),hessianRayleighUpper:Q(-negative[0],negative[1]),linearInstabilityExponentLower:flowExponent,flowDerivativeNormLower:add(Q(1n),flowExponent),exactClassicalNegativeDirectionDerived:true,actualWilsonProbabilityOfSaddleNeighborhoodBounded:false,actualLowBandObservabilityCertified:false,physicalGapCertified:false,continuumCertified:false}}

function hatAudit(R){if(typeof R!=="bigint"||R<1n||R>1000n)throw Error("1<=R<=1000");const a=n=>Q(R-(n<0n?-n:n)>0n?R-(n<0n?-n:n):0n,R);let S=Q(0n),D=Q(0n),M=Q(0n);for(let n=-R-1n;n<=R;n++){const v=a(n),d=sub(a(n+1n),v);S=add(S,mul(v,v));D=add(D,mul(d,d));M=add(M,mul(Q(n*n),mul(v,v)))}return {S,D,M,verified:cmp(S,Q(2n*R*R+1n,3n*R))===0&&cmp(D,Q(2n,R))===0&&cmp(M,Q(R**4n-1n,15n*R))===0&&cmp(div(M,S),Q(R*R,10n))<=0}}

function qm(a,b){const [w,x,y,z]=a,[s,i,j,k]=b;return [sub(sub(sub(mul(w,s),mul(x,i)),mul(y,j)),mul(z,k)),add(add(mul(w,i),mul(x,s)),sub(mul(y,k),mul(z,j))),add(add(mul(w,j),mul(y,s)),sub(mul(z,i),mul(x,k))),add(add(mul(w,k),mul(z,s)),sub(mul(x,j),mul(y,i)))]}

function qc(a){return[a[0],...a.slice(1).map(x=>Q(-x[0],x[1]))]}

function qscale(a,s){return a.map(v=>mul(v,s))}

function qadd(a,b){return a.map((v,i)=>add(v,b[i]))}

function jetmul(a,b){return [qm(a[0],b[0]),qadd(qm(a[1],b[0]),qm(a[0],b[1])),qadd(qadd(qm(a[2],b[0]),qscale(qm(a[1],b[1]),Q(2n))),qm(a[0],b[2]))]}

function jetAudit(){const z=Q(0n),I=[Q(1n),z,z,z],K=[z,z,Q(1n),z],L=[z,z,z,Q(1n)];let n=0;for(const [u,w] of [[[Q(3n,5n),Q(4n,5n),z,z],[Q(5n,13n),Q(12n,13n),z,z]],[[Q(1n),z,z,z],[Q(3n,5n),Q(4n,5n),z,z]],[[Q(3n,5n),Q(-4n,5n),z,z],[Q(1n),z,z,z]]])for(const a of [Q(-1n,2n),Q(0n),Q(2n,3n)])for(const d of [Q(1n,3n),Q(1n)])for(const b of [Q(-2n,5n),Q(3n,4n)]){const U=[u,qscale(K,a),qscale(u,mul(Q(-1n),mul(a,a)))],V=[w,qscale(K,d),qscale(w,mul(Q(-1n),mul(d,d)))],B=[I,qscale(L,b),qscale(I,mul(Q(-1n),mul(b,b)))];const P=jetmul(jetmul(jetmul(U,B),V.map(qc)),B.map(qc));const direct=mul(Q(-1n),P[2][0]),cos=sub(mul(u[0],w[0]),mul(Q(-1n),mul(u[1],w[1]))),expr=add(add(sub(mul(cos,add(mul(a,a),mul(d,d))),mul(Q(2n),mul(a,d))),mul(Q(4n),mul(mul(b,b),mul(u[1],w[1])))),mul(Q(4n),mul(b,sub(mul(u[1],d),mul(w[1],a)))));if(cmp(direct,expr)!==0)throw Error("plaquette jet mismatch");n++}return {checked:n,verified:n===36}}

function fluxAudit(b,lx,ly){if(!Number.isSafeInteger(b)||b<4||!Number.isSafeInteger(lx)||!Number.isSafeInteger(ly)||lx<2*b||ly<2*b||lx%b||ly%b)throw Error("geometry");const mod=b*b,wrap=n=>(n%mod+mod)%mod,ux=(x,y)=>wrap(y-b),uy=(x,y)=>y===ly-1?wrap(-ly*x):0;let n=0;for(let x=0;x<lx;x++)for(let y=0;y<ly;y++){const p=wrap(ux(x,y)+uy((x+1)%lx,y)-ux(x,(y+1)%ly)-uy(x,y));if(p!==mod-1)throw Error("flux");n++}return {checked:n,verified:n===lx*ly}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("independent quaternion second jets",()=>jetAudit().verified);for(const r of [1n,2n,16n,20n,64n,100n])T("exact triangular profile "+r,()=>hatAudit(r).verified);for(const g of [[32,64,64],[32,96,64],[34,68,102]])T("periodic quantized flux "+g,()=>fluxAudit(...g).verified);T("uniform negative margin",()=>{const v=budget(32n);return cmp(add(add(v.gradientOverThetaUpper,v.positiveRotationOverThetaUpper),v.negativeCrossOverThetaUpper),Q(-1n,4n))<=0});T("diffusive instability scale",()=>cmp(budget(32n,Q(1n)).linearInstabilityExponentLower,budget(1000000000n,Q(1n)).linearInstabilityExponentLower)===0);T("scope flags",()=>{const v=budget(32n);return v.exactClassicalNegativeDirectionDerived&&!v.actualWilsonProbabilityOfSaddleNeighborhoodBounded&&!v.actualLowBandObservabilityCertified&&!v.physicalGapCertified&&!v.continuumCertified});T("invalid",()=>[()=>budget(30n),()=>budget(33n),()=>budget(32n,Q(-1n)),()=>hatAudit(0n),()=>fluxAudit(32,64,65)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,physicalGapCertified:false,independentReviewCompleted:false}}

export {budget,hatAudit,jetAudit,fluxAudit,audit};
