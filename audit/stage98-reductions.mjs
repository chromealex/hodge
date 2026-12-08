// Independent stage 98 finite-field audit; no dependencies, no period search.
// Run: node audit/stage98-reductions.mjs
function audit(){
  const assert=(cond,msg)=>{if(!cond)throw Error(msg)};
  function count(p,ext,z){
    const q=ext?p*p:p,mod=x=>((x%p)+p)%p;
    const squares=new Set(Array.from({length:p},(_,i)=>i*i%p));let d=2;while(squares.has(d))d++;
    const add=(a,b)=>ext?(a%p+b%p)%p+p*((Math.floor(a/p)+Math.floor(b/p))%p):(a+b)%p;
    const neg=a=>ext?mod(-(a%p))+p*mod(-Math.floor(a/p)):mod(-a);
    const mul=(a,b)=>{if(!ext)return a*b%p;const x=a%p,y=Math.floor(a/p),u=b%p,v=Math.floor(b/p);return (x*u+d*y*v)%p+p*((x*v+y*u)%p)};
    const pow=(a,n)=>{let b=1;while(n){if(n%2)b=mul(b,a);a=mul(a,a);n=Math.floor(n/2)}return b};
    const inv=new Int32Array(q),roots=new Int8Array(q);for(let a=0;a<q;a++){roots[mul(a,a)]++;if(a)inv[a]=pow(a,q-2)}
    const H=Array(q).fill(null),reps=[];
    for(let u=1;u<q;u++){if(H[u])continue;reps.push(u);const row=new Int32Array(q);
      for(let c=1;c<q;c++){const k=neg(mul(4%p,mul(u,inv[c])));for(let s=0;s<q;s++){const v=add(s,neg(c));row[s]+=roots[add(mul(v,v),k)]}}
      assert(row.reduce((a,b)=>a+b,0)===(q-1)**2,"triple row sum");
      for(let c=1;c<q;c++){const w=mul(u,pow(c,3));if(H[w])continue;const a=new Int32Array(q);for(let s=0;s<q;s++)a[mul(c,s)]=row[s];H[w]=a}}
    assert(reps.length===3,"cube classes");
    // Check the safe-integer range of every nonnegative partial sum and term.
    let torus=0;for(let u=1;u<q;u++){const w=mul(inv[z],inv[u]);for(let s=0;s<q;s++){const term=H[u][s]*H[w][add(6%p,neg(s))];assert(Number.isSafeInteger(term),"unsafe product");torus+=term;assert(Number.isSafeInteger(torus),"unsafe sum")}}
    const bin=[0,6,15,20,15,6],Q=BigInt(q);let boundary=0n;
    for(let k=1;k<=5;k++){const a=(Q-1n)**BigInt(k)+(Q-1n)*(k%2?-1n:1n);assert(a%(Q*(Q-1n))===0n,"boundary divisibility");boundary+=BigInt(bin[k])*a/(Q*(Q-1n))}
    const trace=BigInt(torus)+boundary-(1n+Q+Q**2n+Q**3n+Q**4n);
    return {p,q,z,trace:Number(trace),torus:String(torus),boundary:String(boundary)};
  }
  const abs=x=>x<0n?-x:x;
  function sf(x){let out=x<0n?-1n:1n;x=abs(x);assert(x!==0n,"zero square class");for(let p=2n;p*p<=x;p+=p===2n?1n:2n){let parity=0;while(x%p===0n){x/=p;parity^=1}if(parity)out*=p}return out*x}
  function divisible(f,g){let a=f.slice();g=g.map(BigInt);for(let i=0;i<=a.length-g.length;i++){const c=a[i];for(let j=0;j<g.length;j++)a[i+j]-=c*g[j]}return a.every(x=>x===0n)}
  function leg(a,p){a=(a%p+p)%p;if(a===0n)return 0;let b=1n,n=(p-1n)/2n;while(n){if(n%2n)b=b*a%p;a=a*a%p;n/=2n}return b===1n?1:-1}
  const cyclo=[[1,-1],[1,1],[1,1,1],[1,0,1],[1,-1,1],[1,1,1,1,1],[1,0,0,0,1],[1,-1,1,-1,1],[1,0,-1,0,1]];
  function certificate(p,t1,t2){
    const n=BigInt(p*p),T=BigInt(t1),U=BigInt(t2),cs=[];
    for(const e of [1n,-1n]){
      assert((T*T-U)%2n===0n,"Newton parity");
      const a=e*n-T,b=(T*T-U)/2n+e*n*a,c=b-2n*n*n,disc=a*a-4n*c;
      if(!(disc>=0n&&abs(a)<=4n*n&&4n*n*n+2n*n*a+c>=0n&&4n*n*n-2n*n*a+c>=0n))continue;
      const norm=(2n*n*n+2n*a*n+b)*(2n*n*n-2n*a*n+b),cls=sf(norm);
      const q=[n**4n,a*n**3n,b*n**2n,a*n**3n,n**4n],factors=cyclo.filter(g=>divisible(q,g));
      assert(factors.length===0,"extra root of unity");
      cs.push({epsilon:Number(e),a:Number(a),b:Number(b),delta:String(disc),norm:String(norm),squareclass:Number(cls),legendre53:leg(cls,53n),legendre193:cls%193n===0n?leg(cls/193n,193n):leg(cls,193n),valuation193:cls%193n===0n?1:0});
    }
    assert(cs.length===1,"purity sign ambiguity");
    return cs[0];
  }
  const result=[];
  for(const [p,z,t1,t2,e,a,b,cls,l53,l193,v193] of [[13,8,79,56369,1,90,-9854,166,1,1,0],[31,23,1087,1456787,1,-126,-258695,193,-1,1,1],[43,32,-1653,15348437,-1,-196,-5945610,282,1,-1,0]]){
    const first=count(p,false,z),second=count(p,true,z);assert(first.trace===t1&&second.trace===t2,"trace mismatch");
    const c=certificate(p,first.trace,second.trace);
    assert(c.epsilon===e&&c.a===a&&c.b===b&&c.squareclass===cls&&c.legendre53===l53&&c.legendre193===l193&&c.valuation193===v193,"characteristic polynomial or local class mismatch");
    result.push({first,second,certificate:c});
  }
  return {status:"PASS",finiteFieldTraces:6,witnessPolynomials:3,additionalCyclotomicFactors:0,localFields:[53,193],results:result};
}
console.log(JSON.stringify(audit(), null, 2));
