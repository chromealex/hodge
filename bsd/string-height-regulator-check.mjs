// Exact normalized cyclotomic height residues; no dependencies.
function check(){
const A=-1156n, ck=(b,s)=>{if(!b)throw Error(s)}, abs=a=>a<0n?-a:a, gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}, mod=(a,m)=>(a%m+m)%m;
const rat=(a,b=1n)=>{ck(b!==0n,"denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const plus=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>plus(a,neg(b)),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],R=a=>rat(a);
function add(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q,m;if(eq(x,u)){if(eq(y,neg(v)))return null;ck(eq(y,v),"same x");m=div(plus(mul(R(3n),mul(x,x)),R(A)),mul(R(2n),y))}else m=div(sub(v,y),sub(u,x));let X=sub(sub(mul(m,m),x),u);return[X,sub(mul(m,sub(x,X)),y)]}
function times(P,n){let Q=null;while(n){if(n%2)Q=add(Q,P);n=Math.floor(n/2);if(n)P=add(P,P)}return Q}
function pow(a,n,m){let r=1n;a=mod(a,m);while(n){if(n&1n)r=r*a%m;a=a*a%m;n>>=1n}return r}
function inv(a,p){ck(mod(a,p)!==0n,"inverse");return pow(a,p-2n,p)}
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y}}
const P=[R(-16n),R(120n)],Q=[R(-2n),R(48n)],points=[P,Q,add(P,Q)];
function count(p){let sq=new Set();for(let x=1;x<p;x++)sq.add(x*x%p);let n=p+1;for(let x=0;x<p;x++){let v=((x*x*x-1156*x)%p+p)%p;if(v)n+=sq.has(v)?1:-1}return n}
function h(P,N,p){let W=times(P,N);ck(W,"nonzero");let [[a,d2],[b,d3]]=W,d=isqrt(d2);ck(d*d===d2&&d*d*d===d3&&gcd(a,d)===1n&&gcd(b,d)===1n,"weighted coordinates");ck(b*b===a*a*a+A*a*d**4n,"curve");ck(d%p===0n,"formal");for(let l of [2n,17n])if(d%l!==0n)ck(mod(2n*b,l)!==0n||mod(3n*a*a+A*d**4n,l)!==0n,"bad singular");let m=p*p;ck(mod(b,p)!==0n,"unit denominator");let u=mod(-a*pow(b,p*(p-1n)-1n,m),m),v=pow(u,p-1n,m);ck(v%p===1n,"Fermat");return mod((v-1n)/p*inv(p-1n,p)*inv(BigInt(N)**2n,p),p)}
let rows=[];for(let q of [5,13,29,37,41,53]){let p=BigInt(q),N=count(q),hs=points.map(T=>h(T,N,p)),c=mod((hs[2]-hs[0]-hs[1])*inv(2n,p),p),D=mod(hs[0]*hs[1]-c*c,p);ck(D!==0n,"regulator unit");rows.push({p:q,N,diagonal:hs.slice(0,2).map(Number),cross:Number(c),det:Number(D)});if(q===5||q===13)ck(points.every((T,j)=>h(T,2*N,p)===hs[j]),"scaling check")}
ck(JSON.stringify(rows.map(r=>r.det))==="[2,5,9,19,9,5]","regression");
return {status:"PASS_EXACT_NORMALIZED_HEIGHT_REGULATOR",rows,scalingChecks:[5,13]}
}
console.log(JSON.stringify(check(),null,2));
