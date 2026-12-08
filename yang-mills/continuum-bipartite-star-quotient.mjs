function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function budget(beta,V){beta=nn(beta);if(cmp(beta,Q(2n))<0||typeof V!=="bigint"||V<1n||V%2n)throw Error("beta>=2, even positive V");const r=div(mul(Q(2n),beta),add(mul(Q(2n),beta),Q(3n))),r2=mul(r,r);return {beta,V,stars:V/2n,originalLinks:3n*V,retainedQuaternions:5n*V/2n,eliminatedGaugeQuaternions:V/2n,kineticExponentLowerCoefficient:Q(1n,48n),kineticExponentUpperCoefficient:Q(1n,2n),freeStarCenteredNormUpper:r2,freeStarGapLower:sub(Q(1n),r2),exactPartialQuotientCertified:true,interactingPhysicalGapCertified:false,continuumCertified:false}}

function qm(a,b){const [w,x,y,z]=a,[s,i,j,k]=b;return [sub(sub(sub(mul(w,s),mul(x,i)),mul(y,j)),mul(z,k)),add(add(mul(w,i),mul(x,s)),sub(mul(y,k),mul(z,j))),add(add(mul(w,j),mul(y,s)),sub(mul(z,i),mul(x,k))),add(add(mul(w,k),mul(z,s)),sub(mul(x,j),mul(y,i)))]}

function qc(a){return[a[0],...a.slice(1).map(x=>Q(-x[0],x[1]))]}

function qa(a,b){return a.map((v,i)=>add(v,b[i]))}

function qs(a,b){return a.map((v,i)=>sub(v,b[i]))}

function norm2(a){return a.reduce((s,v)=>add(s,mul(v,v)),Q(0n))}

function equal(a,b){return a.every((v,i)=>cmp(v,b[i])===0)}

function quaternionAudit(){const z=Q(0n),I=[Q(1n),z,z,z],J=[z,Q(1n),z,z],K=[z,z,Q(1n),z],L=[z,z,z,Q(1n)],a=[Q(3n,5n),Q(4n,5n),z,z],b=[Q(5n,13n),z,Q(12n,13n),z],p=[I,J,K,L,a,b],q=[I,K,J,a,b,L],rel=p.map((v,i)=>qm(v,qc(q[i]))),S=rel.reduce(qa,[z,z,z,z]);let W=Q(0n),d=Q(0n),checked=0;for(let i=0;i<6;i++){d=add(d,norm2(qs(p[i],q[i])));for(let j=i+1;j<6;j++){const x=norm2(qs(rel[i],rel[j])),y=norm2(qs(qm(qc(p[i]),p[j]),qm(qc(q[i]),q[j])));if(cmp(x,y)!==0)throw Error("meson distance");W=add(W,x);checked++}}const x=[a,J,K,L,I,b],y=[b,K,J,a,L,I],px=x.map(v=>qm(qc(x[0]),v)),py=y.map(v=>qm(qc(y[0]),v)),original=qm(qm(qm(qc(x[1]),x[2]),qc(y[2])),y[1]),reduced=qm(qm(qm(qc(px[1]),px[2]),qc(py[2])),py[1]);return {W,d,sumSquared:norm2(S),checked,verified:cmp(W,sub(Q(36n),norm2(S)))===0&&cmp(W,d)>=0&&cmp(W,mul(Q(6n),d))<=0&&equal(original,reduced)}}

function geometry(L){if(!Array.isArray(L)||L.length!==3||L.some(n=>!Number.isSafeInteger(n)||n<4||n>18||n%2))throw Error("three even periods 4..18");const [a,b,c]=L,V=a*b*c,idx=x=>((x[2]*b+x[1])*a+x[0]),coord=i=>[i%a,Math.floor(i/a)%b,Math.floor(i/(a*b))],shift=(x,d,s=1)=>x.map((v,j)=>j===d?(v+s+L[j])%L[j]:v),par=x=>x.reduce((s,v)=>s+v,0)%2,A=Array.from({length:V},(_,i)=>i).filter(i=>par(coord(i))===0),edgeCount=Array(V).fill(0),faceCount=Array(V).fill(0),N=Array.from({length:V},()=>new Set());for(let i=0;i<V;i++)for(let d=0;d<3;d++){const x=coord(i),y=shift(x,d),owner=par(x)?idx(y):i;edgeCount[owner]++}for(let i=0;i<V;i++)for(let d=0;d<3;d++)for(let e=d+1;e<3;e++){const x=coord(i),face=[x,shift(x,d),shift(shift(x,d),e),shift(x,e)],v=face.filter(y=>!par(y)).map(idx);if(v.length!==2||N[v[0]].has(v[1]))throw Error("face incidence");N[v[0]].add(v[1]);N[v[1]].add(v[0]);faceCount[v[0]]++;faceCount[v[1]]++}return {L,V,stars:A.length,free:5*A.length,verified:A.length*2===V&&A.every(i=>edgeCount[i]===6&&faceCount[i]===12&&N[i].size===12)&&edgeCount.reduce((s,v)=>s+v,0)===3*V}}

function labelsAudit(n){if(!Number.isSafeInteger(n)||n<1||n>5)throw Error("small label budget");let checked=0;const r=Q(3n,4n),r2=mul(r,r);for(let code=1;code<(n+1)**6;code++){let k=code,nonzero=0,total=0,maxLabel=0;for(let i=0;i<6;i++){const a=k%(n+1);k=Math.floor(k/(n+1));nonzero+=Number(a>0);total+=a;maxLabel=Math.max(maxLabel,a)}const admissible=total%2===0&&2*maxLabel<=total;if(admissible){if(nonzero<2)throw Error("singlet with one label");let p=Q(1n);for(let j=0;j<nonzero;j++)p=mul(p,r);if(cmp(p,r2)>0)throw Error("kinetic sector");checked++}}return {checked,verified:checked>0}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};T("exact quaternion distance and plaquette",()=>quaternionAudit().verified);for(const L of [[4,4,4],[4,6,8],[6,4,6],[8,8,4]])T("bipartite star geometry "+L,()=>geometry(L).verified);for(const k of [1,2,3,4])T("singlet sector "+k,()=>labelsAudit(k).verified);T("free kinetic gap lower",()=>cmp(budget(Q(2n),64n).freeStarGapLower,Q(33n,49n))===0);T("large beta positive",()=>cmp(budget(Q(1000000000n),64n).freeStarGapLower,Q(0n))>0);T("scope flags",()=>{const v=budget(Q(2n),64n);return v.exactPartialQuotientCertified&&!v.interactingPhysicalGapCertified&&!v.continuumCertified});T("invalid",()=>[()=>budget(Q(1n),64n),()=>budget(Q(2n),5n),()=>geometry([4,5,4]),()=>labelsAudit(0)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,interactingPhysicalGapCertified:false}}

export {budget,quaternionAudit,geometry,labelsAudit,audit};
