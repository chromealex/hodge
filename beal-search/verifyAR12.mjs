// AR12 exact bounded integer regression; no actual Beal solutions asserted.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function rad(n){let out=1n;for(let p=2n;p*p<=n;p+=(p===2n?1n:2n)){if(n%p===0n){out*=p;while(n%p===0n)n/=p}}return out*n}
 function root(n,e){let lo=0n,hi=1n;while(hi**e<=n)hi*=2n;while(hi-lo>1n){const m=(hi+lo)/2n;if(m**e<=n)lo=m;else hi=m}return lo}
 function residues(lo,hi,a,m){let out=[];for(let n=lo+(a-lo%m+m)%m;n<=hi;n+=m)out.push(n);return out}
 let localFactors=0,residueTriples=0,boxChecks=0,accepted=0,near=0,radical=0;
 for(const p of [2,3,5,7]){let good=0;const m=p*p;for(let a=0;a<m;a++)for(let b=0;b<m;b++)for(let c=0;c<m;c++){if(a===0||b===0||c===0)continue;if(Number(a%p===0)+Number(b%p===0)+Number(c%p===0)>1)continue;good++}assert(good===(m-p)**3+3*(p-1)*(m-p)**2,"lambda");localFactors++;residueTriples+=m**3}
 for(let k=0;k<24;k++){const a=40+7*k,b=69+5*k,c=95+3*k;const lists=[Array.from({length:12},(_,i)=>BigInt(a+i)),Array.from({length:14},(_,i)=>BigInt(b+i)),Array.from({length:16},(_,i)=>BigInt(c+i))];let direct=0,byPrime=0;
 for(const x of lists[0])for(const y of lists[1])for(const z of lists[2]){if(rad(x)===x&&rad(y)===y&&rad(z)===z&&gcd(x,y)===1n&&gcd(x,z)===1n&&gcd(y,z)===1n)direct++;let ok=true;for(let p=2n;p<=BigInt(Math.max(a+11,b+13,c+15));p++){if(rad(p)!==p||p===1n)continue; // Testing all squarefree divisors is redundant but equivalent.
 if(x%(p*p)===0n||y%(p*p)===0n||z%(p*p)===0n||Number(x%p===0n)+Number(y%p===0n)+Number(z%p===0n)>1){ok=false;break}}
 if(ok)byPrime++}
 assert(direct===byPrime,"box sieve");boxChecks++;accepted+=direct}
 // Explicit fixed local data mod 8 and fresh prime 5: A=2 mod8, B=C=1 mod8,
 // A=B=C=1 mod5. Strip f=(2,1,1); all cofactors units mod40.
 for(const es of [[3n,3n,3n],[3n,4n,5n],[5n,3n,7n]])for(const H of [10n**15n,10n**18n,10n**21n]){
 const [p,q,r]=es,lo=[root(H/3n,p)/2n,root(2n*H/3n,q),root(H,r)],width=160n;
 const u=residues(lo[0],lo[0]+width,13n,40n).filter(n=>rad(n)===n);
 const v=residues(lo[1],lo[1]+width,1n,40n).filter(n=>rad(n)===n);
 const w=residues(lo[2],lo[2]+width,1n,40n).filter(n=>rad(n)===n);
 for(const a of u)for(const b of v)for(const c of w){if(gcd(a,b)!==1n||gcd(a,c)!==1n||gcd(b,c)!==1n)continue;
 const A=2n*a,B=b,C=c,X=A**p,Y=B**q,Z=C**r,D=X+Y-Z;
 assert(D%8n===0n&&(D%5n+5n)%5n===1n&&D!==0n,"local and defect");near++;
 // Exact power-wise error bound from interval endpoints, no floating roots.
 const abs=n=>n<0n?-n:n;
 const bound=abs((2n*lo[0])**p-H/3n)+abs((2n*(lo[0]+width))**p-H/3n)+abs(lo[1]**q-2n*H/3n)+abs((lo[1]+width)**q-2n*H/3n)+abs(lo[2]**r-H)+abs((lo[2]+width)**r-H)+2n;
 assert(abs(D)<=bound,"absolute error");
 assert(rad(A)*rad(B)*rad(C)===A*B*C,"exact radical saturation");radical++;
 }}
 assert(near>0&&accepted>0,"positive fixtures");
 return {status:"PASS",localFactors,residueTriples,boxChecks,accepted,near,radical};
}
console.log(JSON.stringify(verify(),null,2));
