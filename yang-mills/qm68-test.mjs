// QM-68: auxiliary temporal Ward and quaternion generator controls, not Wilson simulation.
function main(){
 let checks=0,maxResidual=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 const near=(a,b,m,t=1e-9)=>{const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<t,m)};
 // Auxiliary three-edge circle chain with a fixed initial angle and free end.
 // Independent increments have density exp(beta cos(delta)); grid quadrature.
 const N=48,ts=Array.from({length:N},(_,i)=>2*Math.PI*i/N);
 for(const beta of [.01,.1,1,3,7,12]){
  const w=ts.map(x=>Math.exp(beta*(Math.cos(x)-1))),z=w.reduce((a,b)=>a+b,0),p=w.map(x=>x/z);
  const mean=ts.reduce((s,x,i)=>s+p[i]*(-Math.sin(x)),0),v=ts.reduce((s,x,i)=>s+p[i]*Math.sin(x)**2,0),c=ts.reduce((s,x,i)=>s+p[i]*Math.cos(x),0);
  near(mean,0,"centered current");near(beta*v,c,"current variance identity");
  for(let mode=1;mode<=4;mode++){
   const k=[mode,-2,1],wgt=[1,.5,0];let score=0,deriv=0,cs=0,xx=0,yy=0;
   for(let i=0;i<N;i++)for(let j=0;j<N;j++)for(let l=0;l<N;l++){
    const th=[ts[i],ts[i]+ts[j],ts[i]+ts[j]+ts[l]],js=[-Math.sin(ts[i]),-Math.sin(ts[j]),-Math.sin(ts[l])],pr=p[i]*p[j]*p[l];
    const a=th.reduce((s,x,k0)=>s+x*k[k0],0),f=Math.sin(a),df=Math.cos(a)*k.reduce((s,x,k0)=>s+x*wgt[k0],0);
    const J=js[0]-(js[1]+js[2])/2;
    score+=pr*beta*J*f;deriv+=pr*df;cs+=pr*js[0]*js[1];xx+=pr*js[0]*js[2];yy+=pr*J*J;
   }
   near(score,-deriv,"ramp Ward identity");near(cs,0,"orthogonal currents 01");near(xx,0,"orthogonal currents 02");near(yy,1.5*v,"ramp variance");
  }
  for(const ratio of [1, .9,.1,.01,1e-4,1e-8]){
   const eta=beta*ratio,L=Math.ceil(Math.sqrt(beta/eta)),rhs=12*(Math.sqrt(eta*L)/beta+1/Math.sqrt(beta*L))**2;
   ok(rhs<=72*Math.sqrt(eta)/beta**1.5+1e-10,"optimized scale");
   ok(L>=Math.sqrt(beta/eta)&&L<=2*Math.sqrt(beta/eta),"integer length");
  }
 }
 let seed=6801;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),add=(a,b)=>a.map((x,i)=>x+b[i]),sc=(s,a)=>a.map(x=>s*x),norm=a=>Math.hypot(...a);
 const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
 const unit=()=>{const a=Array.from({length:4},()=>2*rng()-1);return sc(1/norm(a),a)},alg=()=>[0,...Array.from({length:3},()=>2*rng()-1)];
 for(let j=0;j<8000;j++){
  const u=unit(),v=unit(),x=alg(),y=alg(),B=q=>add(mul(x,q),sc(-1,mul(q,y))),bu=B(u),bv=B(v),b2v=B(bv);
  near(dot(bu,v)+dot(u,bv),0,"skew generator");
  near(dot(bu,bv),-dot(u,b2v),"same-edge second derivative");
  ok(norm(bu)<=norm(x)+norm(y)+1e-12,"orbit bound");
  near(dot(u,B(bv))+dot(bu,bv),0,"invariance under same generator");
 }
 // Spectral contraction used in duality for a divergence of a vector field.
 for(let i=0;i<1000;i++){const eta=.001+10*rng(),lambda=100*rng();ok(eta*lambda/(lambda+eta)<=eta,"spectral multiplier");}
 return {status:"PASS",checks,auxiliaryCircleModels:24,quaternionCases:8000,maxResidual};
}
console.log(JSON.stringify(main(),null,2));
