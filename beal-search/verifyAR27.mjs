// AR27 exact bounded BigInt regression; ordinary conics only.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
 function sqrt(n){let a=0n,b=1n;while(b*b<=n)b*=2n;while(b-a>1n){const m=(a+b)/2n;if(m*m<=n)a=m;else b=m}return a}
 function factors(n){let f=[];for(let p=2n;p*p<=n;p++){let e=0n;while(n%p===0n){n/=p;e++}if(e)f.push([p,e])}if(n>1n)f.push([n,1n]);return f}
 function squarefree(n){return factors(n).every(([p,e])=>e===1n)}
 function squarePart(n){let a=1n,x=1n;for(const [p,e] of factors(n)){if(e%2n)a*=p;x*=p**(e/2n)}return [a,x]}
 function classNumber(D){let h=0n;for(let a=1n;3n*a*a<=D;a++)for(let b=-a;b<=a;b++){if((b*b+D)%(4n*a))continue;const c=(b*b+D)/(4n*a);if(c<a||gcd(gcd(a,b),c)!==1n)continue;if((b===-a||a===c)&&b<0n)continue;h++}return h}
 function norm(D,m){const T=4n*2n**m;for(let w=1n;D*w*w<T;w+=2n){const z2=T-D*w*w,z=sqrt(z2);if(z%2n&&z*z===z2)return [z,w]}return null}
 let fields=0,even=0,odd=0,normSearches=0,ramifiedBounds=0,reconstructed=0,conicPairs=0,nonleast=0,covered=0,bealCandidates=0;
 for(let D=7n;D<=511n;D+=8n){
 if(!squarefree(D))continue;const h=classNumber(D),t=BigInt(factors(D).length);assert(h>0n,"class number");
 let m=0n,seed=null;for(let j=1n;j<=h;j++){if(h%j)continue;normSearches++;const v=norm(D,j);if(v){m=j;seed=v;break}}
 assert(m>0n&&h%m===0n,"order found");fields++;
 let a0=0n,b0=0n,r0=0n,X0=0n,Y0=0n;
 if(m%2n===0n){even++;assert(t>=2n,"nontrivial ramified class");const [z,w]=seed,L=2n**(m/2n+1n);
 X0=L-z;Y0=L+z;const [a,x]=squarePart(X0),[b,y]=squarePart(Y0);
 assert(a>1n&&b>1n&&a*b===D&&gcd(X0,Y0)===1n&&x*y===w,"partition reconstruction");
 a0=a;b0=b;r0=m/2n+2n;assert(X0+Y0===2n**r0,"least sum");assert(h%(2n**(t-1n)*(r0-2n))===0n,"strengthened class divisibility");ramifiedBounds++;reconstructed++;
 if(factors(X0).reduce((a,[p,e])=>gcd(a,e),0n)>=3n&&factors(Y0).reduce((a,[p,e])=>gcd(a,e),0n)>=3n)bealCandidates++;
 }else odd++;
 let sawLeast=false;
 for(let a=3n;a*a<=D;a+=2n){if(D%a)continue;const b=D/a;if(b<=1n)continue;
 for(let r=3n;r<=14n;r++){const H=2n**r;for(let x=1n;a*x*x<H;x+=2n){const R=H-a*x*x;if(R%b)continue;const y=sqrt(R/b);if(y%2n===0n||y*y!==R/b)continue;
 assert(m%2n===0n&&((a===a0&&b===b0)||(a===b0&&b===a0)),"unique partition");
 assert(r>=r0&&(r-2n)%(m/2n)===0n&&((r-2n)/(m/2n))%2n===1n,"odd multiplier");
 if(r===r0){assert((a*x*x===X0&&b*y*y===Y0)||(a*x*x===Y0&&b*y*y===X0),"unique least pair");sawLeast=true}else nonleast++;
 conicPairs++;
 }}
 }
 if(m%2n===0n&&r0<=14n){assert(sawLeast,"independent least witness");covered++}
 }
 assert(even>0&&odd>0&&conicPairs>0&&nonleast>0&&bealCandidates===0,"coverage / bounded absence");
 return {status:"PASS",fields,even,odd,normSearches,ramifiedBounds,reconstructed,conicPairs,nonleast,covered,bealCandidates};
}
console.log(JSON.stringify(verify(),null,2));
