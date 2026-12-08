function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function neg(x){return Q(-x[0],x[1])}

function eq(x,y){return x[0]*y[1]===y[0]*x[1]}

function I(){return [Q(1n),Q(0n),Q(0n),Q(0n)]}

function qmul(a,b){const [w,x,y,z]=a,[v,i,j,k]=b;return [sub(mul(w,v),add(add(mul(x,i),mul(y,j)),mul(z,k))),add(add(mul(w,i),mul(x,v)),sub(mul(y,k),mul(z,j))),add(add(mul(w,j),mul(y,v)),sub(mul(z,i),mul(x,k))),add(add(mul(w,k),mul(z,v)),sub(mul(x,j),mul(y,i)))]}

function inv(a){return [a[0],neg(a[1]),neg(a[2]),neg(a[3])]}

function prod(...a){return a.reduce(qmul,I())}

function same(a,b){return a.every((x,i)=>eq(x,b[i]))}

function counts(shape){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>typeof x!=="bigint"||x<3n))throw Error("three extents >=3");const V=shape.reduce((a,b)=>a*b,1n),wrap=shape.map(x=>V/x),pairs=[];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){const double=V/(shape[i]*shape[j]);pairs.push({i,j,doubleSeamFaces:double,oneSeamFaces:wrap[i]+wrap[j]-2n*double,mixedHessianCoefficient:4n*double,logCrossOddsCoefficient:16n*double})}
return {shape,V,treeLinks:V-1n,nonTreeLinks:2n*V+1n,curvatureCoordinates:2n*V-2n,globalHolonomies:3n,openCurvatureCoordinates:2n*V+1n-wrap.reduce((a,b)=>a+b,0n),seamCurvatureCoordinates:wrap.reduce((a,b)=>a+b,0n)-3n,residualFaces:V+2n,wrap,pairs}}

function geometry(shape){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>!Number.isSafeInteger(x)||x<3)||shape.reduce((a,b)=>a*b,1)>4096)throw Error("small geometry <=4096 vertices");const [a,b,c]=shape,V=a*b*c,str=[1,a,a*b],v=(x,y,z)=>x+a*(y+b*z),co=(x,i)=>Math.floor(x/str[i])%shape[i],step=(x,i)=>x+(co(x,i)===shape[i]-1?1-shape[i]:1)*str[i],id=(x,i)=>3*x+i,tree=[],roots=[id(v(a-1,0,0),0),id(v(0,b-1,0),1),id(v(0,0,c-1),2)],jobs=[];
for(let x=0;x<V;x++){if(co(x,0)<a-1)tree.push(id(x,0));if(co(x,0)===0&&co(x,1)<b-1)tree.push(id(x,1));if(co(x,0)===0&&co(x,1)===0&&co(x,2)<c-1)tree.push(id(x,2))}
function job(x,i,j,kind){const target=kind==="along"?id(step(x,i),j):id(step(x,j),i);jobs.push({x,i,j,kind,target,face:`${x}:${i}:${j}`})}
for(let y=0;y<b-1;y++)for(let z=0;z<c;z++)job(v(0,y,z),1,2,"along");
for(let z=0;z<c-1;z++)job(v(0,b-1,z),1,2,"seam");
for(let x=0;x<a-1;x++)for(let y=0;y<b;y++)for(let z=0;z<c;z++)for(const j of [1,2])job(v(x,y,z),0,j,"along");
for(let y=0;y<b-1;y++)job(v(a-1,y,0),0,1,"seam");
for(let y=0;y<b;y++)for(let z=0;z<c-1;z++)job(v(a-1,y,z),0,2,"seam");
const known=new Set([...tree,...roots]),faces=new Set();for(const j of jobs){const x=j.x,i=j.i,k=j.j,es=[id(x,i),id(step(x,i),k),id(step(x,k),i),id(x,k)];if(known.has(j.target)||!es.includes(j.target)||es.some(e=>e!==j.target&&!known.has(e))||faces.has(j.face))throw Error("triangular dependency");known.add(j.target);faces.add(j.face)}
if(known.size!==3*V||tree.length!==V-1||jobs.length!==2*V-2)throw Error("counts");
return {shape,V,str,tree,roots,jobs,verified:true}}

function face(shape,U,x,i,j){const str=[1,shape[0],shape[0]*shape[1]],step=(x,i)=>x+(Math.floor(x/str[i])%shape[i]===shape[i]-1?1-shape[i]:1)*str[i];return prod(U[3*x+i],U[3*step(x,i)+j],inv(U[3*step(x,j)+i]),inv(U[3*x+j]))}

function encode(shape,U){const g=geometry(shape);if(U.length!==3*g.V||g.tree.some(e=>!same(U[e],I())))throw Error("tree gauge required");return {H:g.roots.map(e=>U[e]),P:g.jobs.map(j=>face(shape,U,j.x,j.i,j.j))}}

function reconstruct(shape,H,P){const g=geometry(shape),U=Array(3*g.V),step=(x,i)=>x+(Math.floor(x/g.str[i])%shape[i]===shape[i]-1?1-shape[i]:1)*g.str[i];if(H.length!==3||P.length!==g.jobs.length)throw Error("coordinate count");g.tree.forEach(e=>U[e]=I());g.roots.forEach((e,i)=>U[e]=H[i]);g.jobs.forEach((job,k)=>{const {x,i,j,kind,target}=job;U[target]=kind==="along"?prod(P[k],U[3*x+j]):prod(inv(U[3*x+j]),inv(P[k]),U[3*x+i],U[3*step(x,i)+j])});return U}

function spatialAction(shape,U){const V=shape.reduce((a,b)=>a*b,1);let s=Q(0n);for(let x=0;x<V;x++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)s=add(s,sub(Q(1n),face(shape,U,x,i,j)[0]));return s}

function auditGeometry(shape){const g=geometry(shape),z=Q(0n),o=Q(1n),qs=[I(),[z,o,z,z],[z,z,o,z],[z,z,z,o],[Q(3n,5n),Q(4n,5n),z,z],[Q(5n,13n),z,Q(12n,13n),z]],U=Array.from({length:3*g.V},(_,i)=>qs[(i*7+Math.floor(i/4))%qs.length]);g.tree.forEach(e=>U[e]=I());const enc=encode(shape,U),out=reconstruct(shape,enc.H,enc.P),roundtrip=U.every((q,i)=>same(q,out[i]));let seams=true,center=true;
for(let axis=0;axis<3;axis++){const H=enc.H.slice();H[axis]=prod(qs[axis+1],H[axis]);const X=reconstruct(shape,H,enc.P);for(let e=0;e<U.length;e++){const x=Math.floor(e/3),i=e%3;if(i!==axis||Math.floor(x/g.str[i])%shape[i]!==shape[i]-1)seams&&=same(U[e],X[e])}H[axis]=enc.H[axis].map(neg);const Y=reconstruct(shape,H,enc.P);for(let e=0;e<U.length;e++){const x=Math.floor(e/3),i=e%3,s=i===axis&&Math.floor(x/g.str[i])%shape[i]===shape[i]-1;center&&=same(Y[e],s?U[e].map(neg):U[e])}center&&=eq(spatialAction(shape,Y),spatialAction(shape,U))}
const H=[qs[1],qs[2],qs[4]],F=reconstruct(shape,H,g.jobs.map(()=>I())),exact=spatialAction(shape,F),expected=[0,1,2].reduce((s,i)=>{for(let j=i+1;j<3;j++)s=add(s,mul(Q(BigInt(shape[3-i-j])),sub(o,prod(H[i],H[j],inv(H[i]),inv(H[j]))[0])));return s},z);
const pairCounts=[];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let n=0;for(let x=0;x<g.V;x++)if(Math.floor(x/g.str[i])%shape[i]===shape[i]-1&&Math.floor(x/g.str[j])%shape[j]===shape[j]-1)n++;pairCounts.push(n===shape[3-i-j])}
return {shape,roundtrip,seams,center,flatSelectedAction:exact,flatExpected:expected,flatIdentity:eq(exact,expected),pairCounts:pairCounts.every(Boolean)}}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const c=counts([3n,4n,5n]);T("tree count",()=>c.treeLinks===59n);T("coordinates",()=>c.curvatureCoordinates===118n&&c.nonTreeLinks===121n);T("open and seam",()=>c.openCurvatureCoordinates+c.seamCurvatureCoordinates===c.curvatureCoordinates);T("residual",()=>c.residualFaces===62n);T("double seams",()=>c.pairs.map(x=>x.doubleSeamFaces).join(",")==="5,4,3");T("mixed coefficient",()=>c.pairs[0].mixedHessianCoefficient===20n);for(const sh of [[3,3,3],[3,4,5],[5,3,4]]){const a=auditGeometry(sh);T("roundtrip "+sh,()=>a.roundtrip);T("seam support "+sh,()=>a.seams);T("center "+sh,()=>a.center);T("flat potential "+sh,()=>a.flatIdentity&&a.pairCounts)}T("invalid",()=>{try{counts([2n,3n,4n]);return false}catch{return true}});return {status:"PASS",passed:n}}

export {counts,geometry,encode,reconstruct,spatialAction,auditGeometry,audit};
