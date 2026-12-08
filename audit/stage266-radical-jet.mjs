// Stages 265–266: exact split-chart differential and square criterion.
function run(){
let checks=0;const ck=b=>{if(!b)throw Error('differential reconstruction')};
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],sub=(a,b)=>add(a,neg(b)),mul=([a,b],[c,d])=>Q(a*c,b*d),div=([a,b],[c,d])=>Q(a*d,b*c),sq=a=>mul(a,a),K=(a,b)=>mul(Q(a),b),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const check=b=>{ck(b);checks++};
let accepted=0,rejected=0;
for(let n=13;n<=100;n++)for(let j=-20;j<=20;j++){
 const rho=Q(1,n),h=Q(j,2),k=sub(Q(32,3),K(288,sq(rho))),kp=K(-576,rho),B=add(mul(k,h),K(288,rho)),M=sub(add(mul(k,sq(h)),K(576,mul(rho,h))),Q(288));
 if(k[0]<=0n||M[0]<=0n||B[0]===0n){rejected++;continue}accepted++;
 const sig2=div(sq(B),K(48,M));
 const U=div(K(288,sub(Q(1),mul(rho,h))),B),V=sub(K(-576,rho),mul(k,U));
 check(eq(add(mul(k,U),V),K(-576,rho)));
 check(eq(add(mul(sub(kp,mul(k,h)),U),mul(h,V)),Q(-576)));
 check(eq(mul(sig2,add(mul(U,V),Q(288))),Q(64)));
 check(eq(add(mul(Q(3,16),mul(h,sub(kp,mul(k,h)))),Q(54)),mul(Q(-3,16),M)));
 check(eq(sub(sq(B),mul(K(48,sig2),M)),Q(0)));
 check(eq(mul(sig2,sq(sub(V,mul(k,U)))),add(add(Q(-8192,3),K(73728,sq(rho))),K(12288,sig2))));
}
return {status:'PASS',checks,accepted,rejected}
}
console.log(JSON.stringify(run(),null,2));
