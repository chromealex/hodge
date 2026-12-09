// AR32 exact bounded regression and branch resolution.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)},abs=x=>x<0n?-x:x;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
 function val(n,p){n=abs(n);assert(n>0n,"nonzero");let h=0n;while(n%p===0n){n/=p;h++}return h}
 function frac(a,b){let g=gcd(a,b);return[a/g,b/g]}
 function pmul(a,b){let z=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)z[i+j]+=a[i]*b[j];return z}
 function ppow(a,n){let z=[1n];while(n){if(n&1n)z=pmul(z,a);n>>=1n;if(n)a=pmul(a,a)}return z}
 function root(n,e){if(n<2n)return n;let hi=1n<<BigInt(Math.ceil(n.toString(2).length/Number(e))),lo=0n;while(hi-lo>1n){let m=(hi+lo)/2n;if(m**e<=n)lo=m;else hi=m}return lo}
 function peval(a,U,V,p,q){let t=0n;for(let i=0;i<a.length;i++)t+=a[i]*U**BigInt(i)*V**(p-q*BigInt(i));return t}
 const labels=[3n,5n,7n,11n,13n];let factors=0,ramified=0,unramified=0,smallExclusion=0,pairs=0,coefficients=0,formalChecks=0,modular=0,bounded=0,hits=0,maxS=0,rootNumeratorChecks=0;
 for(const p of labels)for(let s=2n;s<=7n;s++){let U=2n**s;for(let A=3n;A<U;A+=2n){let d=U-A,Q=(U**p-A**p)/d;assert(gcd(d,Q)===gcd(d,p)&&Q>p,"factor split");assert((Q%p===0n)===(d%p===0n),"ramification");if(d%p===0n){assert(val(Q,p)===1n,"LTE");ramified++}else unramified++;factors++}}
 for(const p of labels)for(const q of labels){
 if(p===q)continue;
 if(p<q){for(let s=2n;s<=12n;s++){const U=2n**s;for(let V=1n;V**q<U-1n;V+=2n){let d=V**q,F=U**p-(U-d)**p;assert(F%U===V**(p*q)%U&&F>V**(p*q)&&F<U**q,"small exponent contradiction ingredients");smallExclusion++}}continue}
 const d0=Number(p/q),k=d0+1;let a=1n,b=1n,C=1n,cs=[[a,b]];
 for(let i=1n;i<=BigInt(d0);i++){[a,b]=frac(-a*(p-q*(i-1n)),b*q*i);assert(b%2n===1n,"odd denominator");C=C/gcd(C,b)*b;cs.push([a,b]);coefficients++}
 const P=cs.map(([a,b])=>a*(C/b)),S=C+P.reduce((a,b)=>a+abs(b),0n),Cq=C**q,T=ppow([1n,-1n],p),Pq=ppow(P,q);
 for(let i=0;i<k;i++){assert((Pq[i]||0n)===Cq*T[i],"formal root");formalChecks++}
 const F=[...T];F[Number(p)]+=1n;
 const G=Array(Math.max(F.length,Pq.length)).fill(0n).map((_,i)=>Cq*(F[i]||0n)-(Pq[i]||0n));
 const j=G.findIndex(x=>x!==0n);assert(j>=k,"nonzero polynomial and vanishing prefix");const numeratorCap=2n**val(G[j],2n),sizeCap=S**q,W=sizeCap>numeratorCap?sizeCap:numeratorCap,lim=W.toString(2).length-1;maxS=Math.max(maxS,lim);pairs++;
 for(const U of [16n,64n,1024n,2n**BigInt(lim+1)])for(const V of [1n,3n,5n]){if(V**q>=U-1n)continue;const J=peval(P,U,V,p,q),Bq=U**p-(U-V**q)**p;assert((J**q-Cq*Bq)%(U**BigInt(k))===0n,"variable gap congruence");modular++}
 for(let s=2;s<=lim;s++){const U=2n**BigInt(s);for(let V=1n;V**q<U-1n;V+=2n){const A=U-V**q,Fval=U**p-A**p,B=root(Fval,q);assert(B**q<=Fval&&(B+1n)**q>Fval,"integer root");bounded++;if(B**q===Fval&&B%p!==0n)hits++}}
 // Verify the exact numerator obstruction on the first dyadic U beyond bound, without enumerating V.
 const U=2n**BigInt(lim+1);assert(G[j]%U!==0n&&U**(BigInt(k)*q-p)>S**q,"large U exclusion");rootNumeratorChecks++;
 }
 assert(hits===0&&ramified>0&&unramified>0,"bounded unramified branch / coverage");
 return {status:"PASS",factors,ramified,unramified,smallExclusion,pairs,coefficients,formalChecks,modular,bounded,hits,maxS,rootNumeratorChecks};
}
console.log(JSON.stringify(verify(),null,2));
