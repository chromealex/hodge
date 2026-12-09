// AR19 exact bounded BigInt regression.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function R(W,t){return (W**t-(-1n)**t)/(W+1n)}
 function fourth(n){let a=0n,b=1n;while(b**4n<n)b*=2n;while(b-a>1n){const m=(a+b)/2n;if(m**4n<n)a=m;else b=m}return b**4n===n}
 let gcdCases=0,d2=0,d2j=0,d2h=0,d2sum=0,large=0,oddHalf=0,evenHalf=0,squareGap=0,oddBaseHalf=0,exceptions=0;
 for(let K=2n;K<=32n;K++)for(let h=3n;h<=24n;h++)for(let j=3n;j<=24n;j++)for(const eps of [-1n,1n]){
 const D=gcd(K**h+eps,K**j+1n),d=gcd(h,j),m=h/d,n=j/d,W=K**d;
 assert(D===(n%2n===1n&&eps===(-1n)**(m+1n)?W+1n:gcd(2n,K+1n)),"gcd");gcdCases++;
 if(D===2n){d2++;assert(K%2n===1n,"odd K");let s,T;
 if(j%2n===0n){s=j;T=(K**j+1n)/2n;d2j++}
 else if(h%2n===0n){assert(eps===1n,"even h sign");s=h;T=(K**h+eps)/2n;d2h++}
 else{assert(eps===-1n,"odd h sign");s=h+j;T=(K**(h+j)-eps)/2n;d2sum++}
 assert(s>=4n&&s%2n===0n&&2n*T=== (K**(s/2n))**2n+1n,"half-binomial")}
 if(D===W+1n){assert(n%2n===1n,"odd n");assert(Number(m%2n===0n)+Number((m+n)%2n===0n)===1,"one even index");large++}
 }
 for(const W of [...Array.from({length:80},(_,i)=>BigInt(i+2)),239n,10000n,10001n,10007n])for(let s=2n;s<=26n;s++){
 const T=R(W,2n*s),B=W**s+1n;
 if(s%2n){const A=W**s-1n,C=R(W,s);assert(A*C===T&&C%2n===1n&&gcd(A,C)===1n,"odd half factor");oddHalf++}
 else{const A=(W**s-1n)/(W+1n);assert(A*B===T&&2n%gcd(A,B)===0n,"even half factor");evenHalf++;
 if(W%2n===0n){const x=W**(s/2n);assert(gcd(A,B)===1n&&x*x<B&&B<(x+1n)**2n,"square gap");squareGap++}
 else{assert(B%8n===2n&&gcd(A,B/2n)===1n,"odd part");oddBaseHalf++}}
 if(W>=10000n)assert(!fourth(T),"bounded fourth check");
 }
 assert(239n**2n+1n===2n*13n**4n,"Ljunggren exception");exceptions++;
 assert([2n,3n,5n,7n,11n,13n].every(p=>239n%p!==0n),"prime 239");exceptions++;
 assert(R(19n,3n)===7n**3n,"negative NL exception");exceptions++;
 return {status:"PASS",gcdCases,d2,d2j,d2h,d2sum,large,oddHalf,evenHalf,squareGap,oddBaseHalf,exceptions}
}
console.log(JSON.stringify(verify(),null,2));
