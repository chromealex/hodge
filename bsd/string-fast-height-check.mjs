// Exact fixed-precision modular height replay; no dependencies.
function run(){
const A=-1156n, ck=(b,s)=>{if(!b)throw Error(s)}, abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},mod=(a,m)=>(a%m+m)%m;
const rat=(a,b=1n)=>{if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},plus=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>plus(a,[-b[0],b[1]]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],R=a=>rat(a);
function add(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q,s;if(eq(x,u)){if(eq(y,[-v[0],v[1]]))return null;s=div(plus(mul(R(3n),mul(x,x)),R(A)),mul(R(2n),y))}else s=div(sub(v,y),sub(u,x));let X=sub(sub(mul(s,s),x),u);return[X,sub(mul(s,sub(x,X)),y)]}
function times(P,n){let Q=null;while(n){if(n%2)Q=add(Q,P);n=Math.floor(n/2);if(n)P=add(P,P)}return Q}
function pow(a,n,m){let r=1n;a=mod(a,m);while(n){if(n&1n)r=r*a%m;a=a*a%m;n>>=1n}return r}
function inv(a,m){let b=m,u=1n,v=0n;a=mod(a,m);while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ck(a===1n,"inverse");return mod(u,m)}
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y}}
function weighted(W){let [[a,d2],[b,d3]]=W,d=isqrt(d2);ck(d*d===d2&&d*d*d===d3&&gcd(a,d)===1n&&gcd(b,d)===1n,"weighted");ck(b*b===a*a*a+A*a*d**4n,"curve");return [a,b,d]}
const P=[R(-16n),R(120n)],Q=[R(-2n),R(48n)],pts=[P,Q,add(P,Q)];
const fixed=pts.map(T=>weighted(times(T,12)));for(let [a,b,d] of fixed)for(let l of [2n,17n])ck(d%l===0n||mod(2n*b,l)!==0n||mod(3n*a*a+A*d**4n,l)!==0n,"bad singular");
function count(p){let sq=new Set();for(let x=1;x<p;x++)sq.add(x*x%p);let n=p+1;for(let x=0;x<p;x++){let v=((x*x*x-1156*x)%p+p)%p;if(v)n+=sq.has(v)?1:-1}return n}
function h(T,N,p){let [a,b,d]=T,m=p**4n,M=p**3n,x=mod(a,m),y=mod(b,m),aa=mod(A*d**4n,m),w=mod(2n*y,m),v=mod(w**4n,m),f=new Map([[0,0n],[1,1n],[2,1n],[3,mod(3n*x**4n+6n*aa*x*x-aa*aa,m)],[4,mod(2n*(x**6n+5n*aa*x**4n-5n*aa*aa*x*x-aa**3n),m)]]);
function F(n){if(f.has(n))return f.get(n);let j=Math.floor(n/2),r;if(n%2){let L=F(j+2)*F(j)**3n,R=F(j-1)*F(j+1)**3n;r=j%2?L-v*R:v*L-R}else r=F(j)*(F(j+2)*F(j-1)**2n-F(j-2)*F(j+1)**2n);r=mod(r,m);f.set(n,r);return r}
const psi=n=>mod(F(n)*(n%2?1n:w),m);
let phi=mod(x*psi(N)**2n-psi(N-1)*psi(N+1),m),om=mod((F(N+2)*F(N-1)**2n-F(N-2)*F(N+1)**2n)*(N%2?y:inv(2n,m)),m);
ck(phi%p!==0n&&om%p!==0n&&mod(d*psi(N),p)===0n,"formal coordinates");
let u=mod(-phi*inv(om,m),m),s=pow(u,p-1n,m)-1n;ck(s%p===0n,"fermat");let L=s/p-s*s/p*inv(2n,M)+s**3n/p*inv(3n,M);
return mod(L*inv((p-1n)*BigInt(12*N)**2n,M),M)}
let rows=[];for(let q=5;q<=2000;q+=4){if(q===17)continue;let isPrime=true;for(let j=2;j*j<=q;j++)if(q%j===0){isPrime=false;break}if(!isPrime)continue;let p=BigInt(q),N=count(q),M=p**3n,hs=fixed.map(T=>h(T,N,p));ck(N%4===0&&N%q!==0,"point count");let c=mod((hs[2]-hs[0]-hs[1])*inv(2n,M),M),det=mod(hs[0]*hs[1]-c*c,M);rows.push({p:q,N,hs:hs.map(Number),cross:Number(c),det:Number(det),modp:Number(det%p)});ck(fixed.every((T,j)=>h(T,2*N,p)===hs[j]),"scaling")}
const known={5:2,13:5,29:9,37:19,41:9,53:5};for(let row of rows)if(known[row.p]!==undefined)ck(row.modp===known[row.p],"STRING-25 replay");ck(rows.find(r=>r.p===61).det===35990,"STRING-26 replay");return rows
}
console.log(JSON.stringify(run(),null,2));
