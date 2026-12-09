// AR18 exact bounded BigInt regression.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function val(n,p){let h=0;while(n%p===0n){n/=p;h++}return h}
 function R(W,t){return (W**t-(-1n)**t)/(W+1n)}
 let gcdChecks=0,large=0,small=0,quotients=0,positive=0,height=0,sign=0,exception=0,modChecks=0,monotonic=0,fourth=0;
 for(let K=2n;K<=24n;K++)for(let h=3n;h<=18n;h++)for(let j=3n;j<=18n;j++)for(const eps of [-1n,1n]){
 const P=K**h,F=K**j,D=gcd(P+eps,F+1n),d=gcd(h,j),m=h/d,n=j/d,W=K**d,compatible=n%2n===1n&&eps===(-1n)**(m+1n);
 assert(D===(compatible?W+1n:gcd(2n,K+1n)),"gcd classification");gcdChecks++;
 const X=(P+eps)/D,Q=(F+1n)/D,Y=(P*F-eps)/D,Z=P*Q;
 assert(X+Y===Z&&gcd(X,Q)===1n&&gcd(X,Y)===1n&&gcd(Y,Q*K)===1n,"quotient primitive");quotients++;
 if(compatible){large++;assert(X===R(W,m)&&Q===R(W,n)&&Y===R(W,m+n),"geometric form");for(const t of [m,n,m+n]){const a=R(W,t),b=((-W)**t-1n)/(-W-1n);assert(b=== (t%2n?a:-a),"sign");sign++;if(t%2n===0n){assert((a+1n)%W===0n,"even index residue");modChecks++}}}else small++;
 if(X>1n&&Q>1n&&Y>1n){assert(eps===-1n?F*X+Q===Y:Y+Q===F*X,"orientation");assert(eps===-1n?Y<Z:(F*X<Z)===(Q<X),"height");height++;if(eps===-1n||Q<X)positive++}
 }
 assert(R(2n,1n)===R(2n,2n),"boundary equality");
 for(let W=2n;W<=40n;W++)for(let t=2n;t<=20n;t++){assert(R(W,t)<R(W,t+1n),"monotonic");monotonic++}
 assert(R(19n,3n)===343n,"negative base exception");exception++;
 for(let K=2n;K<=100n;K++)for(let d=1n;d<=8n;d++){const W=K**d;if(W%2n||val(W,2n)!==1)continue;for(let t=8n;t<=16n;t+=2n){assert((R(W,t)%16n===1n)===(W%16n===14n),"fourth-power residue");fourth++}}
 return {status:"PASS",gcdChecks,large,small,quotients,positiveOrdinaryOrientations:positive,height,sign,exception,modChecks,monotonic,fourth};
}
console.log(JSON.stringify(verify(),null,2));
