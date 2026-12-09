// Actual first Kolyvagin derivative of Weber norm units, p=3, auxiliary Gaussian prime (11).
function verify(){
 const p=3n,N=2244,B=BigInt,mod=(x,m)=>(x%m+m)%m,ck=(v,s)=>{if(!v)throw Error(s)};
 const prime=n=>{if(n<2n)return false;for(let i=2n;i*i<=n;i+=i===2n?1n:2n)if(n%i===0n)return false;return true};
 const gm=([a,b],[c,d],q)=>[mod(a*c-b*d,q),mod(a*d+b*c,q)];
 const key=([a,b])=>a+":"+b;
 function table(q){let d=Number(q*q-1n);for(let a=0n;a<q;a++)for(let b=0n;b<q;b++){if(!a&&!b)continue;let w=[1n,0n],m=new Map();for(let j=0;j<d;j++){m.set(key(w),j);w=gm(w,[a,b],q)}if(m.size===d)return {z:[a,b],m}}throw Error("primitive")}
 const t3=table(3n),t11=table(11n),md=(a,b)=>(a%b+b)%b,gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
 function jac(a,n){a=md(a,n);let s=1;while(a){while(a%2===0){a/=2;if(n%8===3||n%8===5)s=-s}[a,n]=[n,a];if(a%4===3&&n%4===3)s=-s;a%=n}return n===1?s:0}
 ck(prime(11n)&&11%4===3&&(121-1)%3===0&&(121-1)%9!==0,"auxiliary q");
 ck(jac(34,121)===1&&md(-11,3)===1,"auxiliary splits in L");
 ck(t11.m.get("0:1")%3===0,"Gaussian units trivial in cubic ray quotient");
 const reps=[];
 for(let a=0;a<68;a++)for(let b=0;b<68;b++){
 if(gcd(a*a+b*b,68)!==1||a*68+b!==Math.min(...[[a,b],[md(-b,68),a],[md(-a,68),md(-b,68)],[b,md(-a,68)]].map(([x,y])=>x*68+y)))continue;
 let x=a,y=b,u=0;while(!(md(x,2)===1&&md(y,2)===0&&md(x+y,4)===1)){[x,y]=[-y,x];u++}
 let rot=[1n,0n];for(let j=0;j<u;j++)rot=gm(rot,[0n,1n],3n);
 for(let k=0;k<3;k++)for(let j=0;j<3;j++){let A=a+68*k,Bb=b+68*j;if(A%3===0&&Bb%3===0)continue;
 let v=gm(rot,[B(A%3),B(Bb%3)],3n).map(w=>mod(w*B(jac(34,A*A+Bb*Bb)),3n));let e=t3.m.get(key(v));ck(e!==undefined,"char");reps.push([A,Bb,e]);}
 }
 ck(reps.length===4096,"base reps");
 const l=80568577n,ii=80559601n,Q=[791047n,79295651n],f=x=>mod(x,l);
 ck(prime(l)&&(l-1n)%3n===0n&&f(ii*ii)===l-1n&&f(Q[1]**2n-Q[0]**3n+Q[0])===0n,"residue witness");
 function pow(a,k){let r=1n;a=f(a);while(k){if(k%2n)r=f(r*a);a=f(a*a);k/=2n}return r}
 const inv=x=>{ck(f(x)!==0n,"inverse");return pow(x,l-2n)};
 function add(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[X,Y]=Q;if(x===X&&f(y+Y)===0n)return null;let t=x===X?f((3n*x*x-1n)*inv(2n*y)):f((Y-y)*inv(X-x));let u=f(t*t-x-X);return [u,f(t*(x-u)-y)]}
 function mul(k,P){if(k<0)return mul(-k,P?[P[0],f(-P[1])]:null);let R=null;while(k){if(k%2n)R=add(R,P);P=add(P,P);k/=2n}return R}
 function cm(a,b,Q){return add(mul(a,Q),mul(b,Q?[f(-Q[0]),f(ii*Q[1])]:null))}
 const NN=B(N),divs=[[NN/2n,-NN/2n],[NN*4n/17n,-NN/17n],[NN*4n/17n,NN/17n],[NN/3n,0n],[NN/11n,0n]];
 ck(mul(NN,Q)===null&&divs.every(([a,b])=>cm(a,b,Q)!==null),"primitive Gaussian point");
 let U=[null],V=[null],iQ=[f(-Q[0]),f(ii*Q[1])];for(let j=1;j<N;j++){U.push(add(U[j-1],Q));V.push(add(V[j-1],iQ))}
 const W=Array(24).fill(1n),counts=Array(24).fill(0);
 let directChecks=0;
 for(let [a,b,e] of reps){
  const block=[],prefix=[1n];
  for(let k=0;k<11;k++)for(let j=0;j<11;j++){let A=a+204*k,Bb=b+204*j;if(A%11===0&&Bb%11===0)continue;
   let t=t11.m.get(key([B(A%11),B(Bb%11)]))%3,idx=e*3+t,X=U[A],Y=V[Bb];counts[idx]++;
   if(!X||!Y){let xx=(X||Y)[0];ck(xx!==0n,"zero x");W[idx]=f(W[idx]*xx*xx);continue}
   let den=f(Y[0]-X[0]);ck(den!==0n,"den");block.push([X,Y,den,idx]);prefix.push(f(prefix.at(-1)*den));
  }
  let tail=inv(prefix.at(-1));for(let j=block.length-1;j>=0;j--){let [X,Y,den,idx]=block[j],di=f(tail*prefix[j]);tail=f(tail*den);ck(f(di*den)===1n,"batch inverse");let s=f((Y[1]-X[1])*di),xx=f(s*s-X[0]-Y[0]);ck(xx!==0n,"zero Weber");if(j===0){ck(add(X,Y)[0]===xx,"direct addition");directChecks++}W[idx]=f(W[idx]*xx*xx)}
 }
 ck(counts.every(x=>x===20480),"coset counts");
 let h=1n;for(let j=2n;h===1n;j++)h=pow(j,(l-1n)/3n);
 ck(pow(h,3n)===1n&&h!==1n,"cubic residue generator");
 function dl(v){let x=pow(v,(l-1n)/3n);return x===1n?0n:x===h?1n:x===f(h*h)?2n:(()=>{throw Error("log")})()}
 let r=Array.from({length:8},(_,e)=>{let x=1n;for(let t=1;t<3;t++){let y=f(W[e*3+t]*inv(W[((e+4)%8)*3+t]));x=f(x*(t===1?y:y*y))}return dl(x)});
 ck(r.every((v,j)=>(v+r[(j+4)%8])%3n===0n),"minus");
 function four(root){let w=[1n,0n],sum=[0n,0n];for(let j=0;j<8;j++){for(let k=0;k<2;k++)sum[k]=mod(sum[k]+r[j]*w[k],3n);w=gm(w,root,3n)}return sum}
 let z=t3.z,zinv=[1n,0n];for(let k=0;k<7;k++)zinv=gm(zinv,z,3n);
 let direct=four(z),inverse=four(zinv);
 ck(direct.some(x=>x!==0n)&&inverse.some(x=>x!==0n),"nonzero in both conventions");
 return {status:"PASS_EXPLICIT_FIRST_DERIVATIVE",p:3,q:11,ell:String(l),i:String(ii),Q:Q.map(String),z:z.map(String),z11:t11.z.map(String),cosets:counts,rayClasses:counts.reduce((a,b)=>a+b,0),directAdditionChecks:directChecks,logGenerator:String(h),logs:r.map(String),direct:direct.map(String),inverse:inverse.map(String)};
}
console.log(JSON.stringify(verify(),null,2));
