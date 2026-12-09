// Exact local rational-point witnesses, no class-group computation.
function local(p){
const P=BigInt(p),m=P*P,A=-1156n;
const ck=(b,s)=>{if(!b)throw Error(s)};
ck(p>=3&&p%2===1&&p!==17,"good odd prime");
for(let j=2;j*j<=p;j++)ck(p%j!==0,"prime");
const md=(x,q)=>(x%q+q)%q;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function q(a,b=1n){ck(b!==0n,"zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
function onCurve(U){return !U||eq(mul(U[1],U[1]),add(mul(mul(U[0],U[0]),U[0]),mul(q(A),U[0])))}
function ec(U,V){if(!U)return V;if(!V)return U;let [x,y]=U,[X,Y]=V;if(eq(x,X)&&eq(y,neg(Y)))return null;let s=eq(x,X)?div(add(mul(q(3n),mul(x,x)),q(A)),mul(q(2n),y)):div(sub(Y,y),sub(X,x));let X3=sub(sub(mul(s,s),x),X),Y3=sub(mul(s,sub(x,X3)),y);let R=[X3,Y3];ck(onCurve(R),"off curve");return R}
function sm(n,U){let R=null;while(n){if(n%2)R=ec(R,U);n=Math.floor(n/2);if(n)U=ec(U,U)}return R}
function pow(x,n,q){let r=1n;while(n){if(n%2n)r=md(r*x,q);x=md(x*x,q);n/=2n}return r}
let count=1;for(let x=0n;x<P;x++){let v=md(x*x*x+A*x,P);count+=v===0n?1:pow(v,(P-1n)/2n,P)===1n?2:0}
ck(count%p!==0,"anomalous");
let vals=[[-16n,120n],[-2n,48n]].map(([x,y])=>{let U=[q(x),q(y)];ck(onCurve(U),"basis point");let R=sm(count,U);ck(R!==null,"non-torsion witness");let [X,Y]=R;let t=div(neg(X),Y);ck(md(t[0],P)===0n&&md(t[1],P)!==0n,"not formal");
let inv=pow(md(t[1],m),P*(P-1n)-1n,m);ck(md(inv*t[1],m)===1n,"inverse");
let v=md(t[0]*inv,m);ck(v%P===0n,"parameter");return Number(v/P)});
const delta=vals.some(v=>v!==0)?1:0;
const kernel=delta?[[vals[1],(p-vals[0])%p]]:[[1,0],[0,1]];
for(let v of kernel)ck(v.some(x=>x!==0)&&(v[0]*vals[0]+v[1]*vals[1])%p===0,"kernel");
return {p,points:count,formalParametersDivP:vals,delta,unramifiedKummerKernelBasis:kernel,allLevelLocalSurjectivity:delta===1};
}
console.log(JSON.stringify([3,5,7,11,13,19,29,61].map(local),null,2));
