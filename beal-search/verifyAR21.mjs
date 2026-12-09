// AR21 exact bounded BigInt regression.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
 function sqrt(n){let a=0n,b=1n;while(b*b<=n)b*=2n;while(b-a>1n){const m=(a+b)/2n;if(m*m<=n)a=m;else b=m}return a}
 function reconstruct(X,Y,Z,U,V,s,t,e){
 const A=gcd(X,V),B=gcd(X,U),C=gcd(Z,U),D=gcd(Z,V);
 assert(A*B===X&&C*D===Z&&B*C===U&&A*D===V,"factor recovery");
 const fs=[A,B,C,D];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)assert(gcd(fs[i],fs[j])===1n,"pairwise");
 const g=gcd(C-e*t*A,s*C+A);
 assert(C-e*t*A===g*B&&s*C+A===g*D&&g>0n,"identities");
 assert((1n+e*s*t)%g===0n&&gcd(g,A*C)===1n&&gcd(t*A,C)===1n&&gcd(s*C,A)===1n,"gcd");
 assert(e===1n?(C<Z)===(D>1n):g*B===C+t*A,"height I");
 assert((g*D<Z)===(g<C),"height II");if(e===1n)assert(g<C,"automatic height");
 return [A,B,C,D,g]
 }
 let generated=0,plus=0,minus=0,balancedMinus=0,nonunit=0,gNonunit=0,quadratic=0,inputs=0,direct=0,controls=0;
 for(let A=1n;A<=18n;A++)for(let C=1n;C<=24n;C++){if(gcd(A,C)!==1n)continue;for(let s=1n;s<=7n;s++)for(let t=1n;t<=7n;t++)for(const e of [1n,-1n]){
 const N=C-e*t*A;if(N<=0n)continue;const g=gcd(N,s*C+A),B=N/g,D=(s*C+A)/g,fs=[A,B,C,D];let ok=true;
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(gcd(fs[i],fs[j])!==1n)ok=false;
 if(!ok)continue;const X=A*B,Z=C*D,Y=Z-X,U=B*C,V=A*D;if(X<=1n||Y<=1n)continue;
 assert(Y===s*U+e*t*V&&U*V===X*Z,"weighted identity");
 assert(reconstruct(X,Y,Z,U,V,s,t,e).join(",")===[A,B,C,D,g].join(","),"round trip");
 const delta=Y*Y-4n*e*s*t*X*Z,H=sqrt(delta);assert(H*H===delta&&H=== (s*U-e*t*V>=0n?s*U-e*t*V:-(s*U-e*t*V)),"discriminant");quadratic++;
 generated++;if(e===1n)plus++;else{minus++;if(Y<=X)balancedMinus++}if(fs.every(n=>n>1n))nonunit++;if(g>1n)gNonunit++;
 }}
 for(let X=2n;X<=24n;X++)for(let Y=2n;Y<=35n;Y++){if(gcd(X,Y)!==1n)continue;const Z=X+Y;
 for(let s=1n;s<=4n;s++)for(let t=1n;t<=4n;t++)for(const e of [1n,-1n]){
 const expected=new Set(),actual=new Set();for(let U=1n;U<=X*Z;U++){if(X*Z%U)continue;const V=X*Z/U;if(s*U+e*t*V===Y)expected.add(U+","+V)}
 const delta=Y*Y-4n*e*s*t*X*Z;if(delta>=0n){const H=sqrt(delta);if(H*H===delta){const choices=e===1n?[[Y+H,Y-H],[Y-H,Y+H]]:[[Y+H,H-Y]];for(const [a,b] of choices){if(a>0n&&b>0n&&a%(2n*s)===0n&&b%(2n*t)===0n){const U=a/(2n*s),V=b/(2n*t);actual.add(U+","+V);reconstruct(X,Y,Z,U,V,s,t,e);direct++}}}}
 assert(actual.size===expected.size&&[...actual].every(k=>expected.has(k)),"signed quadratic equivalence");inputs++;
 }}
 assert(reconstruct(33n,7n,40n,55n,24n,1n,2n,-1n).join(",")==="3,11,5,8,1","signed control");controls++;
 assert(plus>0&&minus>0&&balancedMinus>0&&gNonunit>0&&nonunit>0,"branch coverage");
 return {status:"PASS",generated,plus,minus,balancedMinus,nonunit,gNonunit,quadratic,inputs,direct,controls};
}
console.log(JSON.stringify(verify(),null,2));
