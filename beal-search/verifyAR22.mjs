// AR22 exact BigInt regression.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function root(n,e){let lo=0n,hi=1n;while(hi**e<=n)hi*=2n;while(hi-lo>1n){let m=(hi+lo)/2n;if(m**e<=n)lo=m;else hi=m}return lo}
 function ispow(n,e){return n>0n&&root(n,e)**e===n}
 function divisors(n){let out=[];for(let k=1n;k*k<=n;k++){if(n%k)continue;out.push(k);if(k*k!==n)out.push(n/k)}return out}
 function gaps(L,e){const cap=root(L,e-1n),out=[];for(const k of divisors(L)){if(k**e>=L)continue;let lo=1n,hi=cap-k;while(lo<=hi){const N=(lo+hi)/2n,M=N+k,v=M**e-N**e;if(v===L){out.push([M,N]);break}if(v<L)lo=N+1n;else hi=N-1n}}return out}
 const key=a=>a.join(",");
 let splits=0,ordinary=0,gapCases=0,gapHits=0,certCases=0,certI=0,certII=0,unitSplitChecks=0,controls=0;
 for(let A=1n;A<=8n;A++)for(let B=1n;B<=8n;B++)for(let C=1n;C<=9n;C++)for(let D=1n;D<=9n;D++){
 const f=[A,B,C,D];if(f.some((x,i)=>f.slice(i+1).some(y=>gcd(x,y)!==1n)))continue;
 const X=A*B,Z=C*D,Y=Z-X;if(X<=1n||Y<=1n)continue;
 let sols=[];for(let g=1n;g<=A*C;g++)if((g*B-C)%A===0n&&(g*D-A)%C===0n)sols.push(g);
 assert(sols.length===1,"unique CRT class");splits++;
 for(let i=1n;i<=3n;i++){const g=sols[0]+(A+C+i)*A*C,s=(g*D-A)/C,t=(g*B-C)/A;
 assert(s>0n&&t>0n&&gcd(C+t*A,s*C+A)===g&&s*B*C-t*A*D===Y,"universal signed weights");ordinary++}
 }
 for(let e=2n;e<=6n;e++)for(let L=1n;L<=600n;L++){
 const a=gaps(L,e),b=[];for(let M=2n;M<=root(L,e-1n);M++){const v=M**e-L,N=root(v>=0n?v:0n,e);if(N>0n&&N<M&&M**e-N**e===L)b.push([M,N])}
 const s=new Set(a.map(key));assert(s.size===b.length&&b.every(z=>s.has(key(z))),"gap inversion");gapCases++;gapHits+=a.length}
 function check(A,B,C,D,p,r){const X=A*B,Z=C*D;
 const iDirect=new Set(),iiDirect=new Set(),iGap=new Set(),iiGap=new Set();
 if(p>=2n){const a=root(A,p),b=root(B,p);assert(a**p===A&&b**p===B,"I powers");
 for(let G=1n;G**p*B<Z;G++){const g=G**p;if(g*B<=C||(g*B-C)%A||(g*D-A)%C)continue;const t=(g*B-C)/A;if(ispow(t,p)&&g*D>A)iDirect.add(String(g))}
 for(const [M,N] of gaps(C,p)){if(M%b||N%a||M**p>=Z)continue;const g=(M/b)**p;if((g*D-A)%C)continue;iGap.add(String(g))}
 assert(iDirect.size===iGap.size&&[...iDirect].every(g=>iGap.has(g)),"certificate I");certI+=iGap.size}
 if(r>=2n){const c=root(C,r),d=root(D,r);assert(c**r===C&&d**r===D,"II powers");
 for(let G=1n;G**r<C;G++){const g=G**r;if(g*D<=A||(g*D-A)%C||(g*B-C)%A||g*B===C)continue;const s=(g*D-A)/C;if(ispow(s,r))iiDirect.add(String(g))}
 for(const [M,N] of gaps(A,r)){if(M%d||N%c||M**r>=Z)continue;const g=(M/d)**r;if((g*B-C)%A)continue;iiGap.add(String(g))}
 assert(iiDirect.size===iiGap.size&&[...iiDirect].every(g=>iiGap.has(g)),"certificate II");certII+=iiGap.size}
 if(C===1n||D===1n){unitSplitChecks++;assert(iGap.size===0&&iiGap.size===0,"unit split obstruction")}
 certCases++;return [iGap,iiGap]
 }
 for(const p of [2n,3n])for(const r of [2n,3n])for(let a=1n;a<=7n;a++)for(let b=1n;b<=7n;b++)for(let c=1n;c<=7n;c++)for(let d=1n;d<=7n;d++){
 const fs=[a,b,c,d];if(fs.some((x,i)=>fs.slice(i+1).some(y=>gcd(x,y)!==1n)))continue;
 const A=a**p,B=b**p,C=c**r,D=d**r;if(A*B<=1n||C*D-A*B<=1n)continue;check(A,B,C,D,p,r)
 }
 assert(check(1n,4n,3n,7n,2n,1n)[0].has("1"),"I positive control");controls++;
 assert(check(9n,7n,16n,25n,1n,2n)[1].has("1"),"II positive control");controls++;
 return {status:"PASS",splits,ordinary,gapCases,gapHits,certCases,certI,certII,unitSplitChecks,controls};
}
console.log(JSON.stringify(verify(),null,2));
