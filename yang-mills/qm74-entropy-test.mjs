// Finite quaternion twirl identities; no interacting Gibbs simulation.
function main(){
 let checks=0,maxResidual=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++},near=(a,b,m,t=1e-10)=>{const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<t,m)};
 const I=[1,0,0,0],conj=([a,b,c,d])=>[a,-b,-c,-d],mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e],prod=(...xs)=>xs.reduce(mul,I),basis=[I,[0,1,0,0],[0,0,1,0],[0,0,0,1]];
 let seed=7402;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const rand=()=>{let x=Array.from({length:4},()=>2*rng()-1),n=Math.hypot(...x);return x.map(v=>v/n)};
 for(let k=0;k<2000;k++){
  const [a,b,c,d]=Array.from({length:4},rand),[A,B,C,D]=Array.from({length:4},rand);let s=0;
  for(const x of basis)for(const y of basis)for(const w of basis){
   const ua=prod(x,a,conj(y)),ub=prod(y,b),uc=prod(c,conj(w)); // c is z->w inverse transport
   const ud=prod(w,d,conj(x)); // d is w->x inverse transport
   s+=prod(A,ua,B,ub,uc,conj(C),ud,conj(D))[0]/64;
  }
  near(s,prod(conj(D),A)[0]*B[0]*C[0]*prod(a,b,c,d)[0],"exact gauge twirl");
 }
 for(const n of [4,8,16,32,64,128]){
  const count=(n/2)**2*(n/2+1)**2,A=2; // 0,2 plaquettes in plateau, count n^4/16 asymptotically
  ok(count>=n**4/16,"plateau count");
  ok(count*Math.sin(A/n)**2>=A*A*n*n/(4*Math.PI*Math.PI)-1e-12,"area lower");
 }
 return {status:"PASS",checks,maxResidual};
}
console.log(JSON.stringify(main(),null,2));
