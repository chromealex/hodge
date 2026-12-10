// Auxiliary algebra, quadrature and lattice incidence; no vacuum simulation.
function main(){
 let checks=0,maxResidual=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++},near=(a,b,m,t=1e-10)=>{const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<t,m)};
 for(let i=1;i<200;i++){
  const t=Math.PI*i/200,c=Math.abs(Math.cos(t));
  for(let n=1;n<201;n++){const r=Math.abs(Math.sin((n+1)*t)/((n+1)*Math.sin(t)));ok(r<=1-2*(1-c)/3+1e-12,"all-spin angle");if(n===1)near(r,c,"first mode");}
 }
 for(const k of [1,2,5,10,20,50,100,320,500,1000,3000]){
  let Z=0,T=0,T2=0,U=0,V=0,F=0,E=0;
  const N=65536,limit=Math.min(2*k,60);
  for(let i=0;i<N;i++){const s=(i+.5)*limit/N,t=s/k,u=1-t,w=Math.sqrt(t*(2-t))*Math.exp(-s);Z+=w;T+=w*t;T2+=w*t*t;U+=w*u;V+=w*(1-u*u)/3;F+=w*4*u*u*(1-u*u)/3;E+=w*8*(1-u*u)**2/15;}
  ok(T2/Z<=20/(k*k),"tilt second moment");ok(T/Z<=Math.sqrt(20)/k,"tilt first moment");near(V/Z,U/Z/k,"tangent IBP",2e-6);
  if(k>=320){ok(F/Z>=1/k,"neutral variance lower");ok(2*E/F<=160/k,"neutral gap upper");}
 }
 for(const n of [3,4,5,8]){
  const coord=(x,d)=>Math.floor(x/n**d)%n,shift=(x,d,s)=>x+((coord(x,d)+s+n)%n-coord(x,d))*n**d;
  const x=0,y=shift(x,0,1),used=new Set();
  for(let d=1;d<4;d++)for(const s of [-1,1]){
   const a=shift(x,d,s),b=shift(y,d,s),path=[s===1?4*x+d:4*a+d,4*a,s===1?4*y+d:4*b+d];
   for(const e of path){ok(!used.has(e)&&e!==0,"disjoint staple paths");used.add(e);}
  }
  ok(used.size===18,"six three-link paths");
 }
 let seed=7301;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 for(let i=0;i<10000;i++){let a=Array.from({length:4},()=>2*rng()-1),r=Math.hypot(...a);a=a.map(v=>v/r);const [x,y,w,z]=a,u=(x+y)/Math.sqrt(2),v=(x-y)/Math.sqrt(2),f=x*x-y*y;near(f,2*u*v,"neutral probe");near(f-(2*x*x-1),w*w+z*z,"x predictor");near((1-2*y*y)-f,w*w+z*z,"y predictor");ok((w*w+z*z)**2<=4*(1-u)**2+1e-12,"quadratic residual");}
 return {status:"PASS",checks,maxResidual};
}
console.log(JSON.stringify(main(),null,2));
