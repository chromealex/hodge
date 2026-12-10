// Auxiliary quaternion, spin-one quadrature and lattice checks; not Gibbs simulation.
function main(){
 let checks=0,maxResidual=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++},near=(a,b,m,t=1e-10)=>{const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<t,m)};
 const I=[1,0,0,0],conj=([a,b,c,d])=>[a,-b,-c,-d],mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e],prod=(...xs)=>xs.reduce(mul,I),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),axes=[[1,0,0],[0,1,0],[0,0,1]].flatMap(u=>[u,u.map(v=>-v)]),exp=(t,u)=>[Math.cos(t),...u.map(v=>Math.sin(t)*v)];
 let seed=7501;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const rand=()=>{let x=Array.from({length:4},()=>2*rng()-1),n=Math.hypot(...x);return x.map(v=>v/n)};
 for(let k=0;k<12000;k++){
  const V=rand(),D=rand(),h=2*rng()-1,j=2*rng()-1,p=prod(V,conj(D))[0];
  const av=axes.reduce((s,u)=>s+prod(exp(h,u),V,exp(-j,u),conj(D))[0]/6,0);
  near(p-av,(1-Math.cos(h-j))*p+4/3*Math.sin(h)*Math.sin(j)*dot(V.slice(1),D.slice(1)),"covariant exact formula");
  ok(dot(V.slice(1),D.slice(1))>=dot(D.slice(1),D.slice(1))-Math.sqrt(Math.max(0,2*(1-p)))-1e-12,"transport error");
 }
 for(const H of [0,.001,.1,1,3,6,30,100,1000,10000]){
  let Z=0,M=0,S=0;const N=65536,limit=H>0?Math.min(2,60/H):2;
  for(let i=0;i<N;i++){const t=(i+.5)*limit/N,s=1-t,w=Math.sqrt(t*(2-t))*Math.exp(-H*t);Z+=w;M+=w*s;S+=w*s*s}
  const r=(4*S/Z-1)/3;ok(r>=-1e-6&&r<=1-1/(Math.E**2*(1+H))+1e-6,"spin-one contraction");
  if(H>=1)ok(M/Z>=1/(4*Math.E),"radial mean lower");
 }
 for(const N of [6,10,14,18]){const n=N-2;const coord=(x,d)=>Math.floor(x/N**d)%N,shift=(x,d)=>x+((coord(x,d)+1)%N-coord(x,d))*N**d;
  const tree=(x,d)=>d===1?coord(x,1)<N-1:d===2?coord(x,1)===0&&coord(x,2)<N-1:d===3?coord(x,1)===0&&coord(x,2)===0&&coord(x,3)<N-1:coord(x,1)===0&&coord(x,2)===0&&coord(x,3)===0&&coord(x,0)<N-1;
  let count=0;for(let x=0;x<N**4;x++)for(let d=0;d<4;d++)if(tree(x,d))count++;
  ok(count===N**4-1,"tree size");
  const x=1+Math.floor(n/4)*N+2*N*N+N**3,y=shift(x,2);ok(!tree(x,2),"non-tree transverse chord");
  let a=x,b=y,privateLinks=new Set();
  while(coord(a,1)>0){a-=N;privateLinks.add(4*a+1);ok(tree(a,1),"private chain tree edge")}
  while(coord(b,1)>0){b-=N;ok(!privateLinks.has(4*b+1),"other branch disjoint")}
  ok(shift(a,2)===b,"branches connected by transverse tree");
  for(let v=0;v<N**4;v++)for(let d=0;d<4;d++)for(let e=d+1;e<4;e++){
   const p=[4*v+d,4*shift(v,d)+e,4*shift(v,e)+d,4*v+e];
   ok(p.filter(k=>privateLinks.has(k)).length<=1,"conditional private independence");
  }
 }
 return {status:"PASS",checks,maxResidual};
}
console.log(JSON.stringify(main(),null,2));
