// AR40 exact certificate replay; no external dependencies.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,m)=>((a%m)+m)%m, mn=(a,m)=>((a%m)+m)%m;
 const abs=a=>a<0n?-a:a;
 const fact=n=>{let v=1n;for(let i=2n;i<=n;i++)v*=i;return v};
 assert(780000n**2n>607500000000n&&fact(10n)*200n**5n*780000n<1000n*157n**5n*10n**10n,"Minkowski bound");
 const bound=1000,primes=[];for(let l=2;l<=bound;l++)if(primes.every(p=>p*p>l||l%p!==0))primes.push(l);
 const S=new Set([2,3,5]),ideals=[],by=new Map();
 function addIdeal(l,f,z,T){if(!by.has(l))by.set(l,[]);by.get(l).push(ideals.length);ideals.push({l,f,z,T})}
 function mul2(a,b,l){return [mn(a[0]*b[0]-a[1]*b[1],l),mn(a[0]*b[1]+a[1]*b[0]-a[1]*b[1],l)]}
 function pow2(a,k,l){let b=[1,0];while(k){if(k%2)b=mul2(b,a,l);a=mul2(a,a,l);k=Math.floor(k/2)}return b}
 function rem(a,T,l){a=a.slice();const d=T.length-1;for(let i=a.length-1;i>=d;i--){const c=a[i];for(let j=0;j<d;j++)a[i-d+j]=mn(a[i-d+j]-c*T[j],l)}return a.slice(0,d)}
 for(const l of primes){if(S.has(l))continue;
  if(l%3===1){
   const zs=Array.from({length:l},(_,i)=>i).filter(z=>(z*z+z+1)%l===0);assert(zs.length===2,"split zeta");
   const roots=Array.from({length:l},(_,i)=>i).filter(x=>pow2([x,0],5,l)[0]===2%l);
   for(const z of zs)for(const x of roots)addIdeal(l,1,z,[mn(-x,l),1]);
   // If l!=1 mod 5, the unique rational root times the nontrivial fifth roots
   // accounts for all other factors, whose degree is ord_5(l).
   // If l=1 mod5 then the binomial either splits completely or is irreducible.
   assert(roots.length===(l%5===1?(roots.length?5:0):1),"root count");
   if(l*l<=bound&&l%5===4){
    let count=0;for(let a=0;a<l;a++)for(let b=0;b<l;b++){
     if(Array.from({length:l},(_,i)=>i).some(x=>(x*x+b*x+a)%l===0))continue;
     const T=[a,b,1];if(rem([l-2,0,0,0,0,1],T,l).every(x=>x===0)){for(const z of zs)addIdeal(l,2,z,T);count++}
    }assert(count===2,"two irreducible quadratic factors");
   }
  }else if(l*l<=bound){
   assert(l**4>bound,"no higher-degree inert ideals");
   for(let a=0;a<l;a++)for(let b=0;b<l;b++){const w=pow2([a,b],5,l);if(w[0]===2%l&&w[1]===0)addIdeal(l,2,null,[a,b])}
  }
 }
 assert(ideals.length===165,"complete ideal list");
 function vanish(I,a,b){const {l,z,T,f}=I;if(z!==null){return rem(a.map((x,i)=>mn(Number(x)+z*Number(b[i]),l)),T,l).every(x=>x===0)}
  let r=[0,0];for(let i=4;i>=0;i--){r=mul2(r,T,l);r=[mn(r[0]+Number(a[i]),l),mn(r[1]+Number(b[i]),l)]}return r[0]===0&&r[1]===0}
 function mulF(a,b){const c=Array(5).fill(0n);for(let i=0;i<5;i++)for(let j=0;j<5;j++)c[(i+j)%5]+=a[i]*b[j]*(i+j>=5?2n:1n);return c}
 function det(A){A=A.map(r=>r.slice());let prev=1n,sgn=1n;for(let k=0;k<A.length-1;k++){
  if(A[k][k]===0n){const j=A.findIndex((r,i)=>i>k&&r[k]!==0n);if(j<0)return 0n;[A[k],A[j]]=[A[j],A[k]];sgn=-sgn}
  const p=A[k][k];for(let i=k+1;i<A.length;i++){for(let j=k+1;j<A.length;j++){const v=p*A[i][j]-A[i][k]*A[k][j];assert(v%prev===0n,"Bareiss exact division");A[i][j]=v/prev}A[i][k]=0n}prev=p
 }return sgn*A[A.length-1][A.length-1]}
 function norm(a,b){const aa=mulF(a,a),ab=mulF(a,b),bb=mulF(b,b),c=aa.map((x,i)=>x-ab[i]+bb[i]);return abs(det(Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>c[(i-j+5)%5]*(i<j?2n:1n)))))}
 function addBasis(B,row){row=row.slice();for(let i=0;i<row.length;i++){if(!row[i])continue;if(!B.has(i)){if(row[i]===2)row=row.map(v=>mn(-v,3));B.set(i,row);return true}const c=row[i];row=row.map((v,j)=>mn(v-c*B.get(i)[j],3))}return false}
 function rank(rows){const B=new Map();for(const r of rows)addBasis(B,r);return B.size}
 function val(n,p){let e=0;assert(n>0n,"nonzero norm");while(n%p===0n){n/=p;e++}return[e,n]}
 const witnessText="1323121112 1122312133 3231112321 2322222112 1232133211 1121123211 3323323132 3122333233 1332212211 1111331112 3121231122 3221231322 3222332232 2232331111 3321232132 1311221223 1322331231 3222211232 3231112111 2231213123 1322313112 1122222321 2213312121 1132332232 2113332213 1322131231 1333131123 1121131322 3322231112 1212232313 1231133212 2311333233 2111223111 1311321323 2213112322 1132223331 2231333133 2233311123 3232231321 1133211321 3133131211 2221231312 2131221313 3122232132 1212132332 1231121311 1332223221 1331333323 3313222133 1122121332 3111322332 2232331221 2331332233 3223223211 2332123312 2112311332 3212211323 3223322232 2222331221 3212112121 2112213312 2211123232 1121232321 2322223333 1131122311 3332313222 2133311221 3322123221 1332132221 1212123233 2311333112 2112113331 1132131322 2332211123 1113221132 3122123212 2212122112 1131211232 2213312113 2232321113 2323312311 3232123131 2321112323 1121332111 2311211212 1123222132 1213231211 2222112133 2221322131 3221311113 2212223313 3312121312 3213321122 3223233132 3232213211 3211331222 2332223312 3311113122 1222113113 3313221121 2322233133 1212121333 2313112133 3121312312 3323212132 2233131322 2112312212 3131113313 1311212233 2331223122 1322131232 3311222132 1131321222 1211132233 1221232223 2312323223 3232122112 3323111112 2322212231 1321311233 1122322133 2322112131 1322321132 1132132112 1122231231 3313121312 2123211211 2322311312 3311221113 1322133331 1313123312 3121312213 3133322331 3221313221 1322121312 1222322121 1223222313 3332222112 2321121313 2212112132 3221232311 1111223232 2121111323 1223133111 3323113122 1112113312 2331213131 2112211333 2112113323 3132233332 3231223332 2211331213 1213231321 2321322122 3131311212 1113132323 3123133222 3122231133 1223222133 1122113332 1212331113 0323014403 4432044101 2130013134 0241134302";
 const rows=[];let idealValuations=0;
 for(const w of witnessText.split(" ")){assert(w.length===10,"witness length");const v=[...w].map(c=>BigInt(Number(c)-2)),a=v.slice(0,5),b=v.slice(5),N=norm(a,b),row=Array(ideals.length).fill(0);let z=N;
  for(const l of primes){const [e,left]=val(z,BigInt(l));z=left;if(!e||S.has(l))continue;
   const inds=(by.get(l)||[]).filter(i=>vanish(ideals[i],a,b)),d=inds.reduce((s,i)=>s+ideals[i].f,0);
   assert(inds.length>0&&d<=e,"prime norm coverage");
   if(d===e){for(const i of inds){row[i]=1;idealValuations++}}
   else{assert(inds.length===1&&e%d===0&&BigInt(l)**BigInt(e-d)<=1000n,"unique valuation, no hidden large prime");row[inds[0]]=e/d%3;idealValuations++}
  }assert(z===1n,"complete norm factorization");rows.push(row)
 }
 const classRank=rank(rows);assert(rows.length===165&&classRank===165,"S-class group mod 3 certificate");
 // Local rings over Q_3(zeta), with unramified degrees 1,2,4. N=3^10=lambda^20 up to a unit.
 const N=3n**10n,a0=23n;
 assert(mod(a0**5n-2n,N)===0n,"Hensel root");
 const quartic=[a0**4n,a0**3n,a0**2n,a0,1n].map(x=>Number(x%3n));
 for(let d=1;d<=2;d++)for(let i=0;i<3**d;i++){let x=i;const T=[];for(let j=0;j<d;j++){T.push(x%3);x=Math.floor(x/3)}T.push(1);assert(!rem(quartic,T,3).every(x=>x===0),"quartic irreducibility")}
 assert(![0,1,2].some(x=>(x*x+1)%3===0),"quadratic irreducibility");
 let localClassCalls=0;
 function ring(f){
  const g=f===1?[mod(-a0,N),1n]:f===2?[1n,0n,1n]:[a0**4n,a0**3n,a0**2n,a0,1n].map(x=>mod(x,N));
  const scalar=(a,b=0n)=>[a,b,...Array(2*f-2).fill(0n)],one=scalar(1n),zero=scalar(0n),zet=scalar(0n,1n);
  const add=(a,b)=>a.map((x,i)=>mod(x+b[i],N)),sub=(a,b)=>a.map((x,i)=>mod(x-b[i],N)),eq=(a,b)=>a.every((x,i)=>mod(x-b[i],N)===0n);
  function mul(a,b){const r=Array(4*f-2).fill(0n);for(let i=0;i<f;i++)for(let j=0;j<f;j++){const A=a[2*i],B=a[2*i+1],C=b[2*j],D=b[2*j+1];r[2*(i+j)]+=A*C-B*D;r[2*(i+j)+1]+=A*D+B*C-B*D}
   for(let i=2*f-2;i>=f;i--)for(let j=0;j<f;j++){r[2*(i-f+j)]-=r[2*i]*g[j];r[2*(i-f+j)+1]-=r[2*i+1]*g[j]}return r.slice(0,2*f).map(x=>mod(x,N))}
  function pow(a,e){let r=one;while(e){if(e&1n)r=mul(r,a);e>>=1n;if(e)a=mul(a,a)}return r}
  const lam=sub(one,zet),lam2=mul(lam,lam),lam3=mul(lam2,lam),t=f===1?scalar(a0):[0n,0n,1n,0n,...Array(2*f-4).fill(0n)];
  assert(eq(lam2,mul(scalar(-3n),zet)),"lambda square");
  function res(a){return Array.from({length:f},(_,i)=>Number(mod(a[2*i]+a[2*i+1],3n)))}
  function divlam(a){assert(res(a).every(x=>x===0),"lambda divisibility");const v=[];for(let i=0;i<f;i++){const A=a[2*i],B=a[2*i+1];assert((2n*A-B)%3n===0n&&(A+B)%3n===0n,"exact lambda division");v.push((2n*A-B)/3n,(A+B)/3n)}return v}
  function strip(a){let v=0;while(res(a).every(x=>x===0)){assert(a.some(x=>x!==0n)&&v<14,"precision guard");a=divlam(a);v++}return[v,a.map(x=>mod(x,N))]}
  const basis=Array.from({length:f},(_,i)=>Array.from({length:2*f},(_,j)=>i*2===j?1n:0n));
  function principalInverse(u){const w=sub(one,u);let sum=one,term=one;for(let i=1;i<20;i++){term=mul(term,w);sum=add(sum,term)}assert(eq(mul(u,sum),one),"principal unit inverse");return sum}
  const ig1=basis.map(x=>principalInverse(add(one,mul(lam,x)))),ig2=basis.map(x=>principalInverse(add(one,mul(lam2,x))));
  function cls(a){localClassCalls++;let [v,u]=strip(a);u=pow(u,3n**BigInt(f)-1n);
   const c1=res(divlam(sub(u,one)));for(let i=0;i<f;i++)if(c1[i])u=mul(u,pow(ig1[i],BigInt(c1[i])));
   const c2=res(divlam(divlam(sub(u,one))));for(let i=0;i<f;i++)if(c2[i])u=mul(u,pow(ig2[i],BigInt(c2[i])));
   const w=res(divlam(divlam(divlam(sub(u,one))))),rw=w.flatMap(c=>[BigInt(c),0n]);let tr=Array(f).fill(0);for(let i=0;i<f;i++){const ri=res(pow(rw,3n**BigInt(i)));tr=tr.map((x,j)=>mn(x+ri[j],3))}
   assert(tr.slice(1).every(x=>x===0),"trace rational");return[v%3,...c1,...c2,tr[0]]
  }
  function evaluate(a,b){let r=zero;for(let i=a.length-1;i>=0;i--)r=add(mul(r,t),scalar(a[i],b[i]));return r}
  return {f,scalar,one,zero,t,zet,lam,lam3,add,sub,mul,pow,cls,evaluate,eq}
 }
 const R1=ring(1),R2=ring(2),R4=ring(4);
 // Independent local homomorphism/cube checks on fixed units.
 let homChecks=0;
 for(const R of [R1,R2,R4])for(let a=1n;a<=9n;a++)for(let b=0n;b<=4n;b++){
  const u=R.add(R.one,R.mul(R.lam,R.add(R.scalar(a,b),R.t))),v=R.add(R.one,R.mul(R.lam,R.scalar(b,a)));
  const x=R.cls(u),y=R.cls(v),z=R.cls(R.mul(u,v));assert(z.every((c,i)=>c===mn(x[i]+y[i],3))&&R.cls(R.pow(u,3n)).every(c=>c===0),"local class homomorphism");homChecks++
 }
 const gens=[
 [[0,0,1,1,-1],[0,0,-1,1,0],48],
 [[0,-1,1,-1,1],[0,-1,0,-1,0],300],
 [[-1,0,0,-1,0],[-1,0,0,-1,0],81],
 [[0,-1,-1,0,1],[1,1,-1,-1,0],1],
 [[0,-1,0,1,0],[0,0,1,1,0],108],
 [[-1,-1,1,0,-1],[-1,0,0,-1,-1],2025],
 [[0,-1,0,0,-1],[-1,0,0,-1,0],243],
 [[0,1,1,0,0],[0,0,0,0,0],36],
 [[0,0,0,1,1],[0,0,0,0,0],576]];
 function perms(xs){if(!xs.length)return[[]];return xs.flatMap((x,i)=>perms(xs.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
 const permutations=perms([0,1,2,3,4]);
 function pmul(a,b){return[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]]}
 function normK(a,b){const r=[0n,0n];for(const p of permutations){let z=[1n,0n],sign=1n;for(let i=0;i<5;i++){for(let j=i+1;j<5;j++)if(p[i]>p[j])sign=-sign;const k=(i-p[i]+5)%5,F=i<p[i]?2n:1n;z=pmul(z,[a[k]*F,b[k]*F])}r[0]+=sign*z[0];r[1]+=sign*z[1]}return r}
 const global=[],normRows=[];
 for(const [aa,bb,expect] of gens){const a=aa.map(BigInt),b=bb.map(BigInt),Z=norm(a,b);assert(Z===BigInt(expect),"S-unit norm");let [e2,z]=val(Z,2n);let [,w]=val(z,3n);let [e5,end]=val(w,5n);assert(end===1n&&e2%2===0&&e5%2===0,"S-unit support");
  const lead=[e2/2%3,e5/2%3],local=[...R1.cls(R1.evaluate(a,b)),...R4.cls(R4.evaluate(a,b))];global.push([...lead,...local]);const nk=normK(a,b);assert(nk[0]**2n-nk[0]*nk[1]+nk[1]**2n===Z,"relative norm");
  normRows.push([...lead,...R1.cls(nk.map(x=>mod(x,N)))])
 }
 assert(rank(global)===9&&rank(normRows)===4,"global basis and norm rank");
 const fixtures=[
 [1,[[1,0],[8,78],[11,3],[21,15,46,30],[41,48,80,3]]],
 [4,[[1,3],[8,0],[13,0],[53,39,13,54],[58,42,55,24]]],
 [8,[[2,0],[4,75],[7,0],[74,6,5,0],[60,33,61,78]]],
 [13,[[1,0],[2,57],[26,24],[34,9,41,18],[74,51,4,75]]]];
 const results=[];let localPoints=0,intersectionChecks=0;
 for(const [s,ps] of fixtures){const ths=[R1.pow(R1.t,BigInt(s)),R4.pow(R4.t,BigInt(s))],C=2n**BigInt(s),loc=[];
  for(const p of ps){const [a,b,d,e]=p.map(BigInt);let row=[];
   if(p.length===2){const y=R1.scalar(a,b);assert(R1.cls(R1.sub(R1.pow(y,5n),R1.scalar(C))).every(x=>x===0),"local point cube");for(const [i,R] of [R1,R4].entries())row.push(...R.cls(R.sub(R.scalar(a,b),ths[i])))}
   else{const y=[a,b,d,e];assert(R2.cls(R2.sub(R2.pow(y,5n),R2.scalar(C))).every(x=>x===0),"degree-two point cube");assert(d%3n!==0n||e%3n!==0n,"quadratic coordinate");
    for(const [i,R] of [R1,R4].entries()){const u=R.sub(R.scalar(a,b),ths[i]),v=R.scalar(d,e);row.push(...R.cls(R.add(R.mul(u,u),R.mul(v,v))))}
   }assert(row.length===14,"local vector");loc.push(row);localPoints++
  }
  assert(rank(loc)===5,"full local image");
  const combined=[...global.map((g,i)=>[...normRows[i],...g.slice(2)]),...loc.map(v=>[0,0,0,0,0,0,...v])],combinedRank=rank(combined);
  assert(rank(combined.slice(0,9))===9,"global injection into joint space");
  const dim=9+5-combinedRank;assert(dim===2,"rank bound");
  // Exhaustively check 3^9 coefficients independently of the block-rank dimension.
  const LB=new Map();for(const v of loc)addBasis(LB,v);
  let count=0;for(let code=0;code<3**9;code++){let x=code;const coeff=[];for(let i=0;i<9;i++){coeff.push(x%3);x=Math.floor(x/3)}
   const sum=(rows)=>rows[0].map((_,j)=>mn(rows.reduce((a,r,i)=>a+coeff[i]*r[j],0),3));
   if(sum(normRows).some(x=>x!==0))continue;
   const v=sum(global).slice(2);let z=v.slice();for(let j=0;j<z.length;j++)if(z[j]&&LB.has(j)){const c=z[j];z=z.map((a,i)=>mn(a-c*LB.get(j)[i],3))}
   if(z.every(x=>x===0))count++;intersectionChecks++
  }assert(count===9,"intersection dimension replay");
  results.push({s,localImageRank:5,combinedRank,intersectionSize:count,rankUpper:dim})
 }
 return {status:"PASS",idealCount:ideals.length,principalRelations:rows.length,classRank,idealValuations,globalDimension:9,normRank:4,localClassCalls,homChecks,localPoints,intersectionChecks,results}
}
console.log(JSON.stringify(verify(),null,2));
