// Independent mixed-character Frobenius audit; run with Node.js.
function traceAudit(){
const roots=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]],m6=x=>(x%6+6)%6,check=(v,m)=>{if(!v)throw Error(m)};
const out=[];
for(const [p,zn,zd,chars] of [[31,1331,8,["111144","111225"]],[13,1331,8,["111234"]],[13,125,27,["111234","111333"]],[37,1331,8,["111333"]]]){
 let fixedRoot=null;const traces=Object.fromEntries(chars.map(a=>[a,[]]));
 for(const ext of [false,true]){
 const q=ext?p*p:p,mod=x=>(x%p+p)%p;
 let d=2;const sq=new Set(Array.from({length:p},(_,i)=>i*i%p));while(sq.has(d))d++;
 const ad=(a,b)=>ext?(a%p+b%p)%p+p*((Math.floor(a/p)+Math.floor(b/p))%p):(a+b)%p;
 const mu=(a,b)=>{if(!ext)return a*b%p;const x=a%p,y=Math.floor(a/p),u=b%p,v=Math.floor(b/p);return (x*u+d*y*v)%p+p*((x*v+y*u)%p)};
 const add=Array.from({length:q},(_,a)=>Uint16Array.from({length:q},(_,b)=>ad(a,b)));
 const mul=Array.from({length:q},(_,a)=>Uint16Array.from({length:q},(_,b)=>mu(a,b)));
 const neg=Array.from({length:q},(_,a)=>ext?mod(-a%p)+p*mod(-Math.floor(a/p)):mod(-a));
 let g=0,logs,pows;
 for(let a=2;a<q;a++){let v=1;const l=new Int16Array(q).fill(-1),r=[];while(l[v]<0){l[v]=r.length;r.push(v);v=mul[v][a]}if(r.length===q-1&&(fixedRoot===null||r[(q-1)/6]===fixedRoot)){g=a;logs=l;pows=r;break}}
 check(g,"primitive");fixedRoot=pows[(q-1)/6];const z=mod(zn*pows[(q-1-logs[mod(zd)])%(q-1)]);check(z!==0&&z!==1,"smooth reduction");const zi=pows[(q-1-logs[z])%(q-1)],base=logs[zi]%6;
 const boundaryCache=new Map();
 const canon=e=>{let best="";for(let j=0;j<6;j++){const s=e.map(a=>m6(a+j)).sort().join("");if(!best||s<best)best=s}return best};
 const boundary=e=>{const key=canon(e);if(boundaryCache.has(key))return boundaryCache.get(key);
   let all=new Float64Array(q),nz=new Float64Array(q);all[0]=nz[0]=1;
   for(const c of key.split("").map(Number)){const next=new Float64Array(all),nextNZ=new Float64Array(q);for(let i=0;i<q-1;i+=6){const v=pows[(i+c)%(q-1)];for(let s=0;s<q;s++){const k=add[s][v];next[k]+=6*all[s];nextNZ[k]+=6*nz[s]}}check(next.every(Number.isSafeInteger)&&nextNZ.every(Number.isSafeInteger),"unsafe boundary histogram");all=next;nz=nextNZ;}
   const b=(all[0]-nz[0]-1)/(q-1);check(Number.isSafeInteger(b),"boundary");boundaryCache.set(key,b);return b;
 };
 const weights=(a,b,c)=>{const H=Array.from({length:3},()=>[new Int32Array(q),new Int32Array(q)]);
 for(let r=0;r<3;r++)for(let i=0;i<q-1;i++)for(let j=0;j<q-1;j++){
  const k=(r-i-j+2*(q-1))%(q-1),s=add[add[pows[i]][pows[j]]][pows[k]],w=roots[m6(-a*i-b*j-c*k)];H[r][0][s]+=w[0];H[r][1][s]+=w[1];
 }return H};
 const rows=(H,a)=>{const all=Array(q);for(let i=0;i<q-1;i++){const r=i%3,k=(i-r)/3,fac=pows[k],w=roots[m6(-a*k)],x=new Int32Array(q),y=new Int32Array(q);for(let s=0;s<q;s++){const A=H[r][0][s],B=H[r][1][s],j=mul[fac][s];x[j]=A*w[0]-B*w[1];y[j]=A*w[1]+B*w[0]+B*w[1]}all[pows[i]]=[x,y]}return all};
 for(const label of chars){const a=label.split("").map(Number),A=rows(weights(...a.slice(0,3)),a[0]+a[1]+a[2]),B=rows(weights(...a.slice(3)),a[3]+a[4]+a[5]);let X=0,Y=0;
 // Each six-tuple with given product and sum contributes one sixth-root
 // weight; fixing the first four nonzero coordinates leaves at most two
 // ordered pairs. Thus all signed partial sums are bounded by 2(q-1)^4.
 check(Number.isSafeInteger(2*(q-1)**4),"unsafe torus bound");
 for(let i=0;i<q-1;i++){const u=pows[i],v=pows[(logs[zi]-i+q-1)%(q-1)],aa=A[u],bb=B[v];for(let s=0;s<q;s++){const j=add[6%p][neg[s]],x=aa[0][s],y=aa[1][s],c=bb[0][j],d=bb[1][j];X+=x*c-y*d;Y+=x*d+y*c+y*d}}
 const [c,d0]=roots[m6(a[0]*base)];[X,Y]=[X*c-Y*d0,X*d0+Y*c+Y*d0];
 let bx=0,by=0;for(let i=0;i<1296;i++){let k=i,e=[];for(let j=0;j<4;j++){e.push(k%6);k=Math.floor(k/6)}e.push(0,m6(-e.reduce((s,v)=>s+v,0)));const ee=e.slice();ee[0]+=base;const n=boundary(ee),w=roots[m6(-e.reduce((s,v,j)=>s+v*a[j],0))];bx+=n*w[0];by+=n*w[1];check(Number.isSafeInteger(bx)&&Number.isSafeInteger(by),"unsafe Fourier partial sum")}
 check(bx%1296===0&&by%1296===0,"Fourier boundary");const t=[X+bx/1296,Y+by/1296];check(t.every(Number.isSafeInteger),"trace");traces[label].push(t);
 }
 }
 out.push({p,z:`${zn}/${zd}`,traces});
}
return out;
}
function polynomialAudit(rows){
 const ck=(x,m)=>{if(!x)throw Error(m)};
 const U=[[1n,0n],[0n,1n],[-1n,1n],[-1n,0n],[0n,-1n],[1n,-1n]],one=U[0];
 const add=([a,b],[c,d])=>[a+c,b+d],neg=([a,b])=>[-a,-b],sub=(a,b)=>add(a,neg(b)),mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c+b*d],conj=([a,b])=>[a+b,-b],norm=([a,b])=>a*a+a*b+b*b,eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],div=(a,n)=>a.every(x=>x%n===0n)?a.map(x=>x/n):null,pow=(a,n)=>{let r=one;for(let i=0;i<n;i++)r=mul(r,a);return r};
 const bin=(n,k)=>{let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n+1-i)/BigInt(i);return b};
 const pm=(a,b)=>{let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c};
 const trim=a=>{while(a.length&&a[a.length-1]===0n)a.pop();return a};
 const divide=(f,g)=>{let r=f.slice(),q=Array(Math.max(0,f.length-g.length+1)).fill(0n);for(let i=r.length-1;i>=g.length-1;i--){let c=r[i];q[i-g.length+1]=c;for(let j=0;j<g.length;j++)r[i-g.length+1+j]-=c*g[j]}return trim(r).length?null:trim(q)};
 const cyclo=new Map();
 for(let n=1;n<=128;n++){let f=Array(n+1).fill(0n);f[0]=-1n;f[n]=1n;for(let k=1;k<n;k++)if(n%k===0){f=divide(f,cyclo.get(k));ck(f,"cyclotomic recursion")}cyclo.set(n,f)}
 const dims={"111144":4,"111225":3,"111234":2,"111333":4}, capacities={"111144":30,"111225":120,"111234":240,"111333":40};
 const result=[];
 for(const {p,z,traces} of rows){
 const P=BigInt(p);let pi=null;
 for(let a=-2*p;a<=2*p&&!pi;a++)for(let b=-2*p;b<=2*p;b++)if(norm([BigInt(a),BigInt(b)])===P){pi=[BigInt(a),BigInt(b)];break}
 ck(pi,"split prime");
 for(const [label,[t1,t2]] of Object.entries(traces)){
  const d=dims[label],T=t1.map(BigInt),S=t2.map(BigInt),e2=div(sub(mul(T,T),S),2n);ck(e2,"Newton parity");
  const candidates=new Map();
  for(let i=0;i<=4*d;i++)for(const u of U){
   const D=mul(u,mul(pow(pi,i),pow(conj(pi),4*d-i)));
   const e=Array(d+1).fill(null);e[0]=one;e[1]=T;e[2]=e2;
   if(e[d]&&!eq(e[d],D))continue;e[d]=D;
   let ok=true;for(let j=1;j<d;j++){if(!e[j])continue;const a=div(mul(D,conj(e[j])),P**BigInt(4*j));if(!a||(e[d-j]&&!eq(e[d-j],a))){ok=false;break}e[d-j]=a}
   if(!ok||e.some((v,i)=>!v||norm(v)>(bin(d,i)*P**BigInt(2*i))**2n))continue;
   const f=e.map((v,i)=>i%2?neg(v):v),key=f.map(v=>v.join(",")).join(";");
   if(candidates.has(key))continue;
   const A=f.slice().reverse().map(([a,b],i)=>a*P**BigInt(2*i)),B=f.slice().reverse().map(([a,b],i)=>b*P**BigInt(2*i));
   const aa=pm(A,A),ab=pm(A,B),bb=pm(B,B);let poly=trim(aa.map((v,i)=>v+ab[i]+bb[i]));
   let count=0;for(const [n,g] of cyclo){if(g.length-1>2*d)continue;while(true){const q=divide(poly,g);if(!q)break;poly=q;count+=g.length-1}}
   ck(count%2===0,"conjugate root counts");candidates.set(key,{coeff:f.map(v=>v.map(String)),tateRoots:count/2});
  }
  ck(candidates.size>0,"no possible polynomial");const max=Math.max(...Array.from(candidates.values(),x=>x.tateRoots));
  ck(max===0,"additional Tate root");
  result.push({z,p,orbit:label,dimension:d,capacity:capacities[label],traces:[t1,t2],candidates:candidates.size,maxTateRoots:max,polynomials:Array.from(candidates.values())});
 }
 }
 return result;
}
function audit(){
const traces=traceAudit(),polynomials=polynomialAudit(traces);
const expected=[[-310,0,-2227598,0],[-186,1116,576600,-1314648],[182,-52,-35490,18928],[52,-208,25350,-13520],[234,0,-28730,0],[-518,0,2395750,0]];
if(polynomials.length!==expected.length||polynomials.some((r,i)=>r.traces.flat().join()!==expected[i].join()||r.candidates!==1||r.maxTateRoots!==0))throw Error("historical witness mismatch");
const capacity=Object.fromEntries(["1331/8","125/27"].map(z=>[z,[...new Map(polynomials.filter(r=>r.z===z||(r.p===31&&z==="125/27")).map(r=>[r.orbit,r.capacity])).values()].reduce((a,b)=>a+b,0)]));
if(Object.values(capacity).some(c=>c!==430))throw Error("capacity");
return {status:"PASS",distinctWitnesses:polynomials.length,traceCount:2*polynomials.length,excludedMiddleCapacity:capacity,polynomials};
}
console.log(JSON.stringify(audit(), null, 2));
