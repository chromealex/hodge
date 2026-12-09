// AR24 exact BigInt regression.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
 function val(n,P){if(n<0n)n=-n;if(n===0n)throw Error("zero valuation");let k=0n;while(n%P===0n){n/=P;k++}return k}
 function min(a,b){return a<b?a:b}
 function mod(a,m){return (a%m+m)%m}
 function pow(a,e,m){let x=1n;a=mod(a,m);while(e){if(e&1n)x=x*a%m;a=a*a%m;e>>=1n}return x}
 let groups=0,modPairs=0,truncated=0,exact=0,oddOdd=0,mixed=0,oddPrime=0,oddPrimeExact=0,controls=0;
 for(const M of [8n,16n,27n,32n,49n,81n,125n])for(let p=3n;p<=9n;p++)for(let q=3n;q<=9n;q+=2n){
 if(gcd(p,q)!==1n)continue;const units=[];for(let t=1n;t<M;t++)if(gcd(t,M)===1n)units.push(t);
 const pairs=new Set(units.map(t=>[pow(t,q,M),mod(-pow(t,p,M),M)].join(",")));let direct=0;
 for(const a of units)for(const b of units)if((pow(a,p,M)+pow(b,q,M))%M===0n){assert(pairs.has([a,b].join(",")),"modular surjectivity");direct++}
 assert(pairs.size===units.length&&direct===pairs.size,"unit bijection");groups++;modPairs+=direct;
 }
 for(let A=3n;A<=35n;A+=2n)for(let B=3n;B<=35n;B+=2n){if(gcd(A,B)!==1n)continue;
 for(let p=2n;p<=10n;p++)for(let q=1n;q<=9n;q+=2n){if(p===q||gcd(p,q)!==1n)continue;
 const T=A**p+B**q,R=val(T,2n),m=p>q?p-q:q-p,s=val(A+B,2n),v=val(A**m-1n,2n);
 assert(min(R,s)===min(R,v),"dyadic truncation");truncated++;
 if(s<R){assert(s===v,"exact gap");exact++;if(p%2n){assert(s===val(A-1n,2n)+val(A+1n,2n)+val(m,2n)-1n,"odd odd");oddOdd++}else assert(s===val(A-1n,2n),"mixed gap")}
 if(p%2n===0n&&val(B+1n,2n)<R){assert(val(B+1n,2n)===val(A-1n,2n)+val(A+1n,2n)+val(p,2n)-1n,"mixed bound");mixed++}
 for(const P of [3n,5n,7n]){if(A%P===0n||B%P===0n||(A+B)%P!==0n)continue;const rr=val(T,P),l=val(A+B,P)+val(q,P),h=val(A**m-1n,P);assert(min(rr,l)===min(rr,h),"odd prime truncation");oddPrime++;if(l<rr){assert(l===h,"odd prime exact");oddPrimeExact++}}
 }}
 for(const [A,B,p,q,r] of [[3n,5n,3n,1n,5n],[3n,7n,2n,1n,4n]]){assert(A**p+B**q===2n**r,"ordinary control");const m=p-q;assert(val(A+B,2n)===val(A**m-1n,2n),"control exact");if(p%2n)assert(r>min(p,q)*(val(m,2n)+1n),"control bound");else assert(r>q*(val(p,2n)+1n),"control mixed");controls++}
 assert(oddOdd>0&&mixed>0&&oddPrimeExact>0,"branch coverage");
 return {status:"PASS",groups,modPairs,truncated,exact,oddOdd,mixed,oddPrime,oddPrimeExact,controls};
}
console.log(JSON.stringify(verify(),null,2));
