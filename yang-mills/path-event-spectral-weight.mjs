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

function dyadic(exp){count(exp,0n);return Q(1n,1n<<(exp>4096n?4096n:exp))}

function band(p,a,B,E){p=nn(p);a=nn(a);E=nn(E);count(B);if(!a[0]||cmp(p,Q(1n))>0)throw Error("a>0, p<=1");const drift=min(Q(1n),mul(Q(B),mul(a,E)));return {p,a,B,E,incrementBudget:drift,endpointWeightedEventUpper:min(Q(1n),add(p,drift)),conditionalOnRepeatedEventBound:true,fullPhysicalGapCertified:false}}

function defect(beta,entropy,W,x,a,B,E){beta=nn(beta);entropy=nn(entropy);W=nn(W);x=nn(x);if(cmp(beta,Q(8n))<0||cmp(x,mul(Q(2n),W))>0)throw Error("beta>=8, x<=2W");const alpha=mul(Q(7n,64n),beta),charge=max(Q(0n),sub(mul(alpha,x),mul(add(mul(Q(12n),entropy),Q(1n)),W))),bits=charge[0]/charge[1],p=dyadic(bits);return {...band(p,a,B,E),beta,entropy,W,x,alpha,charge,bits,scope:"reflection-symmetric defect event with no shared weighted faces between blocks; Stage53 spatial extents divisible by four; supplied entropy upper"}}

function center(beta,shape,axis,a,E){beta=nn(beta);a=nn(a);E=nn(E);if(!a[0]||!Array.isArray(shape)||shape.length!==3||shape.some(x=>typeof x!=="bigint"||x<4n)||!Number.isSafeInteger(axis)||axis<0||axis>2)throw Error("a>0; extents>=4; axis 0..2");const L=shape[axis],k=shape.reduce((p,x,i)=>i===axis?p:p*x,1n),m=L/3n,x=div(Q(m),add(mul(Q(4n),beta),Q(2n))),bits=x[0]/x[1],valid=beta[0]===0n||bits>=6n,perLoop=valid?(beta[0]===0n?Q(3n,4n):Q(7n,8n)):Q(1n),p=valid?dyadic(k/8n):Q(1n),u=ceil(mul(Q(2n),mul(a,E))),massExponent=valid&&k/8n>u?k/8n-u:0n;return {beta,shape,axis,L,k,m,bits,perLoop,conditionalProbabilityUpper:p,sliceSpectralMassUpper:dyadic(massExponent),sliceSpectralMassDyadicExponent:massExponent,informative:valid,scope:"all parallel bare winding traces |s|>=1/2; actual stationary one-slice exterior, Stage104 geometry; not flowed or dressed holonomies",fullPhysicalGapCertified:false}}

function matMul(A,B){return A.map(row=>B[0].map((_,j)=>row.reduce((s,x,i)=>add(s,mul(x,B[i][j])),Q(0n))))}

function dot(x,y){return x.reduce((s,v,i)=>add(s,mul(v,y[i])),Q(0n))}

function matVec(A,x){return A.map(row=>dot(row,x))}

function auditModel(){const o=Q(1n),z=Q(0n),h=Q(1n,2n),P=[[Q(3n,4n),Q(1n,4n)],[Q(1n,4n),Q(3n,4n)]],K=[[z,Q(1n,4n)],[Q(1n,4n),z]],one=[o,o],f=[o,Q(-1n)],mean=x=>mul(h,dot(one,x)),inner=(x,y)=>mul(h,dot(x,y)),probs=[];let V=[[o,z],[z,o]];for(let n=1;n<=8;n++){V=matMul(V,K);probs.push(mean(matVec(V,one)))}const mass=mean(matVec(K,one)),corr=inner(f,matVec(K,f)),increment=Q(1n,2n),q=sub(o,inner(f,matVec(P,f)));return {probs,repeatExact:probs.every((x,i)=>cmp(x,pow(Q(1n,4n),BigInt(i+1)))===0),negativeEigenvalue:corr,endpointMass:mass,halfEventIncrement:increment,fullDeficit:q,identity:cmp(mass,add(corr,increment))===0,bound:cmp(mass,add(Q(1n,4n),q))<=0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n),sh=[100000n,100000n,100000n];T("zero energy",()=>eq(band(Q(1n,16n),o,1n,z).endpointWeightedEventUpper,Q(1n,16n)));T("linear drift",()=>eq(band(Q(1n,16n),Q(1n,100n),4n,Q(2n)).endpointWeightedEventUpper,Q(57n,400n)));T("cap",()=>eq(band(o,o,100n,o).endpointWeightedEventUpper,o));T("positive defect rate",()=>defect(Q(1000n),Q(5n),o,o,Q(1n,1000n),1n,o).charge[0]>0n);T("trivial defect rate",()=>eq(defect(Q(8n),Q(5n),o,o,o,1n,o).p,o));T("defect coefficient",()=>eq(defect(Q(64n),z,o,o,o,1n,z).alpha,Q(7n)));T("dyadic charge",()=>defect(Q(64n),z,o,o,o,1n,z).bits===6n);T("length selection",()=>center(Q(100n),sh,0,Q(1n,1000n),o).m===33333n);T("area count",()=>center(Q(100n),sh,0,Q(1n,1000n),o).k===10000000000n);T("long loop criterion",()=>center(Q(100n),sh,0,Q(1n,1000n),o).informative);T("short loop honest",()=>!center(Q(100n),[4n,4n,4n],0,o,o).informative);T("center zero beta",()=>center(z,[4n,4n,4n],0,o,z).informative);T("center dyadic bound",()=>cmp(pow(Q(7n,8n),8n),Q(1n,2n))<0);T("conditional loop density",()=>{const q=Q(1n,64n),eps=sub(div(add(o,q),pow(sub(o,q),3n)),o);return cmp(eps,Q(1n,8n))<=0&&cmp(mul(add(o,eps),Q(3n,4n)),Q(7n,8n))<=0});T("spectral exponent",()=>center(Q(100n),sh,0,Q(1n,1000n),o).sliceSpectralMassDyadicExponent===1249999999n);T("negative eigenvalue allowed",()=>auditModel().negativeEigenvalue[0]<0n);T("repeat exact",()=>auditModel().repeatExact);T("endpoint identity",()=>auditModel().identity&&auditModel().bound);T("scope flags",()=>!center(z,sh,0,o,o).fullPhysicalGapCertified&&!band(z,o,1n,z).fullPhysicalGapCertified);T("invalid",()=>[()=>band(Q(2n),o,1n,z),()=>band(z,z,1n,z),()=>band(z,o,0n,z),()=>defect(Q(7n),z,o,o,o,1n,z),()=>defect(Q(8n),z,o,Q(3n),o,1n,z),()=>center(z,sh,3,o,z)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {band,defect,center,auditModel,audit};
