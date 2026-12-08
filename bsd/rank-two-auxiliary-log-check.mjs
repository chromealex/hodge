// Independent rational base height and formal logarithm replay; mixed vector input is from the prior quadratic-field certificate.
function verify(){
 const ok=(v,m)=>{if(!v)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m,abs=x=>x<0n?-x:x;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
 function inv(a,m){a=mod(a,m);let b=m,u=1n,v=0n;while(b){let q=a/b;[a,b]=[b,a%b];[u,v]=[v,u-q*v]}ok(a===1n,"inverse");return mod(u,m)}
 function f(a,b=1n){ok(b!==0n,"denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
 const add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),div=(a,b)=>f(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),scale=(a,n)=>mul(a,f(n)),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 const A=f(-1156n),on=P=>!P||eq(sq(P[1]),add(mul(sq(P[0]),P[0]),mul(A,P[0])));
 function plus(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q;if(eq(x,u)&&eq(y,neg(v)))return null;let m=eq(x,u)?div(add(scale(sq(x),3n),A),scale(y,2n)):div(sub(v,y),sub(u,x));let X=sub(sub(sq(m),x),u);return [X,sub(mul(m,sub(x,X)),y)]}
 function isqrt(x){if(x<2n)return x;let a=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let b=(a+x/a)/2n;if(b>=a)return a;a=b}}
 function vpUnit(a,p,prec){let [x,y]=a;ok(x!==0n,"nonzero");let v=0;while(x%p===0n){x/=p;v++}while(y%p===0n){y/=p;v--}let m=p**BigInt(prec);return {v,u:mod(x*inv(y,m),m)}}
 function ell(u){ok(u%5n!==0n,"unit");return mod((u**4n-1n)/5n*4n,5n)}
 const P=[f(306n,8n),f(6936n,64n)],Q=[f(850n,9n),f(69360n,81n)];
 let count=1;for(let x=0n;x<5n;x++)for(let y=0n;y<5n;y++)if(mod(y*y-x*x*x+1156n*x,5n)===0n)count++;
 ok(count===8,"reduction size");
 const rows=[P,Q,plus(P,Q)].map((U,i)=>{
  ok(on(U),"point");let R=U;for(let k=0;k<3;k++)R=plus(R,R);
  ok(on(R),"8 point");
  for(let p of [2n,17n]){let x=vpUnit(R[0],p,1),y=vpUnit(R[1],p,1);if(x.v<0)ok(3*x.v===2*y.v,"formal bad");else {const X=x.v===0?x.u:0n,Y=y.v===0?y.u:0n;ok(y.v>=0&&(mod(2n*Y,p)!==0n||mod(3n*X*X-1156n,p)!==0n),"smooth bad")}}
  let t=vpUnit(neg(div(R[0],R[1])),5n,2);
  let d=isqrt(R[0][1]);ok(d*d===R[0][1],"square denominator");let dd=vpUnit(f(d),5n,2);
  ok(t.v===1&&dd.v===1,"formal valuations");
  const height=mod((ell(t.u)-ell(dd.u))*inv(64n,5n),5n);
  const lambda=mod(t.u*inv(8n,5n),5n);
  return {point:["P","Q","P+Q"][i],tUnit:Number(t.u),denominatorUnit:Number(dd.u),height:Number(height),logDiv5:Number(lambda)}
 });
 const h11=BigInt(rows[0].height),h22=BigInt(rows[1].height),h12=mod((BigInt(rows[2].height)-h11-h22)*3n,5n),det=mod(h11*h22-h12*h12,5n);
 ok(det!==0n,"unit regulator");
 ok(h11===2n&&h22===4n&&h12===4n&&det===2n,"independent base height replay");
 const lam=rows.slice(0,2).map(x=>BigInt(x.logDiv5));
 // v from previously executed quadratic-field height certificate.
 const v=[0n,4n],q=[v[1],-v[0]],log=mod(q[0]*lam[0]+q[1]*lam[1],5n),fine=[lam[1],-lam[0]];
 ok(log!==0n,"nonzero logarithm on radical");
 const norm=([a,b])=>mod(h11*a*a+2n*h12*a*b+h22*b*b,5n);
 ok(norm(q)!==0n&&norm(fine)!==0n,"nonisotropic lines");
 return {status:"PASS",rows,H:[[Number(h11),Number(h12)],[Number(h12),Number(h22)]],det:Number(det),v:v.map(Number),normalizedLog:lam.map(Number),radical:q.map(x=>Number(mod(x,5n))),radicalNormalizedLog:Number(log),radicalHeight:Number(norm(q)),fine:fine.map(x=>Number(mod(x,5n))),fineHeight:Number(norm(fine)),actualDerivedClassComputed:false};
}
console.log(JSON.stringify(verify(),null,2));
