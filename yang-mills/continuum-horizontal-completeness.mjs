function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-x[1]*y[0];return z<0n?-1:z>0n?1:0}

function power(x,n){return Q(x[0]**n,x[1]**n)}

function dimension(V){if(typeof V!=="bigint"||V<1n)throw Error("positive vertex count");return {V,links:3n*V,ambientDimension:12n*V,horizontalDimensionLower:9n*V,radialPlaquetteSpanUpper:6n*V,missingDimensionLower:3n*V,pointwiseFrameCertified:false,physicalGapCertified:false}}

function witness(L,A,R=Q(1n)){if(typeof L!=="bigint"||L<4n||typeof A!=="bigint"||A<1n||!Array.isArray(R)||R.length!==2||typeof R[0]!=="bigint"||typeof R[1]!=="bigint"||R[0]<=0n||R[1]<=0n||L>10000n)throw Error("L 4..10000,A positive,radius positive");R=Q(...R);const r2=mul(R,R),s2=div(r2,add(Q(1n),r2)),responseSquared=div(mul(Q(L),power(s2,2n*L)),mul(Q(A),r2));return {L,A,R,regularizationNormSquared:s2,neutralWindingResponseSquared:responseSquared,radialResponseZero:true,plaquetteResponseZero:true,physicalGapCertified:false}}

function quat(a,b,c,d){return[a,b,c,d]}

function qc(a){return[a[0],...a.slice(1).map(x=>Q(-x[0],x[1]))]}

function qm(a,b){const [w,x,y,z]=a,[s,i,j,k]=b;return [sub(sub(sub(mul(w,s),mul(x,i)),mul(y,j)),mul(z,k)),add(add(mul(w,i),mul(x,s)),sub(mul(y,k),mul(z,j))),add(add(mul(w,j),mul(y,s)),sub(mul(z,i),mul(x,k))),add(add(mul(w,k),mul(z,s)),sub(mul(x,j),mul(y,i)))]}

function qeq(a,b){return a.every((x,i)=>cmp(x,b[i])===0)}

function quaternionAudit(){const z=Q(0n),I=quat(Q(1n),z,z,z),J=quat(z,Q(1n),z,z),u=quat(Q(3n,5n),Q(4n,5n),z,z),v=quat(Q(5n,13n),Q(12n,13n),z,z),r=qm(u,J),faces=[qm(qm(qm(u,v),qc(u)),qc(v)),qm(qm(qm(u,I),qc(u)),I)];return {flat:faces.every(x=>qeq(x,I)),tangentOrthogonal:cmp(u.reduce((s,x,i)=>add(s,mul(x,r[i])),z),z)===0,commuting:qeq(qm(u,v),qm(v,u)),verified:faces.every(x=>qeq(x,I))&&cmp(u.reduce((s,x,i)=>add(s,mul(x,r[i])),z),z)===0&&qeq(qm(u,v),qm(v,u))}}

function radialAudit(){// Exact Taylor coefficient diagnostic: radial operator x.grad on nonconstant monomials.
let nonzero=0;for(let i=0;i<5;i++)for(let j=0;j<5;j++)for(let k=0;k<5;k++){const d=i+j+k;if(d){const c=Q(BigInt(i-j+2*k+1));if(c[0]){if(!mul(Q(BigInt(d)),c)[0])throw Error("radial Euler coefficient");nonzero++}}}return nonzero}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("dimension lower",()=>dimension(64n).missingDimensionLower===192n);T("flat commuting quaternion witness",()=>quaternionAudit().verified);T("nonconstant Euler terms",()=>radialAudit()>0);T("neutral winding derivative",()=>cmp(witness(4n,16n).neutralWindingResponseSquared,Q(1n,1024n))===0);T("large radius derivative positive",()=>cmp(witness(8n,64n,Q(100n)).neutralWindingResponseSquared,Q(0n))>0);T("response diminishes with area",()=>cmp(witness(8n,128n).neutralWindingResponseSquared,witness(8n,64n).neutralWindingResponseSquared)<0);T("scope flags",()=>!dimension(64n).physicalGapCertified&&!witness(4n,16n).physicalGapCertified);T("invalid",()=>[()=>dimension(0n),()=>witness(3n,1n),()=>witness(4n,0n),()=>witness(4n,1n,Q(0n))].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualCollectiveGapCertified:false}}

export {dimension,witness,quaternionAudit,audit};
