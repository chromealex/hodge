function check(){
const p=61n,ck=(v,s)=>{if(!v)throw Error(s)};
let N=1;for(let x=0n;x<p;x++)for(let y=0n;y<p;y++)if((y*y-x*x*x+1156n*x)%p===0n)N++;
ck(N===72,"point count");const ap=Number(p)+1-N;ck(ap===-10&&((ap%61)+61)%61===51,"ordinary");ck(N%61!==0&&4%61!==0&&24%61!==0,"local unit checks");
let checks=0,rows=[];
for(const lift of [0n,1n,17n,60n])for(const prec of [1,2,3])for(const degree of [4,8,16]){
const m=p**BigInt(prec),mod=x=>(x%m+m)%m,c=39n*p+lift*p*p;
function inv(a){let b=m,u=1n,v=0n;a=mod(a);while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ck(a===1n,"inverse");return mod(u)}
const C=x=>Array.from({length:degree},(_,i)=>i===0?mod(x):0n),t=C(0n);t[1]=1n;
const add=(a,b)=>a.map((v,i)=>mod(v+b[i])),sc=(a,s)=>a.map(x=>mod(x*s)),mul=(a,b)=>a.map((_,i)=>mod(a.slice(0,i+1).reduce((s,v,j)=>s+v*b[i-j],0n))),eq=(a,b)=>a.every((v,i)=>v===b[i]);
function invert(a){let u=inv(a[0]),b=C(u);for(let i=1;i<degree;i++)b[i]=mod(-u*a.slice(1,i+1).reduce((s,v,j)=>s+v*b[i-j-1],0n));return b}
const X=add(C(1n),t),starT=sc(mul(t,invert(X)),-1n);
function star(a){let b=C(0n);for(let i=degree-1;i>=0;i--)b=add(mul(b,starT),C(a[i]));return b}
const g=add(add(mul(t,t),sc(t,c)),C(c)),h=mul(g,invert(X)),s=mul(t,invert(add(C(2n),t))),a=mul(s,h),b=s;
ck(eq(star(starT),t),"involution");ck(eq(star(h),h)&&eq(star(s),sc(s,-1n)),"symmetry");
ck(eq(star(a),sc(a,-1n))&&eq(star(b),sc(b,-1n)),"skew diagonal");
ck(eq(mul(a,mul(X,add(C(2n),t))),mul(t,g)),"first presentation");
ck(eq(mul(b,add(C(2n),t)),t),"second presentation");
ck(eq(mul(mul(a,b),mul(X,mul(add(C(2n),t),add(C(2n),t)))),mul(mul(t,t),g)),"det factor");
ck(a[1]===mod(c*inv(2n))&&b[1]===inv(2n),"Bockstein derivatives");
if(prec>=2)ck(a[1]%p===0n&&a[1]%(p*p)!==0n&&b[1]%p!==0n,"Smith valuations");
checks++;rows.push({lift:Number(lift),precision:prec,truncatedDegree:degree,firstDerivative:Number(a[1]),secondDerivative:Number(b[1])});
}
return {status:"PASS_EXACT_SKEW_PRESENTATION",p:61,pointCount:N,ap,ordinaryUnitRootResidue:51,syntheticCases:checks,rows}
}
console.log(JSON.stringify(check(),null,2));
