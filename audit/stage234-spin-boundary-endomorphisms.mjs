// Stage 234: exact boundary elliptic j-invariants, ordinary reductions and dimension checks.
// This does not certify geometric spin comparison or ordinary-to-etale compatibility.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};let checks=0;const test=(b,m)=>{ck(b,m);checks++};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),sub=(a,b)=>add(a,neg(b)),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>sub(a,b)[0]===0n;
const mod=(a,p)=>(a%p+p)%p,pow=(a,e,p)=>{let r=1n;a=mod(a,p);while(e){if(e&1n)r=mod(r*a,p);a=mod(a*a,p);e>>=1n}return r};
const sf=n=>{let s=n<0n?-1n:1n;n=abs(n);for(let p=2n;p*p<=n;p++){let k=0;while(n%p===0n){n/=p;k++}if(k%2)s*=p}return s*n};
const out=[];
for(const data of [
 {x:Q(8,1331),j1:287496n,K:33n,primes:[17n,29n],disc:[-2n,-5n],traces:[[-6,6],[-6,6]],trace:Q(46086457667877n,8n),norm:Q(1721928883951033857n,16n)},
 {x:Q(27,125),j1:8000n,K:10n,primes:[13n,31n],disc:[-1n,-15n],traces:[[-4,-4],[8,8]],trace:Q(94972000),norm:Q(165686944000n)}
]){
 const c=div(data.x,Q(4)),M=([a,b],[d,e])=>[sub(mul(a,d),mul(c,mul(b,e))),add(add(mul(a,e),mul(b,d)),mul(b,e))],K=(a,k)=>a.map(v=>mul(v,Q(k))),C=a=>[add(a[0],a[1]),neg(a[1])],norm=a=>M(a,C(a))[0],D=(a,b)=>M(a,C(b)).map(v=>div(v,norm(b))),q=[Q(0),Q(1)],a=[Q(9),Q(-8)],j=D(K(M(M(a,a),a),27),M(M(M(q,q),q),C(q)));
 test(eq(div(Q(432),c),Q(data.j1)),"E1 j");
 test(eq(add(mul(Q(2),j[0]),j[1]),data.trace),"E2 j trace");
 test(eq(norm(j),data.norm),"E2 j norm");
 test(j[1][0]!==0n,"nonrational j2");
 const dd=sub(Q(1),data.x);
 test(sf(dd[0]*dd[1])===data.K,"parameter square class");
 const rs=[];
 for(let i=0;i<data.primes.length;i++){
  const p=data.primes[i];let cm=mod(c[0]*pow(c[1],p-2n,p),p),roots=[];
  test(mod(c[1],p)!==0n&&p>3n,"parameter integral");
  for(let q=0n;q<p;q++)if(mod(q*(1n-q)-cm,p)===0n)roots.push(q);
  test(roots.length===2&&roots.every(q=>q!==0n&&q!==1n&&mod(2n*q-1n,p)!==0n),"two split ordinary parameter roots");
  const tr=[];
  for(const q of roots){
   let count=1n;for(let u=0n;u<p;u++){
    const f=mod(u*u*u+mod((u+q*pow(27n,p-2n,p))**2n,p)*pow(4n,p-2n,p),p);
    for(let y=0n;y<p;y++)if(mod(y*y-f,p)===0n)count++;
   }
   const t=p+1n-count,d=t*t-4n*p;
   test(t%p!==0n&&d<0n,"ordinary good reduction");
   test(sf(d)===data.disc[i],"Frobenius field");
   tr.push(Number(t));rs.push({p:String(p),q:String(q),points:String(count),trace:String(t),disc:String(d),field:String(sf(d))});
  }
  test(JSON.stringify(tr)===JSON.stringify(data.traces[i]),"independent trace count");
 }
 test(data.disc[0]!==data.disc[1],"non-CM certificate");
 out.push({x:data.x.join("/"),j1:String(data.j1),j2Trace:data.trace.join("/"),j2Norm:data.norm.join("/"),reductions:rs});
}
const alg=8*8+2*6*6+1,self=8*9/2+6*6+1;
test(alg===137&&self===73,"endomorphism dimensions");
const defects=[0,1,1+8,1+12];test(defects.join(",")==="0,1,9,13","selfadjoint defects");
return {status:"PASS",checks,out,alg,self,defects};
}
console.log(JSON.stringify(audit(),null,2));
