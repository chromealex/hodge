import {readFileSync} from 'node:fs';
function check(height){
 const p=61n,m=p**3n,ck=(v,s)=>{if(!v)throw Error(s)},mod=(x,m0=m)=>(x%m0+m0)%m0;
 function inv(a,m0=m){let b=m0,u=1n,v=0n;a=mod(a,m0);while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ck(a===1n,"unit");return mod(u,m0)}
 function square(a){a=mod(a,p);for(let x=1n;x<p;x++)if(x*x%p===a)return true;return false}
 const r=height.rows.find(r=>r.p===61);ck(r&&r.det%61===0&&r.det%3721!==0,"height input");
 let logdiv=mod(1n-p*inv(2n)+p*p*inv(3n)),scale=mod(-4n*inv(logdiv)),B=[r.hs[0],r.cross,r.cross,r.hs[1]].map(x=>mod(BigInt(x)*scale));
 let determinant=mod(B[0]*B[3]-B[1]*B[2]);ck(determinant%p===0n&&determinant%(p*p)!==0n,"det valuation");
 let a=mod(B[0],p),dd=mod(determinant/p,p),e=mod(dd*inv(39n,p)*inv(a,p),p);
 ck(a===8n&&dd===46n&&e===24n&&!square(a)&&!square(e),"class IV");
 let cases=0;
 for(let lift of [0n,1n,17n,60n])for(let u of [1n,2n])for(let v of [1n,2n])for(let mix of [1n,3n,11n]){
  let c=39n*p+p*p*lift,d=12,C=x=>Array.from({length:d},(_,i)=>i===0?mod(x):0n),s=C(0n);s[1]=1n;
  const add=(a,b)=>a.map((v,i)=>mod(v+b[i])),neg=a=>a.map(v=>mod(-v)),sc=(a,s)=>a.map(x=>mod(x*s)),mul=(a,b)=>a.map((_,i)=>mod(a.slice(0,i+1).reduce((z,v,j)=>z+v*b[i-j],0n))),eq=(a,b)=>a.every((v,i)=>v===b[i]),star=a=>a.map((v,i)=>i%2?mod(-v):v);
  function inverse(a){let u=inv(a[0]),b=C(u);for(let i=1;i<d;i++)b[i]=mod(-u*a.slice(1,i+1).reduce((z,v,j)=>z+v*b[i-j-1],0n));return b}
  function sqrt1(a){ck(a[0]===1n,"root constant");let b=C(1n);for(let i=1;i<d;i++){let t=0n;for(let j=1;j<i;j++)t+=b[j]*b[i-j];b[i]=mod((a[i]-t)*inv(2n))}ck(eq(mul(b,b),a)&&eq(star(b),b),"invariant sqrt");return b}
  let I=C(1n),zero=C(0n),s2=mul(s,s),h=add(C(c),sc(mul(s2,inverse(add(I,neg(s2)))),4n)),A=sc(h,u),D=C(v),canonical=[A,zero,zero,D];
  const mm=(A,B)=>Array.from({length:4},(_,i)=>add(mul(A[i&2],B[i&1]),mul(A[(i&2)+1],B[(i&1)+2]))),st=A=>[star(A[0]),star(A[2]),star(A[1]),star(A[3])],cong=(B,P)=>mm(st(P),mm(B,P)),em=(a,b)=>a.every((x,i)=>eq(x,b[i]));
  function fixture(k){
    let x=sc(s,k),a=add(I,sc(s2,k+1n)),b=add(I,sc(s2,2n*k+1n)),P=[a,zero,x,b],B=cong(canonical,P);
    let shear=[I,zero,neg(mul(inverse(B[3]),B[2])),I],S=cong(B,shear);
    ck(eq(S[1],zero)&&eq(S[2],zero),"eliminate");
    // Quotient by h is known exactly in this fixture: S11 = h*u*a^2. Never divide by c modulo p^3.
    ck(eq(S[0],mul(A,mul(a,a)))&&eq(S[3],mul(D,mul(b,b))),"Schur complement");
    let ra=sqrt1(inverse(mul(a,a))),rb=sqrt1(inverse(mul(b,b))),Q=mm(shear,[ra,zero,zero,rb]);
    ck(Q[0][0]===1n&&Q[3][0]===1n&&Q[1][0]===0n&&Q[2][0]===0n,"marked isometry");
    ck(em(cong(B,Q),canonical),"exact congruence");
    return {B,Q}
  }
  let f=fixture(mix),g=fixture(mix+7n);
  ck(em(cong(f.B,f.Q),cong(g.B,g.Q)),"same marked normal form");
  // congruence can change det by every invariant unit with constant one
  let w=add(I,sc(s2,mix)),q=sqrt1(w),R=[q,zero,zero,I],D2=cong(canonical,R);
  ck(eq(mul(D2[0],D2[3]),mul(w,mul(A,D))),"det multiplier");
  cases++;
 }
 return {status:"PASS_EXACT_MARKED_HERMITIAN_LIFT",syntheticCases:cases,modulus:Number(m),logOverP:Number(logdiv),B0:B.map(Number),determinant:Number(determinant),unitResidue:Number(a),detOverPResidue:Number(dd),otherRelativeResidue:Number(e),selectedClass:[2,2]};
}
console.log(JSON.stringify(check(JSON.parse(readFileSync(new URL('./string-fast-height-check.json',import.meta.url),'utf8'))),null,2));
