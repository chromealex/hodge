// Exact rank-two regulator residues; canonical coefficient inputs from the independent ordinary-symbol check.
function verify(){
 const ok=(b,m)=>{if(!b)throw Error(m)},abs=a=>a<0n?-a:a,mod=(a,m)=>(a%m+m)%m;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
 function inv(a,m){a=mod(a,m);let b=m,u=1n,v=0n;while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ok(a===1n,"inverse");return mod(u,m)}
 function f(a,b=1n){ok(b!==0n,"denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
 const add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),div=(a,b)=>f(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),sc=(a,n)=>mul(a,f(n)),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 function isqrt(x){if(x<2n)return x;let a=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let b=(a+x/a)/2n;if(b>=a)return a;a=b}}
 function vpUnit(a,p){let [x,y]=a;ok(x!==0n,"nonzero");let v=0;while(x%p===0n){x/=p;v++}while(y%p===0n){y/=p;v--}return {v,u:mod(x*inv(y,p*p),p*p)}}
 function one(D,p,M,params,c2raw,bad){
 const A=f(-D*D),on=P=>!P||eq(sq(P[1]),add(mul(sq(P[0]),P[0]),mul(A,P[0])));
 function plus(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q;if(eq(x,u)&&eq(y,neg(v)))return null;let m=eq(x,u)?div(add(sc(sq(x),3n),A),sc(y,2n)):div(sub(v,y),sub(u,x));let X=sub(sub(sq(m),x),u);return [X,sub(mul(m,sub(x,X)),y)]}
 function times(P,n){let R=null;while(n){if(n%2n)R=plus(R,P);n/=2n;if(n)P=plus(P,P)}return R}
 const [P,Q]=params.map(([m,n])=>{let V=m*n*(m*m-n*n),s=isqrt(V/D);ok(V===D*s*s,"triangle");return [f(D*m,n),f(D*D*s,n*n)]});
 let count=1n;for(let x=0n;x<p;x++)for(let y=0n;y<p;y++)if(mod(y*y-x*x*x+D*D*x,p)===0n)count++;
 ok(count%p!==0n&&M%count===0n&&M%p!==0n,"ordinary nonanomalous multiplier");
 let rows=[P,Q,plus(P,Q)].map(U=>{
  ok(on(U),"point");let R=times(U,M);ok(on(R),"multiple");
  for(let l of bad){let x=vpUnit(R[0],l),y=vpUnit(R[1],l);if(x.v<0)ok(3*x.v===2*y.v,"formal bad");else{let X=x.v===0?mod(x.u,l):0n,Y=y.v===0?mod(y.u,l):0n;ok(y.v>=0&&(mod(2n*Y,l)!==0n||mod(3n*X*X-D*D,l)!==0n),"smooth bad")}}
  let t=vpUnit(neg(div(R[0],R[1])),p),den=isqrt(R[0][1]);ok(den*den===R[0][1],"denominator square");let d=vpUnit(f(den),p);ok(t.v>=1&&t.v===d.v,"formal");
  let u=mod(t.u*inv(d.u,p*p),p*p);let h=mod((u**(p-1n)-1n)/p*inv((p-1n)*M*M,p),p);
  return {tVal:t.v,tUnit:Number(t.u),denUnit:Number(d.u),height:Number(h)};
 });
 let a=BigInt(rows[0].height),c=BigInt(rows[1].height),b=mod((BigInt(rows[2].height)-a-c)*inv(2n,p),p),det=mod(a*c-b*b,p),reg=mod(4n*det,p);
 let alpha=mod(p+1n-count,p),euler=mod((1n-inv(alpha,p))**2n,p),c2=mod(c2raw*inv(16n,p),p);ok(euler!==0n&&reg!==0n&&c2!==0n,"units");
 return {D:Number(D),p:Number(p),M:Number(M),count:Number(count),rows,H:[[Number(a),Number(b)],[Number(b),Number(c)]],det:Number(det),regGamma:Number(reg),euler:Number(euler),canonicalC2:Number(c2),qResidue:Number(mod(c2*inv(euler*reg,p),p))};
 }
 return {status:"PASS",rows:[one(34n,5n,8n,[[9n,8n],[25n,9n]],3n,[2n,17n]),one(210n,13n,20n,[[5n,2n],[6n,1n]],8n,[2n,3n,5n,7n])]};
}
console.log(JSON.stringify(verify(),null,2));
