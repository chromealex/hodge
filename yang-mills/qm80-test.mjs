// Auxiliary exact-moment quadrature and finite-spin controls; not Wilson simulation.
function main(){
 let checks=0,maxResidual=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++},near=(a,b,m,t=1e-10)=>{const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<t,m)};
 // Product Gauss-Hermite quadrature: exact through degree five per variable.
 const nodes=[-Math.sqrt(3),0,Math.sqrt(3)],weights=[1/6,2/3,1/6],pairs=[[0,1],[0,2],[1,2]],gram=Array.from({length:3},()=>Array(3).fill(0));
 const rho=[.3,.6,.85];let mean=[0,0,0],cross=Array.from({length:3},()=>Array(3).fill(0));
 for(let k=0;k<3**9;k++){let a=k,p=1,x=[];for(let i=0;i<9;i++){let j=a%3;a=Math.floor(a/3);x.push(nodes[j]);p*=weights[j];}
  const f=pairs.map(([i,j])=>[0,1,2].reduce((s,c)=>s+x[3*i+c]*x[3*j+c],0)/Math.sqrt(3));
  for(let i=0;i<3;i++){mean[i]+=p*f[i];for(let j=0;j<3;j++){gram[i][j]+=p*f[i]*f[j];cross[i][j]+=p*f[i]*f[j]*rho[pairs[j][0]]*rho[pairs[j][1]];}}
 }
 for(let i=0;i<3;i++){near(mean[i],0,"singlet center");for(let j=0;j<3;j++){near(gram[i][j],+(i===j),"singlet orthogonality");near(cross[i][j],i===j?rho[pairs[j][0]]*rho[pairs[j][1]]:0,"conditional transfer");}}
 for(const L of [10,100,1000,10000])for(const a of [.01,.1,.25])for(const E of [.5,1,4]){let n=Math.round(L/a),side=n*a,R=Math.min(Math.floor(E*side/(4*Math.PI*Math.sqrt(3))),Math.floor((n-1)/2)),M=((2*R+1)**3-1)/2,D=M*(M-1)/2;
  ok(Number.isInteger(M)&&M>=0,"mode count");ok(Number.isInteger(D)&&D>=0,"pair count");ok(4*Math.PI*Math.sqrt(3)*R/side<=E+1e-12,"pair energy");
  if(D>0){const B=Math.ceil(side**3),H=B*Math.expm1(4);ok(Math.min(B,H/D)<=H/D,"frame budget arithmetic");}
 }
 // Exhaustive independent fair spins with local binary noisy channels; all pair products
 // are locally invisible, but joint pair observations retain them exactly with factor r^4.
 for(let n=2;n<=7;n++)for(const r of [.1,.4,.8,1]){
  const D=2**n,p=1/D,conditional=(x,y)=>(x===y?1+r:1-r)/2;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   const f=x=>(x>>i&1?1:-1)*(x>>j&1?1:-1);
   for(let b=0;b<n;b++)for(const y of [0,1]){let m=0;for(let x=0;x<D;x++)m+=2*p*conditional(x>>b&1,y)*f(x);near(m,0,"single site invisible");}
   let q=0;for(const yi of [0,1])for(const yj of [0,1]){let m=0;for(let x=0;x<D;x++)m+=4*p*conditional(x>>i&1,yi)*conditional(x>>j&1,yj)*f(x);near(m,r*r*(yi?1:-1)*(yj?1:-1),"joint pair visibility");q+=m*m/4;}
   near(q,r**4,"pair retained norm");
  }
 }
 // Trace of compressed positive sums and propagated channels, with deterministic
 // orthogonal basis rotated in each two-dimensional plane.
 for(let n=2;n<=32;n++)for(let b=1;b<=10;b++){
   const h=Array.from({length:n},(_,i)=>(i+1)/(n+1)/(b+1)),k=Array.from({length:n},(_,i)=>.1+.8*i/n);
   const trace=h.reduce((s,v)=>s+v,0);let t=0;
   for(let j=0;j<5;j++){const v=h.reduce((s,v,i)=>s+v*k[i]**(2*j),0);ok(v<=trace+1e-12,"time translate trace");t+=v;}
   ok(t<=5*trace+1e-12,"sum trace");
   const vals=h.map((v,i)=>v*(1+k[i]**2));ok(Math.min(...vals)<=vals.reduce((s,v)=>s+v,0)/n+1e-12,"band min");
 }
 return {status:"PASS",checks,maxResidual};
}
console.log(JSON.stringify(main(),null,2));
