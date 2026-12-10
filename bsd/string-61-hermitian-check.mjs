import {readFileSync} from 'node:fs';
function check(height){
const p=61n,ck=(v,s)=>{if(!v)throw Error(s)},mod=(x,m)=>(x%m+m)%m;
function inv(a,m){let b=m,u=1n,v=0n;a=mod(a,m);while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ck(a===1n,"unit");return mod(u,m)}
function square(a){a=mod(a,p);for(let x=1n;x<p;x++)if(x*x%p===a)return true;return false}
ck(!square(2n),"nonsquare");
let cases=0;
for(let lift of [0n,1n,17n,60n])for(let a of [1n,2n])for(let b of [1n,2n])for(let k of [1n,3n,11n]){
const m=p**3n,c=39n*p+lift*p*p;
const d=8, C=x=>Array.from({length:d},(_,i)=>i===0?mod(x,m):0n),s=C(0n);s[1]=1n;
const add=(a,b)=>a.map((v,i)=>mod(v+b[i],m)),sc=(a,s)=>a.map(x=>mod(x*s,m)),mul=(a,b)=>a.map((_,i)=>mod(a.slice(0,i+1).reduce((z,v,j)=>z+v*b[i-j],0n),m)),eq=(a,b)=>a.every((v,i)=>v===b[i]),star=a=>a.map((v,i)=>i%2?mod(-v,m):v);
function invert(a){let u=inv(a[0],m),b=C(u);for(let i=1;i<d;i++)b[i]=mod(-u*a.slice(1,i+1).reduce((z,v,j)=>z+v*b[i-j-1],0n),m);return b}
const I=C(1n),s2=mul(s,s),h=add(C(c),sc(mul(s2,invert(add(I,sc(s2,-1n)))),4n)),A=sc(h,a),B=C(b),v=add(C(k),s);
const R=add(A,mul(B,mul(v,star(v)))),off=mul(star(v),B);
ck(eq(star(R),R)&&eq(star(B),B),"Hermitian");
const schur=add(R,sc(mul(mul(off,invert(B)),star(off)),-1n));
ck(eq(schur,A),"Gram-Schmidt");
const determinant=add(mul(R,B),sc(mul(off,star(off)),-1n));
ck(eq(determinant,mul(A,B)),"det");
ck(square(B[0])===(b===1n),"unit class");
ck(square(mod(determinant[0]/p,p)*inv(mod(c/p,p),p)*inv(mod(B[0],p),p))===(a===1n),"nonunit class");
cases++;
}
const r=height.rows.find(r=>r.p===61);ck(r&&r.det%61===0&&r.det%3721!==0,"height input");
const unit=mod(-4n*BigInt(r.hs[0]),p), detDigit=mod(16n*(BigInt(r.det)/p),p), other=mod(detDigit*inv(39n,p)*inv(unit,p),p);
ck(unit===8n&&detDigit===46n&&other===24n,"height digits");
return {status:"PASS_EXACT_HERMITIAN_CLASSIFICATION",syntheticCases:cases,classes:4,conditionalHeightComparison:{unit:Number(unit),detOverP:Number(detDigit),otherRelative:Number(other),unitSquare:square(unit),otherSquare:square(other),detRatio:Number(mod(detDigit*inv(39n,p),p))}};
}
console.log(JSON.stringify(check(JSON.parse(readFileSync(new URL('./string-fast-height-check.json',import.meta.url),'utf8'))),null,2));
