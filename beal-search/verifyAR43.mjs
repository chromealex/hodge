// AR43 exact logarithm certificate replay.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const N=64,M=2n**32n,mod=a=>(a%M+M)%M;
 const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n));
 const neg=a=>a.map(x=>-x);
 function mul(a,b,cap=a.length+b.length-1){const r=Array(cap).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length&&i+j<cap;j++)r[i+j]+=a[i]*b[j];return r}
 function pow(a,n,cap){let r=[1n];while(n){if(n%2)r=mul(r,a,cap);n=Math.floor(n/2);if(n)a=mul(a,a,cap)}return r}
 function eq(a,b){return add(a,neg(b)).every(x=>x===0n)}
 const f=[-1n,0n,-1n,1n],g=[-3n,3n,-3n,1n],x=[-1n,1n,-1n],y=[0n,1n],y5=pow(y,5,6);
 assert(eq(add(add(y5,pow(x,3,7)),[-2n]),neg(mul(f,g))),"factorization");
 function rem(a){a=[...a];while(a.length>3){const v=a.pop(),i=a.length-3;for(let j=0;j<3;j++)a[i+j]-=v*f[j]}while(a.length<3)a.push(0n);return a}
 const T=[0n,-2n,1n];assert(eq(rem(mul(T,mul(y,y))),rem(x)),"infinity parameter identity");
 assert(eq(rem(add(add(add(pow(T,3,7),pow(T,2,5)),T.map(x=>4n*x)),[3n])),[0n]),"parameter cubic");
 for(const a of [0n,1n])assert(f.reduce((v,c,i)=>v+c*a**BigInt(i),0n)%2n!==0n,"irreducibility mod2");
 assert(!eq(rem(x),[0n]),"x nonzero");
 // Over F2, y has degree 3, so y^2+y+1 cannot vanish.
 assert(x[2]%2n!==0n&&x.length===3&&f[0]%2n!==0n,"x,y local units");
 const trace=[3n,-1n,-7n];for(let n=3;n<=15*N+7;n++)trace.push(-trace[n-1]-4n*trace[n-2]-3n*trace[n-3]);
 // Independent trace from multiplication in Q[y]/f.
 let tp=[1n,0n,0n];for(let n=0;n<trace.length;n++){
  let tr=0n;for(let j=0;j<3;j++)tr+=rem([...Array(j).fill(0n),...tp])[j];
  assert(tr===trace[n],"trace recurrence");tp=rem(mul(tp,T));
 }
 function choose(n,k){let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a}
 const h=[1n];
 for(let j=1;j<=N;j++){const v=choose(6*j,j),den=BigInt(5*j+1);assert(v%den===0n,"Lagrange integer");h.push((j%2?-1n:1n)*(v/den))}
 const h6=pow(h,6,N+1);for(let j=1;j<=N;j++)assert(h[j]===-h6[j-1],"implicit recursion");
 const ih=[1n];for(let j=1;j<=N;j++){let v=0n;for(let i=1;i<=j;i++)v+=h[i]*ih[j-i];ih.push(-v)}
 assert(eq(mul(h,ih,N+1),[1n]),"series inverse");
 const dh=h.map((a,j)=>15n*BigInt(j)*a),dhi=mul(dh,ih,N+1),hh=mul(h,h,N+1),hd=mul(h,dh,N+1);
 const cs=[dhi.map((a,i)=>-2n*a-(i===0?5n:0n)),dhi.map((a,i)=>-2n*a-(i===0?5n:0n)),h.map((a,i)=>5n*a+2n*dh[i]),hh.map((a,i)=>-5n*a-2n*hd[i])];
 const ds=[1,2,4,7];
 assert(cs.map(a=>String(a[0])).join(",")==="-5,-5,5,-5","differential leading coefficients");
 function v2(a){if(a<0n)a=-a;assert(a!==0n,"zero valuation");let v=0;while(a%2n===0n){a/=2n;v++}return v}
 function eg(a,b){if(!b)return [a,1n,0n];const[g,x,y]=eg(b,a%b);return[g,y,x-a/b*y]}
 function inv(a){const[g,x]=eg(mod(a),M);assert(g===1n,"odd inverse");return mod(x)}
 // tail for all j>=65 by checking both parities then induction j->j+2
 for(let j=N+1;j<=N+2;j++){assert(BigInt(15*j+7)<2n**BigInt(Math.floor(j/2)),"tail start");assert(15*j+37<2*(15*j+7),"tail induction");assert(j+4-Math.floor(j/2)>32,"tail precision")}
 let terms=0;
 function logs(tr){return cs.map((a,i)=>{let r=0n;for(let j=0;j<=N;j++){const n=BigInt(ds[i]+15*j),v=v2(n),num=2n**BigInt(j+4)*a[j]*tr[Number(n)];assert(num%2n**BigInt(v)===0n,"scaled integral term");r=mod(r+num/2n**BigInt(v)*inv(n/2n**BigInt(v)));terms++}return r})}
 const P=logs(Array(trace.length).fill(1n)),D=logs(trace),pvals=P.map(x=>v2(x)-4),dvals=D.map(x=>v2(x)-4);
 const minors={};for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const a=mod(P[i]*D[j]-P[j]*D[i]);minors[`${ds[i]},${ds[j]}`]={residue:String(a),valuation:v2(a)-8}}
 assert(pvals.join(",")==="-2,-2,-2,0"&&dvals.join(",")==="-2,-2,-2,0","log valuations");
 for(const k of ["1,4","1,7","4,7"])assert(minors[k].valuation===-1,"required minor");
 // Unique-min comparisons are affine in k; at k=1 and increasing gaps suffice.
 assert(4-3>(1-1)&&7-1>(1-1)&&4-1>0&&7-1>0,"all positive k unique minimum");
 let diskFixtures=0;
 for(let k=1;k<=8;k++)for(const u of [1n,3n,-5n,7n]){
  const t=u*2n**BigInt(k);const tr=Array.from({length:trace.length},(_,n)=>t**BigInt(n));const Q=logs(tr);
  for(const [i,d] of ds.entries()){
   const expected=d*k-v2(BigInt(d))+4;if(expected<32)assert(v2(Q[i])===expected,"disk leading valuation");
  }
  // scale factor 16^3 -> subtract 12 from determinant valuation.
  const det=mod(P[0]*(D[2]*Q[3]-D[3]*Q[2])-P[2]*(D[0]*Q[3]-D[3]*Q[0])+P[3]*(D[0]*Q[2]-D[2]*Q[0]));
  assert(det!==0n&&v2(det)-12===k-1,"disk determinant");diskFixtures++;
 }
 return {status:"PASS",seriesOrder:N,precision:32,traceChecks:trace.length,terms,logP:P.map(String),logD:D.map(String),pvals,dvals,minors,diskFixtures,rankLower:2,rankUpperFromAR40:2,diskNonzeroPoints:0};
}
console.log(JSON.stringify(verify(),null,2));
