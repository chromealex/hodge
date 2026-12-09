// HEAT-032: independent exact CM theta replay with line kernels and scalar traces.
function verify(){
 const p=5,n=80,N=2788,f=68,q=41,mod=(a,m=5)=>(a%m+m)%m;
 let checks=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 const F=x=>{let a=new Uint8Array(n);a[0]=mod(x);return a},zero=F(0),one=F(1),eq=(a,b)=>a.every((x,i)=>x===b[i]),is0=a=>a.every(x=>!x);
 const add=(a,b)=>a.map((x,i)=>(x+b[i])%5),sub=(a,b)=>a.map((x,i)=>mod(x-b[i])),sc=(a,k)=>a.map(x=>mod(x*k));
 function mul(a,b){let c=new Int32Array(2*n-1);for(let i=0;i<n;i++)if(a[i])for(let j=0;j<n;j++)if(b[j])c[i+j]+=a[i]*b[j];for(let i=2*n-2;i>=n;i--){let z=c[i]%5;c[i-n+16]+=z;c[i-n]+=3*z}return Uint8Array.from(c.slice(0,n),x=>x%5)}
 function pow(a,k){let r=one;while(k>0n){if(k&1n)r=mul(r,a);k>>=1n;if(k)a=mul(a,a)}return r}
 function frob(a){let c=new Int32Array(5*(n-1)+1);for(let i=0;i<n;i++)c[5*i]=a[i];for(let i=c.length-1;i>=n;i--){let z=c[i]%5;c[i-n+16]+=z;c[i-n]+=3*z}return Uint8Array.from(c.slice(0,n),x=>x%5)}
 const iv=[0,1,3,2,4];function trim(a){while(a.length&&!a[a.length-1])a.pop()}
 function inv(a){ok(!is0(a),"inverse nonzero");let u=Array.from(a),v=Array(n+1).fill(0);v[0]=2;v[16]=4;v[n]=1;trim(u);let s=[1],t=[];while(u.length>1){if(u.length<v.length){[u,v]=[v,u];[s,t]=[t,s]}let k=u.length-v.length,c=u[u.length-1]*iv[v[v.length-1]]%5;for(let j=0;j<v.length;j++)u[k+j]=mod(u[k+j]-c*v[j]);trim(u);while(s.length<t.length+k)s.push(0);for(let j=0;j<t.length;j++)s[k+j]=mod(s[k+j]-c*t[j]);trim(s);ok(u.length>0,"Euclid")}let r=F(0);for(let j=0;j<s.length;j++)r[j]=s[j]*iv[u[0]]%5;return r}
 const z=F(0);z[1]=1;let z1=z;for(let j=1;j<=n;j++){z1=frob(z1);if(j===16||j===40){let d=sub(z1,z);ok(eq(mul(d,inv(d)),one),"irreducibility gcd")}}ok(eq(z1,z),"irreducibility order");
 const neg=A=>A?[A[0],sc(A[1],-1)]:null,cm=A=>A?[sc(A[0],-1),sc(A[1],2)]:null;
 const peq=(A,B)=>!A||!B?A===B:eq(A[0],B[0])&&eq(A[1],B[1]);
 const on=A=>!A||eq(mul(A[1],A[1]),sub(mul(mul(A[0],A[0]),A[0]),A[0]));
 function plus(A,B){if(!A)return B;if(!B)return A;let [x,y]=A,[u,v]=B;if(eq(x,u)&&is0(add(y,v)))return null;let s=eq(x,u)?mul(sub(sc(mul(x,x),3),one),inv(sc(y,2))):mul(sub(v,y),inv(sub(u,x)));let xx=sub(sub(mul(s,s),x),u);return [xx,sub(mul(s,sub(x,xx)),y)]}
 function times(A,k){if(k<0n)return times(neg(A),-k);let r=null;while(k){if(k&1n)r=plus(r,A);k>>=1n;if(k)A=plus(A,A)}return r}
 const gm=(A,a,b)=>plus(times(A,a),times(cm(A),b));
 const Q=5n**80n;
 let state=31;function rnd(){let a=F(0);for(let i=0;i<n;i++){state^=state<<13;state^=state>>>17;state^=state<<5;a[i]=(state>>>0)%5}return a}
 let ns;do{ns=rnd()}while(!eq(pow(ns,(Q-1n)/2n),F(4)));
 let d=Q-1n,s=0;while(d%2n===0n){d/=2n;s++}
 function sqrt(a){if(is0(a))return zero;let c=pow(ns,d),t=pow(a,d),r=pow(a,(d+1n)/2n),ss=s;while(!eq(t,one)){let i=1,w=mul(t,t);while(i<ss&&!eq(w,one)){w=mul(w,w);i++}ok(i<ss,"Tonelli");let b=pow(c,1n<<BigInt(ss-i-1));r=mul(r,b);c=mul(b,b);t=mul(t,c);ss=i}ok(eq(mul(r,r),a),"square root");return r}
 let a=1n,b=0n;for(let j=0;j<n;j++)[a,b]=[-a+2n*b,-2n*a-b];a--;ok(a%BigInt(N)===0n&&b%BigInt(N)===0n,"projection integral");
 let P=null,trial=0;
 for(;trial<100;trial++){let x=rnd(),h=sub(mul(mul(x,x),x),x);if(!is0(h)&&!eq(pow(h,(Q-1n)/2n),one))continue;let T=[x,sqrt(h)];ok(on(T),"point");ok(peq([frob(T[0]),frob(T[1])],gm(T,-1n,-2n)),"Frobenius");let G=gm(T,a/BigInt(N),b/BigInt(N));ok(!times(G,BigInt(N)),"annihilator");if([[1,1],[4,1],[4,-1],[5,4],[5,-4]].every(([u,v])=>gm(G,BigInt(N*u/(u*u+v*v)),BigInt(-N*v/(u*u+v*v))))) {P=G;break}}
 ok(P&&on(P),"CM generator");let Pf=times(P,205n),Pq=times(P,2584n);ok(peq(plus(Pf,Pq),P)&&!times(Pf,68n)&&!times(Pq,41n),"CRT");
 function grid(P,m){let g=Array(m).fill(null);for(let j=1;j<m;j++)g[j]=plus(g[j-1],P);let h=g.map(cm);return Array.from({length:m*m},(_,k)=>plus(g[Math.floor(k/m)],h[k%m]))}
 const gf=grid(Pf,f),gq=grid(Pq,q),gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
 function jac(a,b){a=mod(a,b);let s=1;while(a){while(a%2===0){a/=2;if(b%8===3||b%8===5)s=-s}[a,b]=[b,a];if(a%4===3&&b%4===3)s=-s;a%=b}return b===1?s:0}
 function eps(a,b){let x=a,y=b,u=0;while(!(mod(x,2)===1&&mod(y,2)===0&&mod(x+y,4)===1)){[x,y]=[-y,x];u++;ok(u<4,"primary")}let w=1;for(let j=0;j<u;j++)w=w*3%5;return mod(w*jac(34,a*a+b*b))}
 const log=Array(q).fill(-1);for(let j=0,w=1;j<q-1;j++,w=w*6%q){ok(log[w]===-1,"primitive root");log[w]=j}
 function invq(x){for(let i=1;i<q;i++)if(mod(i*x,q)===1)return i;throw Error("inverse q")}
 const normalize=(a,b)=>a?mod(b*invq(a),q):q;
 const line=l=>l===q?[0,1]:[1,l];
 const bin=l=>{let [a,b]=line(l);return mod(log[mod(a+9*b,q)]-log[mod(a-9*b,q)])};
 const valid=Array.from({length:q+1},(_,l)=>l).filter(l=>{let[a,b]=line(l);return mod(a*a+b*b,q)!==0});
 const fValid=Array.from({length:f*f},(_,i)=>i).filter(i=>{let a=Math.floor(i/f),b=i%f;return gcd(a*a+b*b,f)===1});
 ok(valid.length===40&&fValid.length===2048,"counts");
 const xs=new Map();for(let l of valid){let [a,b]=line(l),X=[];for(let k=1;k<=(q-1)/2;k++){let R=gq[mod(k*a,q)*q+mod(k*b,q)];ok(R,"line point");X.push(R[0])}xs.set(l,X)}
 function kernel(S,l){let ds=xs.get(l).map(x=>sub(S[0],x));let prefix=[one];for(let x of ds){ok(!is0(x),"coprime torsion x");prefix.push(mul(prefix[prefix.length-1],x))}let w=inv(prefix[prefix.length-1]),sum=zero;for(let j=ds.length-1;j>=0;j--){sum=add(sum,mul(w,prefix[j]));w=mul(w,ds[j])}ok(eq(w,one),"batch inverse");return mul(sc(S[1],2),sum)}
 const seen=new Uint8Array(f*f*(q+1)),seeds=Array.from({length:5},()=>zero);
 const mulpi=(a,b,m)=>[mod(-a+2*b,m),mod(-2*a-b,m)];
 const act=(l,u,v)=>{let [a,b]=line(l);return normalize(mod(u*a-v*b,q),mod(v*a+u*b,q))};
 const step=bin(normalize(q-1,q-2));ok(step===1,"step");
 ok(eps(mod(-1,f),mod(-2,f))===1,"epsilon Frobenius");
 let reps=0,count=0;
 for(let idx of fValid)for(let l of valid){if(seen[idx*(q+1)+l])continue;let a=Math.floor(idx/f),b=idx%f,j=bin(l),S=gf[idx];ok(S,"S");let value=sc(kernel(S,l),eps(a,b));seeds[j]=add(seeds[j],value);
 if(reps<4){let [u,v]=line(l),ss=zero;for(let k=1;k<q;k++){let R=gq[mod(k*u,q)*q+mod(k*v,q)];ss=add(ss,mul(sub(R[1],S[1]),inv(sub(R[0],S[0]))))}ok(eq(sc(ss,eps(a,b)),value),"direct slope sum");}
 let x=a,y=b,L=l;
 for(let k=0;k<80;k++){let aa=x,bb=y,LL=L;for(let u=0;u<4;u++){let key=(aa*f+bb)*(q+1)+LL;ok(!seen[key],"free combined orbit");seen[key]=1;count++;[aa,bb]=[mod(-bb,f),aa];LL=act(LL,0,1)}[x,y]=mulpi(x,y,f);L=act(L,-1,-2)}
 ok(x===a&&y===b&&L===l,"orbit closure");reps++;
 }
 ok(count===81920&&reps===256,"pair count");
 const scale=iv[N%5],bins=Array.from({length:5},()=>zero);
 for(let j=0;j<5;j++){let v=seeds[j];for(let k=0;k<80;k++){bins[mod(j+k)]=add(bins[mod(j+k)],sc(v,scale));v=frob(v)}ok(eq(v,seeds[j]),"trace closure")}
 let c0=zero,c1=zero,c2=zero;for(let j=0;j<5;j++){c0=add(c0,bins[j]);c1=add(c1,sc(bins[j],j));c2=add(c2,sc(bins[j],j*(j-1)/2))}
 ok(is0(c0)&&is0(c1)&&!is0(c2),"quadratic actual coefficient");
 const u=F(0);u[16]=2;ok(eq(sub(frob(u),u),one),"Artin Schreier");
 function trace(v){let r=zero;for(let k=0;k<80;k++){r=add(r,v);v=frob(v)}ok(r.slice(1).every(x=>!x),"trace scalar");return r}
 let moments=[];for(let r=0;r<=2;r++){let sum=zero;for(let j=0;j<5;j++)sum=add(sum,trace(mul(pow(add(u,F(j)),BigInt(r)),seeds[j])));moments.push(sc(sum,scale))}
 ok(is0(moments[0])&&is0(moments[1])&&eq(sc(moments[2],3),c2),"trace moment equality");
 const sparse=a=>Array.from(a).flatMap((c,i)=>c?[[i,c]]:[]);
 return {status:"PASS",checks,trial,reps,pairs:count,originalUnits:count*(q-1),kernelRootsPerPair:(q-1)/2,bins:bins.map(sparse),c2:sparse(c2),traceMoments:moments.map(sparse)};
}
console.log(JSON.stringify(verify(),null,2));
