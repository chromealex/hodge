// AR20 exact bounded BigInt regression.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function sqrt(n){let a=0n,b=1n;while(b*b<=n)b*=2n;while(b-a>1n){let m=(a+b)/2n;if(m*m<=n)a=m;else b=m}return a}
 function primes(n){let ps=[];for(let p=2n;p*p<=n;p++){if(n%p)continue;ps.push(p);while(n%p===0n)n/=p}if(n>1n)ps.push(n);return ps}
 function recover(X,Y,Z,U,V){let A=gcd(X,V),B=gcd(X,U),C=gcd(Z,U),D=gcd(Z,V);assert(A*B===X&&C*D===Z&&B*C===U&&A*D===V,"factor recovery");let f=[A,B,C,D];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)assert(gcd(f[i],f[j])===1n,"pairwise factors");
 const g=gcd(C-A,C+A);assert(C>A&&(g===1n||g===2n)&&g*B===C-A&&g*D===C+A,"reduced quotient");
 assert(Y%2n===1n,"odd unchanged leg");if(A%2n===C%2n){[A,B]=[B,A];[C,D]=[D,C]}
 assert(A%2n!==C%2n&&A+B===C&&A+C===D&&Y===A*A+C*C,"canonical identities");
 assert(C<Z&&D<Z&&Y*Y>4n*X*Z,"strict bounds");for(const p of primes(Y))assert(p%4n===1n,"support mod4");return [A,B,C,D]}
 let inputs=0,nonnegative=0,square=0,negative=0,parity=0,direct=0,generated=0,nonunit=0,controls=0;
 for(let X=2n;X<=100n;X++)for(let Y=2n;Y<=650n;Y++){if(gcd(X,Y)!==1n)continue;const Z=X+Y,delta=Y*Y-4n*X*Z;inputs++;let found=false;
 if(delta>=0n){nonnegative++;const d=sqrt(delta);if(d*d===delta){square++;found=true;assert((Y-d)%2n===0n,"root parity");parity++;const U=(Y+d)/2n,V=(Y-d)/2n;assert(U>1n&&V>1n&&U+V===Y&&U*V===X*Z&&gcd(U,V)===1n,"quadratic pair");const fs=recover(X,Y,Z,U,V);if(fs.every(n=>n>1n))nonunit++;}}
 else negative++;
 if(X<=25n&&Y<=180n){let any=false;for(let U=1n;U*2n<=Y;U++){if(U*(Y-U)===X*Z)any=true}assert(any===found,"direct factor pair equivalence");direct++}
 }
 for(let A=1n;A<=35n;A++)for(let C=A+1n;C<=70n;C++){if(gcd(A,C)!==1n||A%2n===C%2n)continue;const B=C-A,D=C+A,X=A*B,Z=C*D,Y=A*A+C*C,U=B*C,V=A*D;if(X<=1n)continue;
 assert(X+Y===Z&&U+V===Y&&U*V===X*Z&&Y*Y-4n*X*Z===(U-V)**2n,"converse identities");const f=recover(X,Y,Z,U,V);assert(f[0]===A&&f[1]===B&&f[2]===C&&f[3]===D,"canonical round trip");generated++}
 const f=recover(6n,29n,35n,15n,14n);assert(f.join(",")==="2,3,5,7","positive control");controls++;
 assert(square>0&&nonunit>0&&generated>0,"positive coverage");return {status:"PASS",inputs,nonnegative,negative,square,parity,direct,generated,nonunit,controls}
}
console.log(JSON.stringify(verify(),null,2));
