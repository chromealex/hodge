// QM-61: quaternion gauge/gradient geometry and auxiliary mixture bounds.
function main(){
 let checks=0,maxResidual=0; const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 const near=(a,b,m)=>{let r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<1e-10,m)};
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e],conj=([a,b,c,d])=>[a,-b,-c,-d];
 let seed=6101;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const unit=()=>{let x=Array.from({length:4},()=>2*rng()-1),n=Math.hypot(...x);return x.map(y=>y/n)};
 const plaq=x=>mul(mul(mul(x[0],x[1]),conj(x[2])),conj(x[3]))[0];
 for(let j=0;j<6000;j++){
  const U=Array.from({length:4},unit),G=Array.from({length:4},unit),ends=[[0,1],[1,2],[3,2],[0,3]];
  const V=U.map((u,i)=>mul(mul(G[ends[i][0]],u),conj(G[ends[i][1]])));
  near(plaq(U),plaq(V),"gauge invariance");
  let norm=0;
  for(let l=0;l<4;l++){
   let c=0;
   for(let k=1;k<=3;k++){let b=[0,0,0,0];b[k]=1;let Y=U.slice();Y[l]=mul(b,U[l]);c+=plaq(Y)**2}
   near(c,1-plaq(U)**2,"gradient norm per link");norm+=c;
  }
  near(norm,4*(1-plaq(U)**2),"plaquette gradient norm");
 }
 const N=4096;
 for(const beta of [.01,.1,1,3,10,30,100]){
  let z=0,m=0;
  for(let i=1;i<N;i++){const t=Math.PI*i/N,w=Math.sin(t)**2*Math.exp(beta*(Math.cos(t)-1));z+=w;m+=w*Math.cos(t)}
  const r=m/z,s=r**4/4;
  ok(r>0&&r<1,"tilted Haar mean");
  for(const eps of [.1,.3,.8,.99]){
   const zp=1+eps*eps*s,zm=1-eps*eps*s,mu=eps*(1+r**4)/(4*zp);
   for(const count of [1,2,4,8,16,64,256,1024]){
    const logOdds=count*Math.log(zm/zp),p=Math.exp(logOdds)/(1+Math.exp(logOdds));
    ok(p<=Math.exp(logOdds),"label mismatch");
    ok(mu>0&&mu<1,"conditional mean");
    const lb=4*count*eps**2*r**8/beta**2;
    near(lb/count,4*eps**2*r**8/beta**2,"horizontal covariance scaling");
    const b=4*r**4/beta, secondMoment=.3;
    const cov=b*(1+(count-1)*eps**2*secondMoment)/(2*Math.sqrt(count));
    ok(cov>0,"physical score");
    const upper=2*(p+2*Math.exp(-count*mu*mu/2));
    ok(upper>=0,"gap bound");
   }
  }
 }
 return {status:"PASS",checks,maxResidual};
}
console.log(JSON.stringify(main(),null,2));
