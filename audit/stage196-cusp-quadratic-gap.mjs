// Stage 196: exact elimination, first variation and coefficient-height bounds.
// This is not a certificate of irrationality at the marked fibers.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};let checks=0;const test=(b,m)=>{ck(b,m);checks++};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),sub=(a,b)=>add(a,neg(b)),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>sub(a,b)[0]===0n;
const pow=(a,n)=>{let r=Q(1);while(n--)r=mul(r,a);return r},s=(n,a)=>mul(Q(n),a);
for(const [tn,td,cn,cd] of [[2,1,1,3],[3,2,7,5],[5,1,2,3],[11,4,3,7],[17,2,11,5]]){
 const t=Q(tn,td),C=Q(cn,cd),S=pow(t,2),A=add(S,div(C,t)),B=sub(pow(t,4),s(2,mul(C,t))),Z=pow(C,2);
 test(eq(sub(s(3,pow(S,2)),s(2,mul(A,S))),B),"quadratic in s");
 test(eq(mul(S,pow(sub(A,S),2)),Z),"C square");
 const P=sub(add(s(27,pow(Z,2)),s(2,mul(mul(A,sub(s(9,B),pow(A,2))),Z))),mul(B,pow(sub(pow(A,2),B),2)));
 test(P[0]===0n,"elimination polynomial");
 test(eq(mul(add(pow(A,2),s(3,B)),S),add(s(9,Z),s(4,mul(A,B)))),"linear elimination");
 for(const [dn,dd,en,ed] of [[1,7,-2,3],[2,5,4,9],[-1,3,1,2]]){
  const delta=Q(dn,dd),eps=Q(en,ed),dA=div(eps,Q(2)),dB=sub(mul(S,eps),delta);
  const dS=div(add(s(2,mul(S,dA)),dB),sub(s(6,S),s(2,A)));
  const dC=add(mul(t,dA),div(mul(sub(A,s(3,S)),dS),s(2,t)));
  test(eq(dC,div(delta,s(4,t))),"first variation cancels derivative");
 }
}
const K=120000000n;
test(245n*(21n**2n+245n)**2n<K,"uniform constant coefficient bound");
test(2n*21n*(9n*245n+21n**2n)<K,"uniform linear coefficient bound");
test(27n<K,"uniform leading coefficient bound");
for(const [d,p,q] of [[1,-7,31],[13,-91,405],[15,-90,180],[102,-731,3200]]){
 const D=BigInt(d),P=BigInt(p),R=BigInt(q),H=[D,abs(P),abs(R)].reduce((a,b)=>a>b?a:b);
 const a=-6n*P-15n*D,b=24n*R-10n*a+11n*D;
 const cs=[-b*(a*a-b*D)**2n,2n*a*(9n*b*D-a*a)*D*D,27n*D**5n];
 const A=Q(a,D),B=Q(b,D);
 test(eq(Q(cs[0],D**5n),neg(mul(B,pow(sub(pow(A,2),B),2)))),"clear constant");
 test(eq(Q(cs[1],D**5n),s(2,mul(A,sub(s(9,B),pow(A,2))))),"clear linear");
 test(eq(Q(cs[2],D**5n),Q(27)),"clear leading");
 test(cs.every(c=>abs(c)<=K*H**5n),"height bound");
}
return {status:"PASS",checks,elimination:"27Z^2+2A(9B-A^2)Z-B(A^2-B)^2",heightConstant:Number(K)};
}
console.log(JSON.stringify(audit(),null,2));
