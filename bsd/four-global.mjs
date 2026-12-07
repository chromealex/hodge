function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}

function isqrt(n){if(n<0n)throw Error("negative");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){const y=(x+n/x)/2n;if(y>=x)return x;x=y}}

function square(n){if(n<0n)return null;const r=isqrt(n);return r*r===n?r:null}

function frac(a,b=1n){if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]}

function add(a,b){return frac(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}

function neg(a){return [-a[0],a[1]]}

function sub(a,b){return add(a,neg(b))}

function mul(a,b){return frac(a[0]*b[0],a[1]*b[1])}

function div(a,b){return frac(a[0]*b[1],a[1]*b[0])}

function point(n,a,b,c){a=BigInt(a);b=BigInt(b);c=BigInt(c);if(b<=0n||c*c!==a*a*a-BigInt(n)**2n*a*b**4n)throw Error("off curve");return [frac(a,b*b),frac(c,b*b*b)]}

function plus(n,P,Q){
 if(!P)return Q;if(!Q)return P;
 const [x,y]=P,[u,v]=Q,N=BigInt(n);
 const dx=sub(u,x),dy=sub(v,y);
 let m;
 if(dx[0]===0n){if(add(y,v)[0]===0n)return null;if(dy[0])throw Error("invalid vertical line");m=div(sub(mul([3n,1n],mul(x,x)),[N*N,1n]),mul([2n,1n],y))}
 else m=div(dy,dx);
 const z=sub(sub(mul(m,m),x),u),w=sub(mul(m,sub(x,z)),y);
 if(sub(mul(w,w),sub(mul(mul(z,z),z),mul([N*N,1n],z)))[0]!==0n)throw Error("group law off curve");
 return [z,w];
}

function multiple(n,k,P){if(k<0)return multiple(n,-k,P?[P[0],neg(P[1])]:null);let Q=null;while(k){if(k%2)Q=plus(n,Q,P);k=Math.floor(k/2);if(k)P=plus(n,P,P)}return Q}

function integralCover(n,ds,P){
 if(!P)return null;const [[a,b]]=P,N=BigInt(n),T=square(b);
 if(T===null)throw Error("non-square x denominator");
 const U=[];
 for(const [i,v] of [a,a-N*b,a+N*b].entries()){
   const d=BigInt(ds[i]);
   if(v<=0n||v%d)return null;
   const r=square(v/d);if(r===null)return null;U.push(r)
 }
 return [T,...U];
}

function dot(L,Q){return L.reduce((a,b,i)=>a+BigInt(b)*Q[i],0n)}

function key(a,b){return `${a},${b}`}

function findBase(n,ds,P,Q){
 const tors=[null,point(n,0,1,0),point(n,n,1,0),point(n,-n,1,0)];
 for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(const R of tors){
   const B=plus(n,plus(n,i?P:null,j?Q:null),R);
   if(integralCover(n,ds,B))return B;
 }
 return null
}

function verifyWitness(n,cover,lift,w){
 const [T,U,V,W]=w.coordinates.map(BigInt),[a,b,c]=cover.ds.map(BigInt),N=BigInt(n);
 if(T===0n||a*U*U-b*V*V!==N*T*T||c*W*W-a*U*U!==N*T*T)throw Error("not on 2-cover");
 const L=cover.tangents.map(t=>dot(t.line,[T,U,V,W]));
 if(L.some(x=>x===0n))throw Error("outside certified open");
 if(BigInt(w.zNumerator)**2n!==BigInt(lift.a)*L[0]*L[2]||BigInt(w.wNumerator)**2n!==BigInt(lift.b)*L[1]*L[2])throw Error("not on 4-cover");
 return true
}

function globalWitnesses(n,cover,points){
 const P=point(n,...points[0]),Q=point(n,...points[1]);
 const B=findBase(n,cover.ds,P,Q);
 if(!B)throw Error("no coset representative "+n);
 const R=plus(n,P,P),S=plus(n,Q,Q),remaining=new Map(cover.lifts.map(l=>[key(l.a,l.b),l])),found=new Map();
 let searched=0;
 for(let h=0;h<=2&&remaining.size;h++)for(let i=-h;i<=h&&remaining.size;i++)for(let j=-h;j<=h&&remaining.size;j++){
   if(Math.max(Math.abs(i),Math.abs(j))!==h)continue;
   searched++;
   const A=plus(n,B,plus(n,multiple(n,i,R),multiple(n,j,S))),base=integralCover(n,cover.ds,A);
   if(!base)continue;
   for(let sign=0;sign<8&&remaining.size;sign++){
     const C=base.map((v,k)=>k&&sign&(1<<(k-1))?-v:v),L=cover.tangents.map(t=>dot(t.line,C));
     if(L.some(x=>x===0n))continue;
     for(const [id,l] of remaining){
       const z=square(BigInt(l.a)*L[0]*L[2]);if(z===null)continue;
       const w=square(BigInt(l.b)*L[1]*L[2]);if(w===null)continue;
       const witness={a:l.a,b:l.b,coordinates:C.map(String),zNumerator:String(z),wNumerator:String(w)};
       verifyWitness(n,cover,l,witness);found.set(id,witness);remaining.delete(id)
     }
   }
 }
 return {searched,witnesses:cover.lifts.flatMap(l=>found.has(key(l.a,l.b))?[found.get(key(l.a,l.b))]:[]),unresolved:[...remaining.values()].map(({a,b})=>({a,b}))}
}

function verifyTangent(n,cover){
 const d=cover.ds.map(BigInt),offset=[0n,-BigInt(n),BigInt(n)];
 if(d.some(x=>x<=0n)||square(d.reduce((a,b)=>a*b,1n))===null)throw Error("invalid covering class");
 for(let i=0;i<3;i++){
   const j=(i+1)%3,k=(i+2)%3,h=offset[j]-offset[k],[T,A,B]=cover.tangents[i].base.map(BigInt);
   if(gcd(gcd(T,A),B)!==1n||d[j]*A*A-d[k]*B*B!==h*T*T)throw Error("bad tangent point");
   const L=[-h*T,0n,0n,0n];L[j+1]=d[j]*A;L[k+1]=-d[k]*B;
   const g=L.reduce(gcd,0n);
   if(L.some((x,j)=>String(x/g)!==cover.tangents[i].line[j]))throw Error("bad tangent line")
 }
}

function factorSquarefree(n){if(!Number.isSafeInteger(n)||n<1)throw Error("invalid integer");let out=[];for(let p=2;p*p<=n;p++)if(n%p===0){n/=p;out.push(p);if(n%p===0)throw Error("not squarefree")}if(n>1)out.push(n);return out}

function decomp(a,p){if(!a)throw Error("zero");let v=0;while(a%p===0n){a/=p;v++}return [v,a]}

function mod(a,m){return (a%m+m)%m}

function unitSquare(a,p){if(p===2n)return mod(a,8n)===1n;let x=mod(a,p),k=(p-1n)/2n,r=1n;while(k){if(k&1n)r=r*x%p;x=x*x%p;k>>=1n}return r===1n}

function localSquare(a,p){if(!a)return false;const [v,u]=decomp(a,p);return v%2===0&&unitSquare(u,p)}

function checkRootResidue(v,d,r,p,K){
 if(!localSquare(v*d,p))throw Error("local nonsquare");
 const vd=decomp(d,p)[0],vr=(decomp(v,p)[0]-vd)/2;
 if(vr<0||!Number.isInteger(vr))throw Error("nonintegral root");
 const M=p**BigInt(K);
 if(r<0n||r>=M)throw Error("noncanonical residue");
 if(vr>=K){if(r)throw Error("expected zero residue");return true}
 if(!r||decomp(r,p)[0]!==vr)throw Error("wrong root valuation");
 // Verify unit root to enough digits to ensure a genuine root modulo p^K.
 // For odd p this is Hensel on a unit; for p=2 the derivative has valuation 1.
 if(mod(d*r*r-v,p**BigInt(K+vr+vd+(p===2n?1:0)))!==0n)throw Error("insufficient root precision");
 return true
}

function checkLocal(n,cover,lift){
 const ds=cover.ds.map(BigInt),N=BigInt(n),a=BigInt(lift.a),b=BigInt(lift.b);
 const ps=[...new Set([2,...factorSquarefree(n)])];
 for(const d of [...cover.ds,lift.a,lift.b])if(factorSquarefree(Math.abs(d)).some(p=>!ps.includes(p)))throw Error("unsupported twist prime");
 if(lift.finite.length!==ps.length||ps.some(p=>!lift.finite.some(e=>e.p===p)))throw Error("missing bad place");
 for(const e of lift.finite){
   const p=BigInt(e.p),K=18,M=p**BigInt(K),T=BigInt(e.T),X=BigInt(e.X),Q=[T,...e.roots.map(BigInt)],vals=[X,X-N*T*T,X+N*T*T];
   for(let i=0;i<3;i++)checkRootResidue(vals[i],ds[i],Q[i+1],p,K);
   const L=cover.tangents.map(t=>mod(dot(t.line,Q),M));
   if(L.some((v,i)=>String(v)!==e.values[i]||v===0n||decomp(v,p)[0]>K-(p===2n?3:1)))throw Error("unstable tangent");
   if(!localSquare(a*L[0]*L[2],p)||!localSquare(b*L[1]*L[2],p))throw Error("local twist mismatch");
 }
 const {x,signMask,signs}=lift.real,S=1n<<80n,vals=[BigInt(x),BigInt(x)-N,BigInt(x)+N];
 if(vals.some(v=>v<=0n))throw Error("real point out of range");
 const bounds=vals.map((v,i)=>{const u=isqrt(v*S*S/ds[i]);return signMask&(1<<i)?[-u-1n,-u]:[u,u+1n]});
 for(let i=0;i<3;i++){
   const L=cover.tangents[i].line.map(BigInt);let lo=L[0]*S,hi=lo;
   for(let j=0;j<3;j++){const v=L[j+1];lo+=v*bounds[j][v<0n?1:0];hi+=v*bounds[j][v<0n?0:1]}
   if(!(signs[i]===0?lo>0n:hi<0n))throw Error("real sign mismatch");
 }
 if((a<0n?1:0)!==(signs[0]^signs[2])||(b<0n?1:0)!==(signs[1]^signs[2]))throw Error("real twist mismatch");
 return true
}

function tunnell(n){const [a,b,c,d]=n%2?[2,1,32,8]:[8,2,64,16];const cnt=k=>{let s=0;for(let x=0;a*x*x<=n;x++)for(let y=0;a*x*x+b*y*y<=n;y++){const z=n-a*x*x-b*y*y;if(z%k===0){const t=Math.floor(Math.sqrt(z/k));if(t*t*k===z)s+=(x?2:1)*(y?2:1)*(t?2:1)}}return s};return 2*cnt(c)-cnt(d)}

function classify(s2,s3,s4,s10){
 const points=new Map([...s3.witnesses,...s4.curves].map(r=>[r.n,r.points])),zero=new Set(s2.selmerTwoRankZero),rows=[];
 let localChecked=0,globalSoluble=0,hasseFailures=0,unresolved=0,blockedBasis=0;
 for(const r of s10.rows){
   const covers=[];
   if(r.unresolved)throw Error("unresolved prior pairing");
   for(const c of r.covers){
     verifyTangent(r.n,c);
     if(!c.lifts.length){blockedBasis++;continue}
     if(new Set(c.lifts.map(l=>key(l.a,l.b))).size!==c.lifts.length)throw Error("duplicate twist");
     for(const l of c.lifts){checkLocal(r.n,c,l);localChecked++}
     if(zero.has(r.n)){
       const d=tunnell(r.n),tors=[r.n,2,r.n%2?2*r.n:r.n/2];
       if(!d||c.ds.join(",")==="1,1,1"||c.ds.join(",")===tors.join(","))throw Error("not an obstruction class");
       covers.push({ds:c.ds,status:"hasse_failure",tunnellDifference:d,twists:c.lifts.map(({a,b})=>({a,b}))});
       hasseFailures+=c.lifts.length
     }else{
       if(!points.has(r.n))throw Error("missing prior rational points");
       const w=globalWitnesses(r.n,c,points.get(r.n));
       globalSoluble+=w.witnesses.length;unresolved+=w.unresolved.length;
       covers.push({ds:c.ds,status:w.unresolved.length?"partial":"global_soluble",...w})
     }
   }
   rows.push({n:r.n,covers})
 }
 const summary={curves:s10.rows.length,locallySolubleTwists:localChecked,globalSoluble,hasseFailures,unresolved,blockedBasis};
 if(globalSoluble+hasseFailures+unresolved!==localChecked||localChecked!==s10.summary.totalTwists)throw Error("accounting error");
 return {summary,rows}
}

function selftest(){
 const p=point(6,12,1,36),t=point(6,0,1,0);
 if(plus(6,p,[p[0],neg(p[1])])!==null||plus(6,t,t)!==null)throw Error("group inverse");
 if(JSON.stringify(plus(6,plus(6,p,t),t).map(a=>a.map(String)))!==JSON.stringify(p.map(a=>a.map(String))))throw Error("torsion translation");
 checkRootResidue(4n,1n,2n,2n,18);checkRootResidue(9n,1n,3n,3n,12);
 let refused=false;try{checkRootResidue(4n,1n,2n+2n**16n,2n,18)}catch{refused=true}
 if(!refused)throw Error("insufficient precision accepted");
 return true
}

export {classify,selftest,verifyWitness,checkLocal,verifyTangent};
