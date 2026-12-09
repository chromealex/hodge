// AR44 sign-independent exact finite certificate and shortened log replay.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m,abs=x=>x<0n?-x:x;
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function digits(n,m,d){let a=[];for(let i=0;i<d;i++){a.push(n%m);n=Math.floor(n/m)}return a}
 function ring(m,f){const d=f.length-1,one=[1,...Array(d-1).fill(0)],key=a=>a.join(",");
  function red(a){a=a.map(v=>mod(v,m));while(a.length>d){const c=a.pop(),i=a.length-d;for(let j=0;j<d;j++)a[i+j]=mod(a[i+j]-c*f[j],m)}while(a.length<d)a.push(0);return a}
  function mul(a,b){const r=Array(2*d-1).fill(0);for(let i=0;i<d;i++)for(let j=0;j<d;j++)r[i+j]+=a[i]*b[j];return red(r)}
  function pow(a,e){let r=one;while(e){if(e%2)r=mul(r,a);e=Math.floor(e/2);if(e)a=mul(a,a)}return r}
  return {m,d,key,one,red,mul,pow,t:red([0,1])}
 }
 const poly=d=>[-2,...Array(d-1).fill(0),1],EPS=[[-1,1,0]],US=[[1,1,1,1,1],[1,1,0,1,0]];
 function norm(a){const n=a.length,M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(a[(i-j+n)%n])*(i<j?2n:1n)));let prev=1n,sgn=1n;
  for(let k=0;k<n-1;k++){if(M[k][k]===0n){const j=M.findIndex((r,i)=>i>k&&r[k]!==0n);if(j<0)return 0n;[M[k],M[j]]=[M[j],M[k]];sgn=-sgn}
   const p=M[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){const v=p*M[i][j]-M[i][k]*M[k][j];assert(v%prev===0n,"Bareiss");M[i][j]=v/prev}M[i][k]=0n}prev=p
  }return sgn*M[n-1][n-1]
 }
 // Minkowski with pi>157/50, sqrt108<21/2, sqrt50000<224.
 assert(21n**2n>4n*108n&&200n*6n*21n<3n*157n*27n*2n,"cubic Minkowski <3");
 assert(224n**2n>50000n&&200n**2n*120n*224n<14n*157n**2n*3125n,"quintic Minkowski <14");
 function rem(a,f,l){a=a.map(x=>mod(x,l));const d=f.length-1;while(a.length>d){const x=a.pop(),i=a.length-d;for(let j=0;j<d;j++)a[i+j]=mod(a[i+j]-x*f[j],l)}return a}
 let factorTests=0;const classCertificates=[];
 for(const [d,bound,witnesses] of [[3,2,[[2,[0,1,0]]]],[5,13,[[2,[0,1,0,0,0]],[3,[1,0,-1,0,0]],[5,[-1,0,-1,0,0]],[7,[1,0,0,-1,0]],[13,[-1,0,1,0,-1]]]]]){
  const ideals=[];
  for(let l=2;l<=bound;l++){if(Array.from({length:l-2},(_,i)=>i+2).some(p=>p*p<=l&&l%p===0))continue;
   for(let j=1;j<=d&&l**j<=bound;j++)for(let code=0;code<l**j;code++){
    const f=[...digits(code,l,j),1];factorTests++;if(!rem(poly(d),f,l).every(x=>x===0))continue;
    let irreducible=true;for(let e=1;e<=Math.floor(j/2)&&irreducible;e++)for(let k=0;k<l**e;k++)if(rem(f,[...digits(k,l,e),1],l).every(x=>x===0)){irreducible=false;break}
    if(irreducible)ideals.push({l,f,norm:l**j});
   }
  }
  assert(ideals.length===witnesses.length,"complete small-prime ideal enumeration");
  for(const [l,a] of witnesses){const I=ideals.filter(I=>I.norm===l);assert(I.length===1&&abs(norm(a))===BigInt(l)&&rem(a,I[0].f,l).every(x=>x===0),"principal prime witness")}
  classCertificates.push({degree:d,bound,ideals,witnesses:witnesses.map(([l,a])=>({l,a,norm:String(norm(a))})),classNumber:1});
 }
 assert([...EPS,...US].every(a=>norm(a)===1n),"unit norms");
 const es=Array.from({length:5},(_,e)=>[e]),ab=Array.from({length:9},(_,i)=>[Math.floor(i/3),i%3]);
 const twist=(R,U,e)=>U.reduce((v,u,i)=>R.mul(v,R.pow(R.red(u),e[i])),R.one);
 let powerBases=0,liftChecks=0,unitIndependence=0,finiteFieldChecks=0,scalarPairs=0,labelTests=0;
 function full(q,d,U,labels){const R=ring(q*q,poly(d)),ps=new Map();
  for(let n=0;n<q**d;n++){const x=digits(n,q,d),y=R.pow(x,q);ps.set(R.key(y),y);powerBases++;assert(R.key(y)===R.key(R.pow(x.map((a,i)=>a+q*(i+1)),q)),"lift");liftChecks++}
  const sets=labels.map((e,i)=>{const u=twist(R,U,e);if(i){assert(!ps.has(R.key(u)),"nonzero class is not a power");unitIndependence++}
   return new Set([...ps.values()].map(v=>R.key(R.mul(u,v))))});
  return {R,sets}
 }
 const D3=full(3,5,US,ab),D5=full(5,3,EPS,es);
 function pmul(a,b,m){let r=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]=mod(r[i+j]+a[i]*b[j],m);return r}
 function factors(d,q,U,labels,fs){const m=29;assert(fs.reduce((a,b)=>pmul(a,b,m),[1]).join(",")===poly(d).map(x=>mod(x,m)).join(","),"factor identity");
  assert(new Set(fs.map(f=>f.map(x=>mod(x,m)).join(","))).size===fs.length,"distinct factors");
  return fs.map(f=>{if(f.length===3)for(let x=0;x<m;x++)assert(mod(x*x+f[1]*x+f[0],m)!==0,"irreducible quadratic");
   const R=ring(m,f),N=m**R.d,exponent=(N-1)/gcd(q,N-1);
   // Independent field test by cyclic group exponent, not AR42 power-set enumeration.
   const expected=labels.map(e=>{const u=twist(R,U,e);assert(R.key(R.pow(u,N-1))===R.key(R.one),"unit in factor");return R.key(R.pow(u,exponent))});
   const ps=new Set();for(let i=0;i<N;i++)ps.add(R.key(R.pow(digits(i,m,R.d),q)));
   for(let i=0;i<N;i++){const a=digits(i,m,R.d);assert((i===0||R.key(R.pow(a,exponent))===R.key(R.one))===ps.has(R.key(a)),"independent cyclic field criterion");finiteFieldChecks++}
   return {R,exponent,expected}
  })
 }
 const M3=factors(3,5,EPS,es,[[3,1],[9,-3,1]]),M5=factors(5,3,US,ab,[[8,1],[6,10,1],[6,11,1]]);
 function value(R,s,x){const a=R.pow(R.t,s);a[0]=mod(a[0]-x,R.m);return a}
 const fullAllowed=(D,s,x,j)=>D.sets[j].has(D.R.key(value(D.R,s,x)));
 const fieldAllowed=(ps,s,x,j)=>ps.every(({R,exponent,expected})=>{const v=value(R,s,x);return v.every(z=>z===0)||R.key(R.pow(v,exponent))===expected[j]});
 const rows=[];
 for(const s of [1,2,4,7,8,11,13,14]){
  let labels=es.flatMap(([e])=>ab.map(([a,b])=>[e,a,b].join(",")));const steps=[],byMod=[];
  for(const m of [9,25,29]){
   const admitted=new Set();let pairs=0;
   for(let x=0;x<m;x++)for(let y=0;y<m;y++){if(mod(x**3+y**5-2**s,m)!==0)continue;pairs++;scalarPairs++;
    const aa=es.map((_,j)=>j).filter(j=>m===9|| (m===25?fullAllowed(D5,s,x,j):fieldAllowed(M3,s,x,j)));
    const bb=ab.map((_,j)=>j).filter(j=>m===25|| (m===9?fullAllowed(D3,s,y,j):fieldAllowed(M5,s,y,j)));
    for(const i of aa)for(const j of bb){admitted.add([i,...ab[j]].join(","));labelTests++}
   }
   labels=labels.filter(l=>admitted.has(l));steps.push(labels.length);byMod.push({m,pairs,labels:[...admitted].sort()});
  }
  rows.push({s,steps,remaining:labels,byMod});
 }
 assert(rows.map(r=>r.steps.join(",")).join(";")==="5,1,1;0,0,0;0,0,0;0,0,0;0,0,0;0,0,0;5,1,0;0,0,0","all 45 labels, all 8 residues");
 assert(rows[0].remaining.join(";")==="1,2,0"&&rows.slice(1).every(r=>!r.remaining.length),"unique surviving twist");
 // Short independent AR43 log replay: recursive h, no Lagrange inversion, precision only 2^8.
 const N=24,M=256n,modB=x=>(x%M+M)%M;
 function add(a,b){return Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n))}
 function mul(a,b,cap=a.length+b.length-1){const r=Array(cap).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length&&i+j<cap;j++)r[i+j]+=a[i]*b[j];return r}
 function power(a,n,cap){let r=[1n];while(n){if(n%2)r=mul(r,a,cap);n=Math.floor(n/2);if(n)a=mul(a,a,cap)}return r}
 const eq=(a,b)=>add(a,b.map(x=>-x)).every(x=>x===0n);
 const f=[-1n,0n,-1n,1n],g=[-3n,3n,-3n,1n],x=[-1n,1n,-1n];
 assert(eq(add(add([0n,0n,0n,0n,0n,1n],power(x,3,7)),[-2n]),mul(f,g).map(x=>-x)),"cubic divisor identity");
 function redF(a){a=[...a];while(a.length>3){const v=a.pop(),i=a.length-3;for(let j=0;j<3;j++)a[i+j]-=v*f[j]}while(a.length<3)a.push(0n);return a}
 const t=[0n,-2n,1n];
 assert(eq(redF(mul(t,[0n,0n,1n])),x)&&eq(redF(add(add(add(power(t,3,7),power(t,2,5)),t.map(a=>4n*a)),[3n])),[0n]),"parameter identities");
 assert(f[0]%2n!==0n&&f.reduce((a,b)=>a+b,0n)%2n!==0n,"cubic irreducible mod2");
 const trace=[],ts=[];let tn=[1n,0n,0n];
 for(let n=0;n<=15*N+7;n++){let v=0n;for(let i=0;i<3;i++)v+=redF([...Array(i).fill(0n),...tn])[i];trace.push(v);tn=redF(mul(tn,t));
  if(n>=3)assert(v===-trace[n-1]-4n*trace[n-2]-3n*trace[n-3],"trace recurrence");}
 assert(trace.slice(0,3).join(",")==="3,-1,-7","trace initial");
 const h=Array(N+1).fill(0n);h[0]=1n;for(let j=1;j<=N;j++)h[j]=-power(h,6,N+1)[j-1];
 const hh6=power(h,6,N+1);for(let j=1;j<=N;j++)assert(h[j]===-hh6[j-1],"implicit recursion");
 const ih=Array(N+1).fill(0n);ih[0]=1n;for(let j=1;j<=N;j++)for(let i=1;i<=j;i++)ih[j]-=h[i]*ih[j-i];
 assert(eq(mul(h,ih,N+1),[1n]),"inverse");
 const dh=h.map((x,j)=>15n*BigInt(j)*x),dhi=mul(dh,ih,N+1),hh=mul(h,h,N+1),hd=mul(h,dh,N+1);
 const first=dhi.map((x,i)=>-2n*x-(i===0?5n:0n)),cs=[first,first,h.map((x,i)=>5n*x+2n*dh[i]),hh.map((x,i)=>-5n*x-2n*hd[i])],ds=[1,2,4,7];
 assert(cs.map(a=>String(a[0])).join(",")==="-5,-5,5,-5","leading factors");
 function v2(n){n=abs(n);assert(n!==0n,"nonzero");let v=0;while(n%2n===0n){n/=2n;v++}return v}
 function invOdd(a){for(let j=1n;j<M;j+=2n)if(modB(a*j)===1n)return j;throw Error("inverse")}
 for(let j=N+1;j<=N+2;j++){assert(BigInt(15*j+7)<2n**BigInt(Math.floor(j/2))&&15*j+37<2*(15*j+7)&&j+4-Math.floor(j/2)>8,"tail");}
 let logTerms=0;
 function logs(tr){return cs.map((a,i)=>{let r=0n;for(let j=0;j<=N;j++){const n=BigInt(ds[i]+15*j),v=v2(n),num=2n**BigInt(j+4)*a[j]*tr[Number(n)];assert(num%2n**BigInt(v)===0n,"scaled integral");r=modB(r+num/2n**BigInt(v)*invOdd(n/2n**BigInt(v)));logTerms++}return r})}
 const P=logs(Array(trace.length).fill(1n)),D=logs(trace),minors=[[0,2],[0,3],[2,3]].map(([i,j])=>modB(P[i]*D[j]-P[j]*D[i]));
 assert(P.join(",")==="108,4,124,16"&&D.join(",")==="124,52,172,48"&&minors.every(x=>x===128n),"independent small precision minor certificate");
 return {status:"PASS",classCertificates,factorTests,powerBases,liftChecks,unitIndependence,finiteFieldChecks,scalarPairs,labelTests,rows:rows.map(({s,steps,remaining,byMod})=>({s,steps,remaining,scalarPairs:byMod.map(v=>v.pairs)})),logSeriesOrder:N,logPrecision:8,traceChecks:trace.length,logTerms,logP:P.map(String),logD:D.map(String),minorResidues:minors.map(String)};
}
console.log(JSON.stringify(verify(),null,2));
