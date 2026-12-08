// Independent exact third-digit cyclotomic quotient check in the known P,Q basis.
function verify(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m,abs=x=>x<0n?-x:x;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
 function inv(a,m){a=mod(a,m);let b=m,u=1n,v=0n;while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ok(a===1n,"inverse");return mod(u,m)}
 function f(a,b=1n){ok(b!==0n,"denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
 const add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),div=(a,b)=>f(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),sc=(a,n)=>mul(a,f(n)),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 function isqrt(x){if(x<2n)return x;let a=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let b=(a+x/a)/2n;if(b>=a)return a;a=b}}
 const D=34n,A=f(-D*D),P=[f(306n,8n),f(6936n,64n)],Q=[f(850n,9n),f(69360n,81n)];
 const on=P=>eq(sq(P[1]),add(mul(sq(P[0]),P[0]),mul(A,P[0])));
 function plus(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q;if(eq(x,u)&&eq(y,neg(v)))return null;let m=eq(x,u)?div(add(sc(sq(x),3n),A),sc(y,2n)):div(sub(v,y),sub(u,x));let X=sub(sub(sq(m),x),u);return [X,sub(mul(m,sub(x,X)),y)]}
 function unit(a,p,M){let [x,y]=a,v=0;ok(x!==0n,"nonzero");while(x%p===0n){x/=p;v++}while(y%p===0n){y/=p;v--}return {v,u:mod(x*inv(y,M),M)}}
 const M=125n,MM=625n;
 function logDiv5(u){let z=mod(u**4n-1n,MM);ok(z%5n===0n,"unit log");return mod((z/5n-z*z/5n*inv(2n,M)+z*z*z/5n*inv(3n,M))*inv(4n,M),M)}
 const heights=[P,Q,plus(P,Q)].map(U=>{
  ok(on(U),"point");let R=U;for(let i=0;i<3;i++){R=plus(R,R);ok(on(R),"doubling")}
  for(let p of [2n,17n]){let x=unit(R[0],p,p),y=unit(R[1],p,p);if(x.v<0)ok(3*x.v===2*y.v,"formal bad");else {let X=x.v===0?x.u:0n,Y=y.v===0?y.u:0n;ok(y.v>=0&&(mod(2n*Y,p)!==0n||mod(3n*X*X-D*D,p)!==0n),"smooth bad")}}
  const d=isqrt(R[0][1]);ok(d*d===R[0][1],"square denominator");let t=unit(neg(div(R[0],R[1])),5n,MM),dd=unit(f(d),5n,MM);ok(t.v>=1&&t.v===dd.v,"formal");let u=mod(t.u*inv(dd.u,MM),MM);return mod(logDiv5(u)*inv(64n,M),M)
 });
 let [a,c,s]=heights,b=mod((s-a-c)*inv(2n,M),M),det=mod(a*c-b*b,M),reg=mod(4n*det*inv(logDiv5(6n)**2n,M),M);
 // Reuse certified integer plus-Manin vector, enumerate measure through level 625.
 const nm=(a,m)=>(a%m+m)%m,ng=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
 const canon=(c,d)=>{let k=1024;for(let u=1;u<32;u+=2)k=Math.min(k,32*nm(c*u,32)+nm(d*u,32));return k};
 const V=[...new Set(Array.from({length:1024},(_,i)=>i).filter(i=>(i%32)%2||Math.floor(i/32)%2).map(i=>canon(Math.floor(i/32),i%32)))].sort((a,b)=>a-b);
 const I=new Map(V.map((x,i)=>[x,i])),idx=Array.from({length:1024},(_,i)=>I.get(canon(i>>5,i%32)));
 const vec=[-1,1,0,2,2,1,2,0,0,0,0,0,-2,-1,-2,-2,0,-1,0,-2,-2,-1,-2,0,0,0,0,0,2,1,2,2,0,-2,0,0,2,2,0,0,-2,-1,1,1,-1,0,0,1];
 function sym(a,b){a=nm(a,b);const g=ng(a,b);a/=g;b/=g;let h0=0,h1=1,k0=1,k1=0,out=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];let h=q*h1+h0,k=q*k1+k0,det=h*k1-h1*k;ok(Math.abs(det)===1,"edge");out+=vec[idx[32*nm(det*k,32)+nm(k1,32)]];[h0,h1,k0,k1]=[h1,h,k1,k]}return out}
 function jac(a,n){a=nm(a,n);let s=1;while(a){while(a%2===0){a/=2;if(n%8===3||n%8===5)s=-s}[a,n]=[n,a];if(a%4===3&&n%4===3)s=-s;a%=n}return n===1?s:0}
 const disc=136,chi=Array.from({length:disc},(_,u)=>u).filter(u=>ng(u,disc)===1).map(u=>[u,jac(disc,u)]),cache=new Map();
 function twist(a,b){a=nm(a,b);let g=ng(a,b);a/=g;b/=g;let key=a+"/"+b;if(cache.has(key))return cache.get(key);let v=chi.reduce((s,[u,v])=>s+v*sym(a*disc+u*b,b*disc),0);cache.set(key,v);return v}
 ok(sym(0,1)===1&&twist(0,1)===0,"central exact zero");
 let ap=0;for(let x=0;x<5;x++)ap-=jac(x*x*x-34*34*x,5);ok(ap===-2,"trace");
 const pow=(a,n,m)=>{let r=1n;while(n-- >0)r=mod(r*a,m);return r};
 let levels=[],prev=null;
 for(let r=1;r<=3;r++){let M=5**r,pp=M*5,mm=BigInt(M),alpha=Array.from({length:M},(_,i)=>i).find(a=>nm(a-ap,5)===0&&nm(a*a-ap*a+5,M)===0),iv=inv(BigInt(alpha),mm),logs=new Map();let w=1;for(let j=0;j<M;j++){logs.set(w,j);w=w*6%pp}let bins=Array(M).fill(0n);
 for(let a=1;a<pp;a++)if(a%5){let j=Number(mod(BigInt(logs.get(Number(pow(BigInt(a),4n,BigInt(pp)))))*inv(4n,mm),mm)),v=pow(iv,BigInt(r+1),mm)*BigInt(twist(a,pp))-pow(iv,BigInt(r+2),mm)*BigInt(twist(a,M));bins[j]=mod(bins[j]+v,mm)}
 let moments=[0,1,2].map(k=>mod(bins.reduce((s,v,j)=>s+v*BigInt([1,j,j*(j-1)/2][k]),0n),mm));ok(moments[0]===0n&&moments[1]===0n,"first moments");
 if(prev)for(let i=0;i<M/5;i++)ok(mod(bins.reduce((s,v,j)=>s+(j%(M/5)===i?v:0n),0n),mm/5n)===prev[i],"compatibility");
 levels.push({r,alpha,moments:moments.map(String)});prev=bins
 }
 let c2=mod(BigInt(levels[2].moments[2])*inv(16n,M),M),euler=mod((1n-inv(BigInt(levels[2].alpha),M))**2n,M),qp=mod(c2*inv(euler*reg,M),M);
 return {status:"PASS",heights:heights.map(String),H:[[a,b],[b,c]].map(row=>row.map(String)),det:String(det),reg:String(reg),log6Div5:String(logDiv5(6n)),levels,canonicalC2:String(c2),euler:String(euler),qKnownBasis:String(qp),symbols:cache.size}
}
console.log(JSON.stringify(verify(),null,2));
