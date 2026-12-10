// Deterministic quaternion geometry, not a Wilson Gibbs simulation.
function main(){
 let checks=0,maxResidual=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++},near=(a,b,m,t=1e-10)=>{const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<t,m)};
 const I=[1,0,0,0],conj=([a,b,c,d])=>[a,-b,-c,-d],mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e],dist2=(a,b)=>a.reduce((s,v,i)=>s+(v-b[i])**2,0),exp=(t,u)=>[Math.cos(t),...u.map(v=>Math.sin(t)*v)];
 for(const n of [4,8,16,24,64,128])for(const m of [1,Math.floor(n/3),n/2,n-1])for(const phi of [.2,1,Math.PI/2,2.7])for(const alpha of [.1,1,Math.PI/2,Math.PI]){
   let E=0;const h=j=>{let t=alpha*(j<=m?j/m:(n-j)/(n-m));return exp(phi/n,[Math.cos(t),Math.sin(t),0])};
   for(let j=0;j<n;j++){let p=mul(h(j),conj(h(j+1)));E+=n**3*dist2(p,I)/2;near(dist2(p,I)/2,Math.sin(phi/n)**2*(1-Math.cos(alpha/(j<m?m:n-m))),"strip face");}
   const exact=n**3*Math.sin(phi/n)**2*(m*(1-Math.cos(alpha/m))+(n-m)*(1-Math.cos(alpha/(n-m))));
   const lower=n*Math.sin(phi)**2*(1-Math.cos(alpha))*(1/m+1/(n-m));
   const upper=n*phi**2*alpha**2/2*(1/m+1/(n-m));
   near(E,exact,"exact sheet action");ok(E>=lower-1e-9,"Stokes lower");ok(E<=upper+1e-9,"smooth upper");
 }
 for(const n of [4,8,12,16])for(const [phi,chi] of [[.2,.3],[1,1.3],[Math.PI/2,Math.PI/2]]){
  const A=2*phi,B=2*chi,amp=[A,B,0,0],psi=x=>Math.max(0,Math.min(1,...x.map(v=>4*Math.min(v,n-v)/n))),U=(x,d)=>d===0?exp(A*psi(x)/n,[1,0,0]):d===1?exp(B*psi(x)/n,[0,1,0]):I,shift=(x,d,s=1)=>x.map((v,k)=>v+(k===d?s:0));let E=0;
  let C=0;for(let d=0;d<4;d++)for(let e=d+1;e<4;e++)C+=(4*(amp[d]+amp[e])+2*amp[d]*amp[e])**2;
  for(let i=0;i<=n;i++)for(let j=0;j<=n;j++)for(let k=0;k<=n;k++)for(let l=0;l<=n;l++){let x=[i,j,k,l];for(let d=0;d<4;d++)for(let e=d+1;e<4;e++){
    const p=mul(mul(mul(U(x,d),U(shift(x,d),e)),conj(U(shift(x,e),d))),conj(U(x,e)));
    const de=dist2(p,I)/2;E+=de;ok(de<=(4*(amp[d]+amp[e])+2*amp[d]*amp[e])**2/(2*n**4)+1e-12,"cube face bound");
  }}
  ok(E<=((n+1)/n)**4*C/2+1e-9,"cube energy bound");
  const base=Array(4).fill(n/4);
  const loop=(d,e)=>{let x=base.slice(),h=I;for(const [dir,sgn,count] of [[d,1,n/2],[e,-1,n/4],[d,-1,n/2],[e,1,n/4]])for(let t=0;t<count;t++){if(sgn===1){h=mul(h,U(x,dir));x=shift(x,dir)}else{x=shift(x,dir,-1);h=mul(h,conj(U(x,dir)))}}return h};
  const H=loop(0,2),K=loop(1,3),comm=mul(mul(mul(H,K),conj(H)),conj(K));
  near(dist2(H,exp(phi,[1,0,0])),0,"first loop");near(dist2(K,exp(chi,[0,1,0])),0,"second loop");near(dist2(comm,I),4*Math.sin(phi)**2*Math.sin(chi)**2,"noncommuting contractible flux");
 }
 return {status:"PASS",checks,maxResidual};
}
console.log(JSON.stringify(main(),null,2));
