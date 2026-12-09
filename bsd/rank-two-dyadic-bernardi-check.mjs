// Dyadic Bernardi differential-equation residue computation; cohomological comparison at bad reduction is a separate premise.
function verify(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 const abs=x=>x<0n?-x:x,mod=(a,m)=>(a%m+m)%m;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
 function inv(a,m){let b=m,u=1n,v=0n;a=mod(a,m);while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ok(a===1n,"inverse");return mod(u,m)}
 function f(a,b=1n){ok(b!==0n,"denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
 const add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),div=(a,b)=>f(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),sc=(a,n)=>mul(a,f(n)),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 function isqrt(x){ok(x>=0n,"nonnegative");if(x<2n)return x;let a=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let b=(a+x/a)/2n;if(b>=a)return a;a=b}}
 function vpUnit(a,p,M){let [x,y]=a;ok(x!==0n,"nonzero");let v=0;while(x%p===0n){x/=p;v++}while(y%p===0n){y/=p;v--}return{v,u:mod(x*inv(y,M),M)}}
 function v2(a){ok(a!==0n,"nonzero val");let v=0;while(a%2n===0n){a/=2n;v++}return v}
 function pow(a,n,m){let r=1n;while(n){if(n%2n)r=mod(r*a,m);a=mod(a*a,m);n/=2n}return r}
 const prec=40,M=1n<<BigInt(prec);
 function logU(u){u=mod(u,M);ok(u%2n===1n,"unit");if(u%4n===3n)u=mod(-u,M);let z=u-1n,r=0n;
  // for k>=41, 2k-v2(k)>=k+1>=42
  for(let k=1n;k<=40n;k++){let v=v2(k),pow=z**k,den=k>>BigInt(v);ok(pow%(1n<<BigInt(v))===0n,"log divisibility");let t=pow/(1n<<BigInt(v))*inv(den,M);r=mod(r+(k%2n?t:-t),M)}
  ok(r%4n===0n,"log divisible by four");return r;
 }
 function term(c,t,power,precision){if(!c[0])return 0n;const MM=1n<<BigInt(precision),cc=vpUnit(c,2n,MM),tt=vpUnit(t,2n,MM),v=cc.v+tt.v*power;ok(v>=0,"integrality");if(v>=precision)return 0n;return mod((cc.u*pow(tt.u,BigInt(power),MM))<<BigInt(v),MM)}
 const cases=[[34n,[[9n,8n],[25n,9n]],[17n]],[210n,[[5n,2n],[6n,1n]],[3n,5n,7n]]];
 return cases.map(([D,params,bad])=>{
  const A=f(-D*D),on=P=>!P||eq(sq(P[1]),add(mul(sq(P[0]),P[0]),mul(A,P[0])));
  function plus(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q;if(eq(x,u)&&eq(y,neg(v)))return null;let m=eq(x,u)?div(add(sc(sq(x),3n),A),sc(y,2n)):div(sub(v,y),sub(u,x));let X=sub(sub(sq(m),x),u);return[X,sub(mul(m,sub(x,X)),y)]}
  const [P,Q]=params.map(([m,n])=>{let V=m*n*(m*m-n*n),s=isqrt(V/D);ok(V===D*s*s,"triangle");return[f(D*m,n),f(D*D*s,n*n)]});
  // b_j=(-1)^j binom(2j,j)D^(2j), coefficient of invariant differential.
  const b=[1n],cs=[f(0n)];let bin=1n;
  for(let j=1;j<=6;j++){let J=BigInt(j);bin=bin*(4n*J-2n)/J;b.push((j%2?-1n:1n)*bin*D**(2n*J));ok(v2(b[j])>=2*j+1,"binomial valuation");let r=f(b[j]);for(let i=1;i<=j;i++)r=sub(r,f(b[j-i]*b[i],2n*BigInt(4*i-1)));cs.push(div(r,f(4n*J)));ok(v2(cs[j][0])-v2(cs[j][1])>=2*j-2-v2(J),"coefficient bound")}
  const rows=[P,Q,plus(P,Q)].map(U=>{
   ok(on(U),"point");let R=U;for(let i=0;i<3;i++){R=plus(R,R);ok(on(R),"multiple")}
   for(let l of bad){let x=vpUnit(R[0],l,l),y=vpUnit(R[1],l,l);if(x.v<0)ok(3*x.v===2*y.v,"formal bad");else {let X=x.v===0?x.u:0n,Y=y.v===0?y.u:0n;ok(y.v>=0&&(mod(2n*Y,l)!==0n||mod(3n*X*X-D*D,l)!==0n),"smooth bad")}}
   let t=neg(div(R[0],R[1])),tu=vpUnit(t,2n,M),den=isqrt(R[0][1]);ok(den*den===R[0][1],"square denominator");let d=vpUnit(f(den),2n,M);ok(tu.v>=2&&tu.v===d.v,"deep formal reduction");let u=mod(tu.u*inv(d.u,M),M);
   // All j>=7: bound (4v+1)j-1 >=62 for log(sigma/t).
   let s=0n,lg=term(f(1n),t,1,prec+8);
   for(let j=1;j<=6;j++){s=mod(s+term(cs[j],t,4*j,prec),M);lg=mod(lg+term(f(b[j],BigInt(4*j+1)),t,4*j+1,prec+8),1n<<BigInt(prec+8))}
   const h=mod(logU(u)+s,M);ok(v2(lg)===tu.v,"formal log valuation");
   return{tVal:tu.v,tUnit:tu.u,dUnit:d.u,u,logUnit:logU(u),sigmaCorrection:s,logPoint:lg,h};
  });
  const a=rows[0].h,c=rows[1].h,ss=rows[2].h,bb=ss-a-c;
  // Matrix of twice the polar form for log(sigma/d) at 8P,8Q (mod 2^40).
  const HH=[[mod(2n*a,M),mod(bb,M)],[mod(bb,M),mod(2n*c,M)]];
  const v=Math.min(rows[0].tVal,rows[1].tVal);
  let lam=rows.slice(0,2).map(r=>mod(r.logPoint>>BigInt(v),M)),q=[lam[1],mod(-lam[0],M)];
  const hq=HH.map(r=>mod(r[0]*q[0]+r[1]*q[1],M)),fine=mod(hq[0]*q[0]+hq[1]*q[1],M);
  ok(hq.some(x=>x!==0n),"fine not radical");
  return JSON.parse(JSON.stringify({D,rows,HH,logNormalized:lam,minLogVal:v,q,hq,fine,fineVal:fine===0n?null:v2(fine),hqVal:hq.map(x=>x===0n?null:v2(x)),coefficients:cs},(_,v)=>typeof v==="bigint"?String(v):v));
 })
}
console.log(JSON.stringify(verify(),null,2));
