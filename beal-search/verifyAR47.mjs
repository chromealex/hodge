// AR47 exact synthetic regression of Kummer and local inequalities.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const abs=a=>a<0n?-a:a,mod=(a,m)=>(a%m+m)%m;
 function pow(a,e,m){let r=1n;a=mod(a,m);while(e){if(e&1n)r=r*a%m;a=a*a%m;e>>=1n}return r}
 let factorChecks=0,ratioChecks=0,affineChecks=0,residueChecks=0,qLocalChecks=0,shallowChecks=0,wieferichChecks=0,splitChecks=0,rayChecks=0,squarefreeChecks=0,rankChecks=0,ramifiedRankChecks=0;
 function ring(p,C){
 const N=p*(p-1),n=p-1,one=Array(N).fill(0n);one[0]=1n;
 function mono(i,j,k=1n){const a=Array(N).fill(0n);k*=C**BigInt(Math.floor(i/p));i%=p;j=((j%p)+p)%p;if(j===n){for(let h=0;h<n;h++)a[i*n+h]=-k}else a[i*n+j]=k;return a}
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),eq=(a,b)=>a.every((x,i)=>x===b[i]);
 function mul(a,b){let v=Array(N).fill(0n);for(let i=0;i<N;i++)if(a[i])for(let j=0;j<N;j++)if(b[j])v=add(v,mono(Math.floor(i/n)+Math.floor(j/n),i%n+j%n,a[i]*b[j]));return v}
 function auto(a,s,h){let v=Array(N).fill(0n);for(let i=0;i<N;i++)if(a[i])v=add(v,mono(Math.floor(i/n),s*Math.floor(i/n)+h*(i%n),a[i]));return v}
 return {one,mono,add,sub,eq,mul,auto}
 }
 for(const p of [3,5,7])for(const C of [6n,10n,15n,18n,45n]){
 const R=ring(p,C),{one,mono,sub,eq,mul,auto}=R;
 for(const r of [3,5,7,11]){if(r%p===0)continue;const u=mono(r,0);for(const A of [2n,7n,-11n]){
 const xs=Array.from({length:p},(_,j)=>sub(u,mono(0,j,A)));let prod=one;for(const x of xs)prod=mul(prod,x);
 const H=C**BigInt(r)-A**BigInt(p);assert(eq(prod,mono(0,0,H)),"relative norm");factorChecks++;
 assert(eq(sub(xs[1],mul(mono(0,2),xs[p-1])),mul(u,sub(one,mono(0,2)))),"C residue numerator");ratioChecks++;
 assert(eq(sub(xs[1],xs[p-1]),sub(mono(0,p-1,A),mono(0,1,A))),"A residue numerator");ratioChecks++;
 for(let s=0;s<p;s++)for(let h=1;h<p;h++)for(let j=0;j<p;j++){const i=((h*j-s*r)%p+p)%p;assert(eq(auto(xs[j],s,h),mul(mono(0,s*r),xs[i])),"affine action");affineChecks++}
 }}}
 for(const p of [3n,5n,7n,11n])for(const q of [3n,5n,7n,13n])if(p!==q)for(const l of [2n,3n,5n,7n,11n,13n,31n])if(l!==p&&l!==q){
 let f=1n;while(pow(l,f,p)!==1n)f++;const M=l**f-1n;let count=0;for(let i=0n;i<p;i++){const b=i*M/p;if(mod(q*b-2n*M/p,M)===0n)count++}assert(count===1,"relative norm residue uniqueness");residueChecks++;
 }
 for(const p of [3,5,7,11,13])for(const q of [3,5,7,11,13])if(p!==q)for(const e of [1,p])for(let n=1;n<=4*e;n++){
 const a=q*n,b=e+n;assert(a!==b,"threshold impossible");
 const v=Math.min(a,b);for(let i=1;i<q;i++){const vi=e+i*n;assert(vi>=b,"middle terms");if(i>1)assert(vi>b,"strict middle term")}
 assert(n>=Math.max(0,v-e),"loss at most one q");
 if(v*(q-1)<=q*e){assert(v===q*n,"shallow regime");shallowChecks++}qLocalChecks++;
 }
 for(const p of [3n,5n,7n,11n,13n])for(let C=2n;C<80n;C++)if(C%p!==0n){
 const P=p*p,F=(pow(C,p-1n,P)-1n)/p;for(const r of [1n,2n,3n,5n,7n,p+1n])if(r%p!==0n){assert((pow(C,r*(p-1n),P)===1n)===(F===0n),"Wieferich necessity");wieferichChecks++}
 if(F===0n){let hits=0;for(let j=0n;j<p;j++)if(pow(C+p*j,p,p**3n)===C%p**3n)hits++;assert(hits===1,"Hensel initial digit");splitChecks++}
 }
 for(const q of [3,5,7,11,13,17,19])for(let e=1;e<=200;e++){assert(2*e*(q-1)>q*e,"logarithmic root depth");rayChecks++}
 for(const q of [5n,7n,11n,13n,17n,19n,23n,29n,31n]){assert(q**(q-2n)>2n**(q+1n),"squarefree bound");for(const p of [3n,5n,7n,11n])if(p<q){for(const C of [q,2n*q,3n*q,5n*q])if(C%(q*q)!==0n){const r=2n*p+1n, M=C**r/q**p;assert(M**q>=2n**(p*(q+1n))*C**r,"integer sufficient criterion");squarefreeChecks++}}}
 function rank(rows,q,p){const a=rows.map(v=>v.slice());let k=0;for(let j=0;j<p&&k<a.length;j++){let i=k;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[k]]=[a[k],a[i]];let t=1;while(mod(t*a[k][j],q)!==1)t++;a[k]=a[k].map(x=>mod(x*t,q));for(let l=k+1;l<a.length;l++){const x=a[l][j];a[l]=a[l].map((y,h)=>mod(y-x*a[k][h],q));}k++}return k}
 for(const [p,q] of [[3,5],[5,3],[7,3],[7,5],[11,3],[13,5]]){
 const rows=[];for(let h=1;h<p;h++)for(let s=0;s<p;s++){let v=Array(p).fill(0);v[(h+s)%p]=1;v[mod(s-h,p)]=q-1;rows.push(v)}assert(rank(rows,q,p)===p-1,"ratio module span");rankChecks++;
 for(let r=1;r<p;r++){const mat=[];for(let j=1;j<p;j++){const v=Array.from({length:p},(_,i)=>mod((1-(i*r%p===j?p:0))-(1-(i*r%p===0?p:0)),q));mat.push(v)}assert(rank(mat,q,p)===p-1,"ramified valuation injection");ramifiedRankChecks++}
 }
 return {status:"PASS",factorChecks,ratioChecks,affineChecks,residueChecks,qLocalChecks,shallowChecks,wieferichChecks,splitChecks,rayChecks,squarefreeChecks,rankChecks,ramifiedRankChecks};
}
console.log(JSON.stringify(verify(),null,2));
