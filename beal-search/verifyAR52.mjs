// AR52: exact synthetic finite-log and support checks. All integer products in these fixtures fit safely in JS Number.
const fixtures=[[3,5,7],[3,5,11],[3,5,13],[3,7,11],[3,7,13],[3,7,17],[3,7,19],[5,7,11],[5,7,13],[5,7,17],[5,7,19],[5,7,23],[5,7,29],[5,7,31],[5,11,13],[7,11,17],[3,5,17],[3,5,31]];
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)},mod=(a,m)=>(a%m+m)%m,prime=x=>x>1&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(x))-1)},(_,i)=>i+2).every(d=>x%d);
 const powmod=(a,n,m)=>{let b=1;while(n){if(n%2)b=b*a%m;a=a*a%m;n=Math.floor(n/2)}return b};
 const inv=(a,q)=>powmod(mod(a,q),q-2,q);
 let signatures=0,witnessChecks=0,exceptionChecks=0,defectChecks=0,regularChecks=0,singularChecks=0,largeChecks=0;
 for(let p=3;p<40;p+=2)if(prime(p))for(let r=p+2;r<50;r+=2)if(prime(r))for(let q=r+2;q<p*r;q+=2)if(prime(q)){
  signatures++;const N=p*r,S=i=>i%p===0||i%r===0;
  let m=1;while(m<q&&(S(m)||S(mod(m-q,N))))m++;
  if(m<q)witnessChecks++;else{assert(p===3&&r===5&&q===7,"exception only");assert(S(6)&&!S(14)&&!S(13)&&13>q,"exception witness");exceptionChecks++}
 }
 for(const [p,r,q] of fixtures){
  const N=p*r,S=i=>i%p===0||i%r===0,zero=()=>Array(N).fill(0),one=zero();one[0]=1;
  const mul=(a,b,D,Q)=>{const c=zero();for(let i=0;i<N;i++)if(a[i])for(let j=0;j<N;j++)if(b[j]){const k=i+j;c[k%N]=mod(c[k%N]+a[i]*b[j]*(k>=N?D:1),Q)}return c};
  const shift=(a,k,D,Q)=>{const b=zero();for(let i=0;i<N;i++)b[(i+k)%N]=mod(a[i]*powmod(D,Math.floor((i+k)/N),Q),Q);return b};
  const sub=(a,b,Q)=>a.map((v,i)=>mod(v-b[i],Q));
  const add=(a,b,Q)=>a.map((v,i)=>mod(v+b[i],Q));
  const eq=(a,b)=>a.every((v,i)=>v===b[i]);
  function power(a,n,D,Q){let b=one;while(n){if(n%2)b=mul(b,a,D,Q);a=mul(a,a,D,Q);n=Math.floor(n/2)}return b}
  for(let D=1;D<q;D++)for(const lift of [0,1,q-1]){
   const Q=q*q,DD=D+q*lift,FD=(powmod(DD,q-1,Q)-1)/q,omega=mod(FD*inv(N,q),q);
   const tq=shift(one,q,DD,Q),u=one.slice();u[1]=Q-1;
   const phi=sub(one,tq.map(v=>mod(v*(1-q*omega),Q)),Q);
   const diff=sub(power(u,q,DD,Q),phi,Q);assert(diff.every(v=>v%q===0),"divisibility");
   let expected=shift(one,q,D,q).map(v=>mod(-omega*v,q));
   for(let m=1;m<q;m++)expected=sub(expected,shift(one,m,D,q).map(v=>mod(v*inv(m,q),q)),q);
   assert(eq(diff.map(v=>v/q),expected),"Frobenius polynomial defect");defectChecks++;
  }
  for(let D=1;D<q;D++)for(const a of [0,1,q-1])for(const b of D===1?[a]:[0,1,q-1]){
   let P=zero();P[0]=a;P=sub(P,shift(one,q,D,q).map(v=>mod(v*b,q)),q);
   for(let m=1;m<q;m++)P=sub(P,shift(one,m,D,q).map(v=>mod(v*inv(m,q),q)),q);
   let H=zero();
   if(D===1){assert(mod(P.reduce((x,y)=>x+y,0),q)===0,"singular compatibility");for(let j=1;j<N;j++){const i=j*q%N,prev=(j-1)*q%N;H[i]=mod(P[i]+H[prev],q)}singularChecks++}
   else{let powerP=P;for(let j=0;j<N;j++){H=add(H,powerP,q);powerP=shift(powerP,q,D,q)}const c=inv(1-D,q);H=H.map(v=>mod(v*c,q));regularChecks++}
   assert(eq(sub(H,shift(H,q,D,q),q),P),"quotient equation");
   if(q<N)assert(H.some((v,i)=>v&&!S(i)),"mixed coefficient");
   else largeChecks++;
  }
 }
 return {status:"PASS",signatures,witnessChecks,exceptionChecks,defectChecks,regularChecks,singularChecks,largeChecks};
}
console.log(JSON.stringify(verify(),null,2));
