// Exact finite-field test of Lang-fiber Frobenius and integral mod-2 Kummer coupling.
function verify(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 const mod=(a,p)=>(a%p+p)%p;
 const rows=[]; let halves=0,addChecks=0,langChecks=0;
 for(const [D,ps,params] of [[34,[3,5,7,11,13,19],[[9,8],[25,9]]],[210,[11,13,17,19,23,29],[[5,2],[6,1]]]]){
  for(const p of ps){
   const squares=new Set(Array.from({length:p},(_,i)=>i*i%p)),d=Array.from({length:p-1},(_,i)=>i+1).find(x=>!squares.has(x));
   ok(2*D%p!==0&&d!==undefined,"good odd prime");
   const f=(a,b)=>mod(a,p)+p*mod(b,p),a=x=>x%p,b=x=>Math.floor(x/p);
   const add=(x,y)=>f(a(x)+a(y),b(x)+b(y)),neg=x=>f(-a(x),-b(x)),sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>f(a(x)*a(y)+d*b(x)*b(y),a(x)*b(y)+b(x)*a(y)),sq=x=>mul(x,x);
   function pow(x,n){let r=1;while(n){if(n%2)r=mul(r,x);x=sq(x);n=Math.floor(n/2)}return r}
   const inv=x=>{ok(x!==0,"nonzero inverse");let y=pow(x,p*p-2);ok(mul(x,y)===1,"field inverse");return y};
   const div=(x,y)=>mul(x,inv(y)),A=f(D*D,0),rhs=x=>sub(mul(sq(x),x),mul(A,x)),key=P=>P===null?"O":P.join(",");
   const opp=P=>P===null?null:[P[0],neg(P[1])];
   function plus(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q;if(x===u&&add(y,v)===0)return null;let k=x===u?div(sub(mul(3%p,sq(x)),A),mul(2%p,y)):div(sub(v,y),sub(u,x));let X=sub(sub(sq(k),x),u);return[X,sub(mul(k,sub(x,X)),y)]}
   const F=P=>P===null?null:P.map(x=>f(a(x),-b(x)));
   const ys=new Map();for(let y=0;y<p*p;y++){const z=sq(y);if(!ys.has(z))ys.set(z,[]);ys.get(z).push(y)}
   let all=[null];for(let x=0;x<p*p;x++)for(const y of ys.get(rhs(x))||[])all.push([x,y]);
   let G=all.filter(P=>key(F(P))===key(P)),Gkeys=new Set(G.map(key)),two=G.filter(P=>plus(P,P)===null);
   ok(two.length===4,"rational 2-torsion");
   let division=new Map(G.map(P=>[key(P),[]])),fiber=new Map(G.map(P=>[key(P),[]]));
   for(const Q of all){let R=plus(Q,Q),k=key(R);if(division.has(k))division.get(k).push(Q);
    let L=plus(F(Q),opp(Q)),j=key(L);if(fiber.has(j))fiber.get(j).push(Q);
   }
   let kappa=new Map(),doubles=new Set(G.map(P=>key(plus(P,P))));
   for(const P of G){let list=division.get(key(P));ok(list.length===4,"four halves over quadratic field");
    let values=list.map(Q=>{let C=plus(F(Q),opp(Q));ok(plus(C,C)===null&&Gkeys.has(key(C)),"Frobenius difference rational 2-torsion");halves++;return C});
    let v=values[0];ok(values.every(C=>key(C)===key(v)),"independent of half");kappa.set(key(P),v);ok((v===null)===doubles.has(key(P)),"Kummer kernel");
    // Only the 2-torsion Lang fibers are guaranteed to be in F_(p^2).
    if(plus(P,P)===null){let S=fiber.get(key(P));ok(S.length===G.length,"full Lang fiber over quadratic extension");for(const Q of S){ok(key(F(Q))===key(plus(Q,P)),"Lang Frobenius shift");langChecks++}}
   }
   for(const P of G)for(const Q of G){ok(key(kappa.get(key(plus(P,Q))))===key(plus(kappa.get(key(P)),kappa.get(key(Q)))),"Kummer homomorphism");addChecks++}
   ok(new Set([...kappa.values()].map(key)).size===4,"cokernel isomorphism");
   const marked=params.map(([m,n])=>{let s=Math.round(Math.sqrt(m*n*(m*m-n*n)/D));ok(D*s*s===m*n*(m*m-n*n),"point");if(n%p===0)return null;return[div(f(D*m,0),f(n,0)),div(f(D*D*s,0),f(n*n,0))]});
   let [u,v]=marked.map(P=>kappa.get(key(P)));let H=new Set([null,u,v,plus(u,v)].map(key));
   rows.push({D,p,groupOrder:G.length,extensionOrder:all.length,markedKummer:[key(u),key(v)],imageMod2:H.size,quotientMod2:4/H.size});
  }
 }
 return {status:"PASS",halves,addChecks,langChecks,rows};
}
console.log(JSON.stringify(verify(),null,2));
