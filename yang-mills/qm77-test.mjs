// Finite-prior Gaussian channel quadrature; no Wilson Gibbs simulation.
function main(){
 let checks=0,maxResidual=0; const ok=(b,m)=>{if(!b)throw Error(m);checks++},near=(a,b,m,t=1e-8)=>{let r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<t,m)};
 let seed=7701;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const normal=(x,m,s)=>Math.exp(-(((x-m)/s)**2)/2)/(s*Math.sqrt(2*Math.PI));
 for(let k=0;k<160;k++){
  const n=2+Math.floor(rng()*6),p=Array.from({length:n},()=>.01+rng()),sum=p.reduce((a,b)=>a+b);p.forEach((v,i)=>p[i]=v/sum);
  const F=Array.from({length:n},()=>4*rng()-2),f=Array.from({length:n},()=>4*rng()-2),s=.3+2*rng(),lo=Math.min(...F)-10*s,hi=Math.max(...F)+10*s,N=8192,h=(hi-lo)/N;
  const K=Array.from({length:n},()=>Array(n).fill(0));
  let mean=p.reduce((a,v,i)=>a+v*f[i],0),v=p.reduce((a,w,i)=>a+w*(f[i]-mean)**2,0),D=0,coarse=0;
  for(let l=0;l<N;l++){const x=lo+(l+.5)*h,q=F.map(a=>normal(x,a,s)),z=p.reduce((a,w,i)=>a+w*q[i],0),m=p.reduce((a,w,i)=>a+w*q[i]*f[i],0)/z;
   coarse+=h*z*(m-mean)**2;D+=h*p.reduce((a,w,i)=>a+w*q[i]*(f[i]-m)**2,0);
   for(let i=0;i<n;i++)for(let j=0;j<n;j++)K[i][j]+=h*q[i]*q[j]/z;
  }
  let D2=0,good=0,pG=0,bad=0;const G=F.map(x=>Math.abs(x)<=1);for(let i=0;i<n;i++){if(G[i])pG+=p[i];else bad+=p[i]*(f[i]-mean)**2;
   let row=0;for(let j=0;j<n;j++){row+=p[j]*K[i][j];ok(K[i][j]>=Math.exp(-((F[i]-F[j])**2)/(4*s*s))-1e-9,"pair minorization");near(K[i][j],K[j][i],"reversibility");const term=.5*p[i]*p[j]*(f[i]-f[j])**2;D2+=term*K[i][j];if(G[i]&&G[j])good+=term;}
   near(row,1,"row mass");
  }
  near(D,D2,"pair energy");near(D+coarse,v,"variance split");
  ok(D>=Math.exp(-((Math.max(...F)-Math.min(...F))**2)/(4*s*s))*v-1e-9,"global comparison");
  ok(good>=pG*v-bad-1e-9,"weighted bad bound");ok(D>=Math.exp(-1/(s*s))*good-1e-9,"good pair capture");
 }
 for(const v of [.001,.1,1,100,10000])for(const s of [.001,.01,.1,1,10,100]){
  const residual=v*s*s/(v+s*s),capture=v*v/(v+s*s);
  near(residual+capture,v,"Gaussian variance split");near(residual/v,s*s/(v+s*s),"Gaussian linear mode");near(1-residual/v,v/(v+s*s),"Gaussian retained mode");
 }
 return {status:"PASS",checks,finitePriors:160,maxResidual};
}
console.log(JSON.stringify(main(),null,2));
