// Exact CM sigma first-precision calculation and independent rank-one saturation witness; see accompanying proof.
function verify(){
 const ok=(x,m)=>{if(!x)throw Error(m)},mod=(a,m)=>(a%m+m)%m,abs=x=>x<0n?-x:x;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
 function inv(a,m){a=mod(a,m);let b=m,u=1n,v=0n;while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ok(a===1n,"inverse");return mod(u,m)}
 function f(a,b=1n){if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
 const add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),div=(a,b)=>f(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),sc=(a,n)=>mul(a,f(n)),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 function isqrt(x){if(x<2n)return x;let a=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let b=(a+x/a)/2n;if(b>=a)return a;a=b}}
 const D=3774n,m=131072n,n=106097n,s=147736320n,A=f(-D*D),P=[f(D*m,n),f(D*D*s,n*n)];
 const on=P=>eq(sq(P[1]),add(mul(sq(P[0]),P[0]),mul(A,P[0])));
 ok(m*n*(m*m-n*n)===D*s*s&&on(P),"point");
 function double(P){let [x,y]=P,k=div(add(sc(sq(x),3n),A),sc(y,2n)),X=sub(sq(k),sc(x,2n));return [X,sub(mul(k,sub(x,X)),y)]}
 let R=P;for(let i=0;i<3;i++){R=double(R);ok(on(R),"doubling")}
 function unit(a,p,M){let [x,y]=a,v=0;ok(x!==0n,"nonzero");while(x%p===0n){x/=p;v++}while(y%p===0n){y/=p;v--}return {v,u:mod(x*inv(y,M),M)}}
 for(let p of [2n,3n,17n,37n]){let x=unit(R[0],p,p),y=unit(R[1],p,p);if(x.v<0)ok(3*x.v===2*y.v,"formal bad");else {let X=x.v===0?x.u:0n,Y=y.v===0?y.u:0n;ok(y.v>=0&&(mod(2n*Y,p)!==0n||mod(3n*X*X-D*D,p)!==0n),"smooth bad")}}
 const d=isqrt(R[0][1]);ok(d*d===R[0][1],"square denominator");let t=unit(neg(div(R[0],R[1])),5n,625n),dd=unit(f(d),5n,625n);ok(t.v>=1&&t.v===dd.v,"formal");let u=mod(t.u*inv(dd.u,625n),625n),z=mod(u**4n-1n,625n);ok(z%5n===0n,"log");let h=mod((z/5n-z*z/5n*inv(2n,125n)+z*z*z/5n*inv(3n,125n))*inv(4n*64n,125n),125n);
 ok(h===60n&&h%5n===0n&&h%25n!==0n,"height valuation one");
 function count(p){let rs=Array(Number(p)).fill(0);for(let y=0n;y<p;y++)rs[Number(y*y%p)]++;let c=1;for(let x=0n;x<p;x++)c+=rs[Number(mod(x*x*x-D*D*x,p))];return c}
 ok(count(5n)===8,"nonanomalous");
 const p=19n,cnt=count(p);ok(cnt===20,"independent point count");
 const eqP=(P,Q)=>!P||!Q?P===Q:P[0]===Q[0]&&P[1]===Q[1];
 function plus(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[a,b]=Q;if(x===a&&mod(y+b,p)===0n)return null;let k=x===a?mod((3n*x*x-D*D)*inv(2n*y,p),p):mod((b-y)*inv(a-x,p),p),X=mod(k*k-x-a,p);return [X,mod(k*(x-X)-y,p)]}
 function times(P,n){let R=null;while(n){if(n%2)R=plus(R,P);n=Math.floor(n/2);if(n)P=plus(P,P)}return R}
 let PP=P.map(x=>mod(x[0]*inv(x[1],p),p));ok(times(PP,cnt)===null,"count witness");let W=times(PP,cnt/5);ok(W&&eqP(W,[4n,1n])&&times(W,5)===null,"nondivisibility witness");
 return {status:"PASS",D:String(D),point:P.map(x=>x.map(String)),tVal:t.v,tUnit:String(t.u),denUnit:String(dd.u),u:String(u),heightMod125:String(h),witness:{l:19,count:cnt,reduction:PP.map(String),image:W.map(String)}}
}
console.log(JSON.stringify(verify(),null,2));
