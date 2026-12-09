// AR30 exact BigInt regression.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const mod=(a,m)=>(a%m+m)%m;
 function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
 function eg(a,b){if(!b)return [a,1n,0n];const [g,x,y]=eg(b,a%b);return [g,y,x-a/b*y]}
 function inv(a,m){const [g,x]=eg(mod(a,m),m);assert(g===1n,"inverse");return mod(x,m)}
 function crt(cs){let a=0n,m=1n;for(const [b,n] of cs){a+=m*mod((b-a)*inv(m,n),n);m*=n;a=mod(a,m)}return [a,m]}
 function val(n,p){if(n<0n)n=-n;assert(n>0n,"nonzero");let e=0n;while(n%p===0n){n/=p;e++}return e}
 function prime(n){if(n<2n)return false;for(let p=2n;p*p<=n;p++)if(n%p===0n)return false;return true}
 function root(n,e){let a=0n,b=1n;while(b**e<=n)b*=2n;while(b-a>1n){const m=(a+b)/2n;if(m**e<=n)a=m;else b=m}return a}
 let triples=0,local=0,defects=0,leastPremises=0,plateaus=0,ramified=0,three=0,exceptional=0;
 for(const [p,q] of [[3n,5n],[5n,7n],[3n,9n]])for(const s of [1n,3n,7n])for(const t of [1n,3n,5n]){
 const l0=17n,lx=19n,ly=23n,d=29n,L=p*q/gcd(p,q);
 let count=0;
 for(let n=3n;n<10000n&&count<4;n+=2n){
 if((n+2n)%L||!prime(n))continue;
 const r=n+2n,H=2n**r,T=2n**(r/p);
 const jy=inv(-p*T**(p-1n),ly),jd=inv(-p*T**(p-1n),d);
 const [a,M]=crt([[1n,8n],[l0,l0*l0],[lx**s,lx**(s+1n)],[T+jy*ly**(q*t),ly**(q*t+1n)],[T+jd*d,d*d]]);
 const lo=root(H/3n,p)+1n,A=lo+mod(a-lo,M),X=A**p,Y=H-X;
 if(3n*X<=H||3n*X>=2n*H||Y<=1n)continue;
 assert(gcd(X,Y)===1n&&X%8n===1n&&Y%8n===7n&&X+Y===H,"primitive balance");
 assert(val(X,l0)===p&&val(X,lx)===p*s&&val(Y,ly)===q*t,"assigned valuations");
 assert((Y/ly**(q*t))%ly===1n&&(Y-H)%lx===0n&&(Y-H)%l0===0n,"local roots");
 assert(val(Y,d)===1n,"nonpower defect");defects++;
 assert(prime(r-2n)&&p%2n===1n&&q%2n===1n&&p%2n===1n&&l0>16n&&Y%8n===7n,"least premises");leastPremises++;
 for(const e of [p,p*s,q*t]){assert(e%2n===1n&&(e-1n)/2n>=1n,"ramified plateau length");plateaus++}
 triples++;local+=4;count++;
 }
 assert(count===4,"four positive fixtures");
 }
 // Small known generators from ordinary dyadic sums. Use full quadratic integer powers, not the Lucas valuation formula, to check it.
 function mul(a,b,D){const z=a[0]*b[0]-D*a[1]*b[1],w=a[0]*b[1]+a[1]*b[0];assert(z%2n===0n&&w%2n===0n,"integral");return [z/2n,w/2n]}
 function pow(a,n,D){let x=[2n,0n];while(n){if(n&1n)x=mul(x,a,D);a=mul(a,a,D);n>>=1n}return x}
 for(let r=3n;r<=9n;r++)for(let X=3n;2n*X<2n**r;X+=2n){
 const Y=2n**r-X,z=(Y-X)/2n;let N=X*Y,D=1n,w=1n,ps=[];
 for(let l=3n;l*l<=N;l+=2n){if(N%l)continue;let e=0n;while(N%l===0n){N/=l;e++}if(e%2n){D*=l;ps.push(l)}w*=l**(e/2n)}
 if(N>1n){D*=N;ps.push(N)}
 assert(z*z+D*w*w===4n*2n**(2n*(r-2n)),"seed norm");
 for(const l of ps){const h=val(w,l);for(const j of [1n,2n,3n,5n,7n,9n,l,2n*l]){
 const a=val(pow([z,w],j,D)[1],l);
 if(l>=5n||h>0n){assert(a===h+val(j,l),"ramified valuation");ramified++}
 else{const b=val(pow([z,w],3n,D)[1],3n);assert(a===(j%3n===0n?b+val(j,3n)-1n:0n),"3 exception formula");three++;if(b>1n)exceptional++}
 }}
 }
 assert(triples>0&&ramified>0&&three>0&&exceptional>0,"coverage");
 return {status:"PASS",triples,local,defects,leastPremises,plateaus,ramified,three,exceptional};
}
console.log(JSON.stringify(verify(),null,2));
