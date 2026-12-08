function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function max(x,y){return cmp(x,y)>=0?x:y}

function casimir(n){return n*(n+2n)}

function local(){const empty=Q(-1n,12n),one=Q(-2n,21n),diff=sub(one,empty),viaFusion=add(Q(-1n,24n),Q(-3n,56n));return {empty,one,diff,viaFusion,defectCoefficient:Q(17n*104n,3n),firstRemainder: add(Q(4n*8n*8n*13n*26n,6n),Q(2n*8n*8n*13n*26n,2n)),secondCross:13n*32n*128n,secondQuartic:2n*13n*832n*1024n}}

function budget(shape,i,t,kappa=Q(1n)){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>typeof x!=="bigint"||x<5n)||![0,1,2].includes(i))throw Error("extents>=5, axis 0..2");t=nn(t);kappa=nn(kappa);if(!kappa[0]||cmp(t,Q(1n,16n))>0)throw Error("kappa>0 and t<=1/16");const L=shape[i],V=shape.reduce((a,b)=>a*b,1n),F=3n*V,t2=mul(t,t),t3=mul(t2,t),rel=sub(sub(Q(1n),mul(Q(8n,3n),t)),mul(Q(600n),t2)),center=sub(Q(3n*L),mul(add(Q(V,4n),Q(L,21n)),t2)),r=mul(Q(2000000n*F),t3),valid=cmp(rel,Q(0n))>0,sep=valid?max(Q(0n),sub(mul(Q(6n),rel),mul(Q(2n),r))):null;return {shape,i,L,V,F,rank:V/L,t,kappa,resonantRelativeCoefficient:rel,rawCenter:center,remainderUpper:r,bandLower:valid?sub(center,r):null,bandUpper:valid?add(center,r):null,nextEnergyLower:valid?sub(add(center,mul(Q(6n),rel)),r):null,dimensionlessSeparationLower:sep,physicalSeparationLower:sep?Q(sep[0]*kappa[1],sep[1]*2n*kappa[0]):null,isolatedLowestRankCertified:!!sep&&cmp(sep,Q(0n))>0,fixedCouplingLengthUniformFullGap:false,weakCouplingMassGapEstablished:false}}

function parityAudit(){// clean two-face union, parity toggled on symmetric difference; at most two occupied unit edges.
let min=99n,cases=0;for(let mask=0;mask<128;mask++){const n=Array.from({length:7},(_,i)=>BigInt((mask>>i)&1));if(n.reduce((a,b)=>a+b,0n)>2n)continue;for(let j=0;j<2;j++){const shared=n[0]+2n*BigInt(j),out=[shared,...n.slice(1).map(v=>1n-v)];const d=out.reduce((s,v,i)=>s+casimir(v)-casimir(n[i]),0n);if(d<min)min=d;cases++}}return {min,cases,verified:min>=6n}}

function geometry(shape){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>!Number.isSafeInteger(x)||x<5)||shape.reduce((a,b)=>a*b,1)>4096)throw Error("small shape");const V=shape.reduce((a,b)=>a*b,1),str=[1,shape[0],shape[0]*shape[1]],step=(x,i)=>x+(Math.floor(x/str[i])%shape[i]===shape[i]-1?1-shape[i]:1)*str[i],faces=[],at=Array.from({length:3*V},()=>[]);for(let x=0;x<V;x++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){const f=[3*x+i,3*step(x,i)+j,3*step(x,j)+i,3*x+j];faces.push(f);for(const e of f)at[e].push(faces.length-1)}const pairs=Array.from({length:faces.length},(_,i)=>[...new Set(faces[i].flatMap(e=>at[e]))].map(j=>[i,j])).flat(),inc=Array(3*V).fill(0);for(const [i,j] of pairs)for(const e of new Set([...faces[i],...faces[j]]))inc[e]++;const maxInc=Math.max(...inc);return {V,faces:faces.length,pairs:pairs.length,maxInc,verified:pairs.length===13*faces.length&&maxInc<=104&&at.every(v=>v.length===4)}}

function matrixAudit(){// coefficient identity in finite diagonal free Hamiltonian
const C=[0n,6n,12n],V=[[Q(1n),Q(2n),Q(3n)],[Q(2n),Q(4n),Q(5n)],[Q(3n),Q(5n),Q(6n)]],S=V.map((row,i)=>row.map((v,j)=>i===j?Q(0n):Q(-v[0],v[1]*(C[i]-C[j]))));const Wdiag=V.map((row,i)=>row.reduce((s,v,j)=>i===j?s:add(s,mul(v,S[j][i])),Q(0n)));const expected=V.map((row,i)=>row.reduce((s,v,j)=>i===j?s:add(s,Q(v[0]**2n,v[1]**2n*(C[i]-C[j]))),Q(0n)));return {Wdiag,expected,verified:Wdiag.every((v,i)=>cmp(v,expected[i])===0)}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,z=Q(0n),o=Q(1n),a=local(),b=budget([64n,5n,6n],0,Q(1n,10000n));T("empty",()=>eq(a.empty,Q(-1n,12n)));T("single",()=>eq(a.one,a.viaFusion));T("background",()=>eq(a.diff,Q(-1n,84n)));T("defect coefficient",()=>cmp(a.defectCoefficient,Q(600n))<0);T("cubic budget",()=>cmp(add(add(a.firstRemainder,Q(a.secondCross)),Q(a.secondQuartic,16n)),Q(2000000n))<0);T("clean pair parity",()=>parityAudit().verified);T("normal form",()=>matrixAudit().verified);for(const sh of [[5,5,5],[5,6,7],[7,6,5]])T("geometry "+sh,()=>geometry(sh).verified);T("free separation",()=>eq(budget([64n,5n,6n],0,z).dimensionlessSeparationLower,Q(6n)));T("center",()=>eq(b.rawCenter,sub(Q(192n),mul(add(Q(480n),Q(64n,21n)),Q(1n,100000000n)))));T("positive separation",()=>b.isolatedLowestRankCertified);T("physical",()=>eq(budget([5n,5n,5n],0,z,Q(2n)).physicalSeparationLower,Q(3n,2n)));T("large volume",()=>!budget([1000000n,100n,100n],0,Q(1n,10000n)).isolatedLowestRankCertified);T("flags",()=>!b.fixedCouplingLengthUniformFullGap&&!b.weakCouplingMassGapEstablished);T("validation",()=>[()=>budget([4n,5n,5n],0,z),()=>budget([5n,5n,5n],3,z),()=>budget([5n,5n,5n],0,o),()=>budget([5n,5n,5n],0,z,z)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {local,budget,parityAudit,geometry,matrixAudit,audit};
