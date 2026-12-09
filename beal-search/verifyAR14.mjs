// AR14 exact bounded BigInt regression; no actual Beal solutions asserted.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function factors(n){let out=[];for(let p=2n;p*p<=n;p++){let h=0;while(n%p===0n){n/=p;h++}if(h)out.push([p,h])}if(n>1n)out.push([n,1]);return out}
 function val(n,p){let h=0;while(n%p===0n){n/=p;h++}return h}
 let integer=0,integerOdd=0,integerDyadic=0,half=0,halfOdd=0,halfDyadic=0,halfLinear=0,pyt=0,positiveControl=0;
 for(let X=2n;X<=160n;X++)for(let Y=1n;Y<=50n;Y++){if(gcd(X,Y)!==1n)continue;const Z=X+Y;
 for(const [P,h] of factors(X)){if(h<3)continue;
 for(let n=1n;n<=12n;n++){const minus=Z**n-Y**n,plus=Z**n+Y**n;assert(val(minus,P)===h+val(n,P),"integer LTE");assert(val(plus,P)===(P===2n?1:0),"integer plus");
 if(n>1n)assert(val(minus,P)<Number(n)*h,"integer strict");integer++;if(P===2n)integerDyadic++;else integerOdd++}
 }}
 for(let a=2n;a<=65n;a++)for(let b=1n;b<a;b++){if(gcd(a,b)!==1n||(a-b)%2n===0n)continue;const U=a*a-b*b,V=2n*a*b,T=a*a+b*b;pyt++;
 assert(U*U+V*V===T*T&&gcd(U,V)===1n,"Pythagorean");
 for(const [L,O] of [[U,V],[V,U]]){
 for(const D of [T-O,T+O]){assert(D*(2n*T-D)===L*L,"factorization");if(D%L===0n){const F=D/L;assert(L%F===0n&&F!==1n,"linear scaling");halfLinear++}}
 for(const [P,h] of factors(L)){if(h<2)continue;for(let n=3n;n<=15n;n+=2n){for(const z of [T**n-O**n,T**n+O**n]){assert(val(z,P)<=2*h+val(n,P),"half LTE bound");assert(val(z,P)<Number(n)*h,"half strict");half++;if(P===2n)halfDyadic++;else halfOdd++}}}
 }}
 const X=9n,Y=16n,Z=25n,w=7n,A=64n,B=125n,C=189n;
 assert(X+Y===Z&&gcd(w,X*Y*Z)===1n&&A+B===C&&gcd(A,B)===1n,"control");
 assert(A*A*w*w*X**3n===C*C*Y**3n&&B*B*w*w*X**3n===C*C*Z**3n,"saturated ratios");
 positiveControl++;
 assert(integerOdd>0&&integerDyadic>0&&halfOdd>0&&halfDyadic>0,"branch coverage");
 return {status:"PASS",integer,integerOdd,integerDyadic,half,halfOdd,halfDyadic,halfLinear,pyt,positiveControl};
}
console.log(JSON.stringify(verify(),null,2));
