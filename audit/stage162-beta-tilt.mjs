// Stage 162: exact beta-tilt arithmetic for the exponentially small correction.
// This checks rational coefficients, not rational points or period independence.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],sub=(a,b)=>add(a,neg(b)),mul=([a,b],[c,d])=>Q(a*c,b*d),eq=(a,b)=>sub(a,b)[0]===0n;
let mean=Q(0),variance=Q(0),moment=Q(1);
for(let l=1;l<=5;l++){
  const inv=Q(6,l);
  mean=add(mean,sub(Q(1),inv));
  variance=add(variance,sub(Q(1),mul(inv,inv)));
  moment=mul(moment,Q(l,6));
}
const delta=add(variance,mul(mean,mean)),correction=mul(Q(4),mul(moment,delta));
ck(eq(mean,Q(-87,10)),"mean shift");
ck(eq(variance,Q(-4769,100)),"variance shift");
ck(eq(moment,Q(5,324)),"first product moment");
ck(eq(delta,Q(28)),"central second moment shift");
ck(eq(correction,Q(140,81)),"nonzero exponential correction");
const fmt=a=>a.join("/");
return{status:"PASS",checks:5,meanShift:fmt(mean),varianceShift:fmt(variance),firstMoment:fmt(moment),centralSecondMomentShift:fmt(delta),leadingCorrection:fmt(correction)};
}
console.log(JSON.stringify(audit(),null,2));
