function check(){
const A=-1156n,p=5n,ck=(v,s)=>{if(!v)throw Error(s)},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},mod=(a,m)=>(a%m+m)%m;
const rat=(a,b=1n)=>{ck(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},plus=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>plus(a,[-b[0],b[1]]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],R=a=>rat(a);
function add(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q,s;if(eq(x,u)){if(eq(y,[-v[0],v[1]]))return null;s=div(plus(mul(R(3n),mul(x,x)),R(A)),mul(R(2n),y))}else s=div(sub(v,y),sub(u,x));let X=sub(sub(mul(s,s),x),u);return[X,sub(mul(s,sub(x,X)),y)]}
function times(P,n){let Q=null;while(n){if(n%2)Q=add(Q,P);n=Math.floor(n/2);if(n)P=add(P,P)}return Q}
function pow(a,n,m){let r=1n;for(a=mod(a,m);n;n>>=1n,a=mod(a*a,m))if(n&1n)r=mod(r*a,m);return r}
function inv(a,m){let b=m,u=1n,v=0n;a=mod(a,m);while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ck(a===1n,"inverse");return mod(u,m)}
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y}}
function weighted(W){let [[a,d2],[b,d3]]=W,d=isqrt(d2);ck(d*d===d2&&d*d*d===d3&&gcd(a,d)===1n&&gcd(b,d)===1n&&b*b===a*a*a+A*a*d**4n,"weighted");return[a,b,d]}
const P=[R(-16n),R(120n)],Q=[R(-2n),R(48n)],pts=[P,Q,add(P,Q)],fixed=pts.map(T=>weighted(times(T,8)));
for(let [a,b,d] of fixed){ck(d%p===0n,"formal");for(let l of [2n,17n])ck(d%l===0n||mod(2n*b,l)!==0n||mod(3n*a*a+A*d**4n,l)!==0n,"bad smooth")}
function coords(T,n,m){let [a,b,d]=T;if(n===1){let u=mod(-a*inv(b,m),m);return{u,t:mod(u*d,m)}}let x=mod(a,m),y=mod(b,m),aa=mod(A*d**4n,m),w=mod(2n*y,m),v=mod(w**4n,m),f=new Map([[0,0n],[1,1n],[2,1n],[3,mod(3n*x**4n+6n*aa*x*x-aa*aa,m)],[4,mod(2n*(x**6n+5n*aa*x**4n-5n*aa*aa*x*x-aa**3n),m)]]);
function F(n){if(f.has(n))return f.get(n);let j=Math.floor(n/2),r;if(n%2){let L=F(j+2)*F(j)**3n,R=F(j-1)*F(j+1)**3n;r=j%2?L-v*R:v*L-R}else r=F(j)*(F(j+2)*F(j-1)**2n-F(j-2)*F(j+1)**2n);r=mod(r,m);f.set(n,r);return r}
const psi=n=>mod(F(n)*(n%2?1n:w),m);let phi=mod(x*psi(n)**2n-psi(n-1)*psi(n+1),m),om=mod((F(n+2)*F(n-1)**2n-F(n-2)*F(n+1)**2n)*(n%2?y:inv(2n,m)),m);ck(phi%p&&om%p,"unit numerator");return {u:mod(-phi*inv(om,m),m),t:mod(-phi*inv(om,m)*d*psi(n),m)}}
function vp(x){if(x===0n)return Infinity;let k=0;while(x%p===0n){x/=p;k++}return k}
function log(u,L){let m=p**BigInt(L),w=pow(u,p-1n,m)-1n;ck(w%p===0n,"fermat");let sum=0n;
for(let j=1;j<=2*L;j++){let v=vp(BigInt(j)),term=w**BigInt(j)/p**BigInt(v)*inv(BigInt(j)/p**BigInt(v),m);sum=mod(sum+(j%2?term:-term),m)}return mod(sum*inv(p-1n,m),m)}
let rows=[];for(let k=0;k<=5;k++){let n=5**k,L=4+2*k,m=p**BigInt(L),M=125n,hs=fixed.map(T=>{let {u,t}=coords(T,n,m);ck(vp(t)>=k+1,"formal depth");let z=log(u,L),D=p**BigInt(1+2*k);ck(z%D===0n,"height integrality");return Number(mod(z/D*inv(64n,M),M))});ck(JSON.stringify(hs)==="[4,92,64]","known height");rows.push({k,multiple:8*n,precision:L,heights:hs})}
let direct=[];for(let n of [8,40]){let out=pts.map((T,j)=>{let [a,b,d]=weighted(times(T,n)),m=p**6n, u=mod(-a*inv(b,m),m),u2=coords(fixed[j],n/8,m).u;ck(u===u2||u===mod(-u2,m),"direct coordinates ratio");let bit=x=>abs(x).toString(2).length;return {numeratorBits:bit(a),yNumeratorBits:bit(b),denominatorBits:bit(d)}});direct.push({n,points:out})}
return {status:"PASS_COMMON_RATIONAL_HEIGHT_SEQUENCE",p:5,rows,direct}
}
console.log(JSON.stringify(check(),null,2));
