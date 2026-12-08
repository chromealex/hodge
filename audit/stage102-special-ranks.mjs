// Independent lower-rank and CM arithmetic audit. Node.js, no dependencies.
function cycleAudit() {
  const assert=(v,m)=>{if(!v)throw Error(m)};
  const units=Array.from({length:6},(_,i)=>16**i);
  const dec=k=>units.map(u=>Math.floor(k/u)%16);
  const enc=a=>a.reduce((s,v,i)=>s+v*units[i],0);
  function comps(n,k,prefix=[]){if(k===1)return [prefix.concat(n)];return Array.from({length:n+1},(_,i)=>comps(n-i,k-1,prefix.concat(i))).flat()}
  function perms(a){return a.length===0?[[]]:a.flatMap((v,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[v,...p]))}
  const ps=perms([0,1,2,3,4,5]);
  function orbit(a){const v=a.map(x=>x+1);return [v,v.map(x=>-x)].flatMap(b=>Array.from({length:6},(_,i)=>b.map(x=>((x+i)%6+6)%6))).filter(a=>a.every(Boolean)).map(a=>a.slice().sort((x,y)=>x-y).join("")).sort()[0]}
  const ch=a=>a.slice(0,5).map(v=>((v-a[5])%6+6)%6).join("");
  const out=[];
  for(const [p,t,d,l,which,expected] of [[79,19,28,-1,1,600],[103,6,10,19,2,810]]){
    const mod=a=>(a%p+p)%p;
    const power=(x,n)=>{let a=1;while(n){if(n%2)a=mod(a*x);x=mod(x*x);n=Math.floor(n/2)}return a};
    const inv=x=>{assert(mod(x)!==0,"inverse");return power(mod(x),p-2)};
    assert(which===1?(mod(2*t*t-11)===0&&mod(d*d+6)===0):(mod(2*l*l-1)===0&&mod(3*t*t-5)===0&&mod(d*d+3)===0),"number field reduction");
    const mon=(k,c=1)=>new Map(mod(c)?[[k,mod(c)]]:[]);
    const one=mon(0),zero=()=>new Map();
    const add=(a,b,s=1)=>{const c=new Map(a);for(const [k,v] of b){const z=mod((c.get(k)||0)+s*v);if(z)c.set(k,z);else c.delete(k)}return c};
    const scale=(a,c)=>new Map([...a].map(([k,v])=>[k,mod(v*c)]).filter(x=>x[1]));
    const mul=(a,b)=>{const c=new Map();for(const [i,x] of a)for(const [j,y] of b){const z=mod((c.get(i+j)||0)+x*y);if(z)c.set(i+j,z);else c.delete(i+j)}return c};
    const pow=(a,n)=>{let b=one;for(let i=0;i<n;i++)b=mul(b,a);return b};
    const sum=a=>a.reduce((s,v)=>add(s,v),zero());
    const [x,y,w,u,v,s]=units.map(k=>mon(k)),zs=[u,v,s],P=mul(mul(u,v),s);
    const L=scale(add(x,y),l),C=which===1?mul(mul(add(x,y,-1),add(x,scale(y,2))),add(scale(x,2),y)):scale(mul(add(x,y,-1),sum([scale(pow(x,2),3),scale(mul(x,y),4),scale(pow(y,2),3)])),power(l,3));
    const A=mul(mul(x,y),L),T=add(P,scale(A,t),-1);
    const U=sum(zs.map(z=>pow(z,2))),V=add(sum(zs.map(z=>pow(z,4))),sum([[0,1],[0,2],[1,2]].map(([i,j])=>mul(pow(zs[i],2),pow(zs[j],2)))),-1);
    const f=[add(w,L,-1),add(sum(Array.from({length:6},(_,j)=>mul(pow(w,5-j),pow(L,j)))),scale(mul(mul(x,y),P),6*t),-1),U,V,add(C,scale(T,d)),scale(add(C,scale(T,d),-1),which===1?inv(2):1)];
    const F=add(sum([x,y,w,u,v,s].map(a=>pow(a,6))),mon(enc([1,1,1,1,1,1]),6*t),-1);
    assert(add(F,sum([0,2,4].map(i=>mul(f[i],f[i+1]))),-1).size===0,"containment");
    assert(power(t,6)!==1&&t!==0,"smooth reduction");
    const deriv=(a,j)=>{const b=new Map();for(const [k,v] of a){const n=Math.floor(k/units[j])%16;if(n&&mod(n*v))b.set(k-units[j],mod(n*v))}return b};
    const J=f.map(a=>units.map((_,j)=>deriv(a,j)));
    // Exterior product row by row; mask of columns already selected.
    let dp=new Map([[0,one]]);
    for(let i=0;i<6;i++){const next=new Map();for(const [mask,a] of dp)for(let j=0;j<6;j++)if(!(mask&(1<<j))&&J[i][j].size){let sign=1;for(let k=j+1;k<6;k++)if(mask&(1<<k))sign=-sign;const m=mask|(1<<j);next.set(m,add(next.get(m)||zero(),mul(a,J[i][j]),sign))}dp=next}
    const D=dp.get(63);assert(D&&D.size>0,"determinant");
    const all=comps(12,6).map(enc),edges=new Map(all.map(k=>[k,[]]));const full=units.reduce((a,b)=>a+b,0);
    for(const a of comps(7,6).map(enc))for(const u of units){const x=a+5*u,y=a+full-u;edges.get(x).push([y,inv(t)]);edges.get(y).push([x,t])}
    const seen=new Set(),graph=new Map(),roots=[];
    for(const root of all){if(seen.has(root))continue;const weights=new Map([[root,1]]),queue=[root];let ok=true;
      for(let i=0;i<queue.length;i++){const x=queue[i];for(const [y,c] of edges.get(x)){const v=mod(weights.get(x)*c);if(!weights.has(y)){weights.set(y,v);queue.push(y)}else if(weights.get(y)!==v)ok=false}}
      for(const k of queue)seen.add(k);if(ok){roots.push(root);for(const [k,c] of weights)graph.set(k,[root,c])}
    }
    assert(roots.length===1751,"Jacobian dimension");
    const groups=new Map(),keys=new Map();
    for(const r of roots){const a=dec(r),k=ch(a);keys.set(r,k);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(r)}
    const reduced=zero();for(const [k,c] of D){if(!graph.has(k))continue;const [r,v]=graph.get(k);const z=mod((reduced.get(r)||0)+v*c);if(z)reduced.set(r,z);else reduced.delete(r)}
    const pivots=new Map();
    for(const perm of ps){const rows=new Map();for(const [k,c] of reduced){const a=dec(k),b=enc(perm.map(i=>a[i]));if(!graph.has(b))continue;const [r,v]=graph.get(b),key=keys.get(r);if(!rows.has(key))rows.set(key,Array(groups.get(key).length).fill(0));const row=rows.get(key),i=groups.get(key).indexOf(r);row[i]=mod(row[i]+v*c)}
      for(const [key,row] of rows){if(!pivots.has(key))pivots.set(key,new Map());const basis=pivots.get(key);
        for(let i=0;i<row.length;i++)if(row[i]&&basis.has(i)){const c=row[i],v=basis.get(i);for(let j=i;j<row.length;j++)row[j]=mod(row[j]-c*v[j])}
        const i=row.findIndex(v=>v!==0);if(i>=0){const c=inv(row[i]);basis.set(i,row.map(v=>mod(v*c)))}
      }
    }
    const byOrbit={};let rank=0;
    for(const [key,basis] of pivots){const n=basis.size;if(!n)continue;const k=orbit(dec(groups.get(key)[0]));byOrbit[k]=(byOrbit[k]||0)+n;rank+=n}
    assert(rank===expected&&byOrbit["111135"]===30,"orbit rank lower bound mismatch");
    out.push({p,t,determinantTerms:D.size,jacobianDimension:roots.length,reducedTerms:reduced.size,permutations:ps.length,rankLowerBound:rank,additionalMixedRankLowerBound:byOrbit["111135"],byOrbit});
  }
  return out;
}
function cmAudit() {
  const check=(v,m)=>{if(!v)throw Error(m)};
  const abs=x=>x<0n?-x:x;
  const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a};
  const q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);check(b!==0n,"denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]};
  const add=([a,b],[c,d])=>q(a*d+b*c,b*d),mul=([a,b],[c,d])=>q(a*c,b*d),neg=([a,b])=>[-a,b],div=(a,[b,c])=>mul(a,q(c,b)),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
  const pow=(a,n)=>{let b=q(1);for(let i=0;i<n;i++)b=mul(a,b);return b},str=a=>a.join("/");
  const z1=q(1331,8),z2=q(125,27),s=z=>neg(div(pow(add(z,q(-1)),2),mul(q(4),z)));
  const s1=s(z1),s2=s(z2);check(eq(s1,q(-1750329,42592))&&eq(s2,q(-2401,3375)),"Shimura coordinates");
  // Reduced positive denominators from Errthum, arXiv:0711.4316v2, Table 2
  // (absolute values only; no signed values are imported).
  const den=[1n,1n,5n**3n,5n**6n,2n**10n,3n**3n,5n**6n*11n**3n,11n**6n,3n**3n*5n**3n,5n**6n,5n**6n*17n**6n,5n**6n,2n**10n*5n**6n,2n**10n,3n**6n*5n**6n,5n**6n*23n**6n*29n**3n,2n**16n*5n**6n,2n**10n*3n**3n*5n,5n**6n*11n**6n,3n**3n*5n**6n*11n**6n,3n**6n*5n**6n*17n**3n,2n**10n*5n**6n,2n**10n*3n**3n*5n**6n*7n,2n**10n*5n**6n*11n**6n*17n**6n,5n**6n*17n**6n*29n**6n,2n**16n*5n**6n*11n**6n];
  check(den.length===26&&!den.includes(s1[1]),"CM denominator match");
  const x=q(7,30),w5=div(add(q(42),mul(q(-55),x)),add(q(55),mul(q(300),x)));
  const T=add(add(add(q(1),mul(q(135),pow(x,4))),mul(q(324),pow(x,5))),mul(q(540),pow(x,6)));
  check(eq(w5,x)&&eq(T,q(5776,3375))&&eq(add(q(1),neg(T)),s2),"Atkin Lehner fixed point");
  // Direct ordinary point counts, including the first rank-two block j=1728z.
  const squarefree=n=>{let s=1,x=n;if(x<0){s=-1;x=-x}for(let p=2;p*p<=x;p++){let k=0;while(x%p===0){x/=p;k^=1}if(k)s*=p}return s*x};
  const rows=[];
  for(const [label,z,p,h,expected] of [["1331/8",z1,17,9,-2],["1331/8",z1,29,17,-5],["125/27",z2,13,6,-1],["125/27",z2,31,18,-15]]){
    const mod=x=>(x%p+p)%p, inv=x=>{let y=mod(x);for(let i=1;i<p;i++)if(mod(i*y)===1)return i;throw Error("inverse")},zz=mod(Number(z[0])*inv(Number(z[1])));
    check(mod(h*h+(54-108*zz)*h+729)===0&&mod(2*h+54-108*zz)!==0,"simple h root");
    const j=mod((h+27)*(h+243)**3*inv(mod(h**3))),k=mod(j*inv(1728-j));
    check(j!==0&&mod(1728-j)!==0,"good elliptic reduction");
    let points=1;for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(mod(y*y-x**3-3*k*x-2*k)===0)points++;
    const trace=p+1-points,disc=trace*trace-4*p,field=squarefree(disc);
    check(trace%p!==0&&field===expected,"ordinary reduction field");
    rows.push({z:label,p,h,j,points,trace,field});
  }
  const gcd2=(a,b)=>gcd(a,b);
  const sfBig=n=>{let x=n,y=1n;for(let i=2n;i*i<=x;i++){let e=0;while(x%i===0n){x/=i;e^=1}if(e)y*=i}return y*x};
  const discriminants=[z1,z2].map(z=>{const b=add(q(54),mul(q(-108),z)),disc=add(pow(b,2),q(-2916));const cls=sfBig(disc[0]*disc[1]);check(cls!==1n&&gcd2(disc[0],disc[1])===1n,"quadratic reducibility");return String(cls)});
  // Check characteristic-zero binary identities after clearing denominators.
  // C1=(x-y)(x+2y)(2x+y), C2=(x-y)(3x²+4xy+3y²).
  const conv=(a,b)=>{const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c};
  const bin=[1,6,15,20,15,6,1],ax=[0,0,1,2,1,0,0],ends=[1,0,0,0,0,0,1];
  const c1=conv(conv([1,-1],[1,2]),[2,1]),c2=conv([1,-1],[3,4,3]);
  check(conv(c1,c1).every((v,i)=>v===2*ends[i]+2*bin[i]-33*ax[i]),"binary identity 1");
  check(conv(c2,c2).every((v,i)=>v===8*ends[i]+bin[i]-20*ax[i]),"binary identity 2");
  return {s1:str(s1),s2:str(s2),finiteCMDenominators:den.length,firstDenominatorExcluded:true,secondAtkinLehnerFixedPoint:str(x),secondElkiesCoordinate:str(T),nonCMReductions:rows,quadraticDiscriminantSquareclasses:discriminants,binaryIdentities:2};
}
console.log(JSON.stringify({status:'PASS',cycleLowerBounds:cycleAudit(),CM:cmAudit()},null,2));
