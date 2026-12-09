// Arithmetic heat/return experiment: exact binomial product walk, rational-coordinate reduction checks.
function verify(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 const abs=a=>a<0n?-a:a,mod=(a,m)=>(a%m+m)%m;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
 function inv(a,m){let b=m,u=1n,v=0n;a=mod(a,m);while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ok(a===1n,"inverse");return mod(u,m)}
 function f(a,b=1n){ok(b!==0n,"denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
 const add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),div=(a,b)=>f(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),sc=(a,n)=>mul(a,f(n)),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 function isqrt(x){ok(x>=0n,"nonnegative");if(x<2n)return x;let a=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let b=(a+x/a)/2n;if(b>=a)return a;a=b}}
 function choose(n,k){let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r}
 function prime(n){if(n<2)return false;for(let j=2;j*j<=n;j++)if(n%j===0)return false;return true}
 const m=4,weights=Array.from({length:2*m+1},(_,i)=>choose(2*m,i)),den=4n**BigInt(2*m),center=weights[m]**2n,summary=[];
 let checks=0;
 for(const [D,params] of [[34n,[[9n,8n],[25n,9n]]],[210n,[[5n,2n],[6n,1n]]]]){
   const A=D*D, on=P=>P===null||eq(sq(P[1]),sub(mul(sq(P[0]),P[0]),sc(P[0],A)));
   function plus(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q;if(eq(x,u)&&eq(y,neg(v)))return null;let k=eq(x,u)?div(sub(sc(sq(x),3n),f(A)),sc(y,2n)):div(sub(v,y),sub(u,x));let X=sub(sub(sq(k),x),u);return[X,sub(mul(k,sub(x,X)),y)]}
   let [P,Q]=params.map(([a,b])=>{let s=isqrt(a*b*(a*a-b*b)/D);ok(a*b*(a*a-b*b)===D*s*s,"triangle");return[f(D*a,b),f(A*s,b*b)]});
   function multiples(P){let ar=[null];for(let j=1;j<=m;j++)ar.push(plus(ar[j-1],P));return [...ar.slice(1).reverse().map(R=>[R[0],neg(R[1])]),...ar]}
   let U=multiples(P),V=multiples(Q),points=U.map((p,i)=>V.map((q,j)=>{let R=plus(p,q);ok(on(R),"rational group addition");ok((R===null)===(i===m&&j===m),"box independence");if(!R)return null;let d=isqrt(R[0][1]);ok(d*d===R[0][1]&&d**3n===R[1][1],"coprime denominators");return {R,d,prod:1n}}));
   const batches=[];
   for(let X of [100,1000,10000]){
    let ps=Array.from({length:X+1},(_,j)=>X+j).filter(l=>prime(l)&&2n*D%BigInt(l)!==0n);
    let total=0n,colliding=0,max=0n;
    for(let ell of ps){
      let p=BigInt(ell),red=R=>R===null||R[0][1]%p===0n?null:R.map(([a,b])=>mod(a*inv(b,p),p));
      const key=R=>R?`${R[0]},${R[1]}`:"O";
      function plusF(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q;if(x===u&&mod(y+v,p)===0n)return null;let k=x===u?mod((3n*x*x-A)*inv(2n*y,p),p):mod((v-y)*inv(u-x,p),p);let z=mod(k*k-x-u,p);return[z,mod(k*(x-z)-y,p)]}
      let U0=U.map(red),V0=V.map(red),mass=0n;
      for(let i=0;i<2*m+1;i++)for(let j=0;j<2*m+1;j++){
        let r=points[i][j],computed=plusF(U0[i],V0[j]),expected=r?red(r.R):null;
        ok(key(computed)===key(expected),"reduction homomorphism");
        if(!computed){mass+=weights[i]*weights[j];if(r){ok(r.d%p===0n,"denominator collision");r.prod*=p}}
        checks++;
      }
      ok(mass>=center&&mass<=den,"return mass range");
      if(mass>center)colliding++;
      if(mass>max)max=mass;
      total+=mass;
    }
    let g=gcd(total,BigInt(ps.length)*den);
    batches.push({X,primeCount:ps.length,collisionPrimes:colliding,meanReturn:[String(total/g),String(BigInt(ps.length)*den/g)],meanReturnDecimal:Number(total)/Number(BigInt(ps.length)*den),infiniteReturn:Number(center)/Number(den),maxReturn:Number(max)/Number(den)});
   }
   for(let row of points)for(let r of row)if(r)ok(r.d%r.prod===0n,"distinct collision primes product divides denominator");
   summary.push({D:String(D),batches});
 }
 return {status:"PASS",walkStepsPerCoordinate:m,exactReductionChecks:checks,summary};
}
console.log(JSON.stringify(verify(),null,2));
