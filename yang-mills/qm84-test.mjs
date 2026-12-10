// Auxiliary quaternion, radial and geometry checks; not Wilson simulation.
function main(){
 let checks=0,maxResidual=0; const ok=(b,m)=>{if(!b)throw Error(m);checks++},near=(a,b,m,t=1e-10)=>{let r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<t,m)};
 let seed=8401;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e],conj=([a,b,c,d])=>[a,-b,-c,-d],add=(a,b)=>a.map((v,i)=>v+b[i]),norm=a=>Math.hypot(...a),rand=()=>{const a=Array.from({length:4},()=>2*rng()-1);return a.map(v=>v/norm(a));};
 for(let k=0;k<20000;k++){
  const a=Array.from({length:6},rand).reduce(add),b=Array.from({length:6},rand).reduce(add),x=rand(),y=rand(),c=add(mul(conj(y),conj(a)),mul(b,conj(y))),d=add(mul(conj(a),x),mul(x,b));
  const H=mul(mul(x,conj(y)),conj(a))[0]+mul(mul(x,b),conj(y))[0];
  near(H,mul(x,c)[0],"leaf x");near(H,mul(conj(y),d)[0],"leaf y");
  ok(norm(c)>=Math.abs(a[0]+b[0])-1e-12&&norm(c)<=12+1e-12,"leaf norm");
  ok(norm(d)>=Math.abs(a[0]+b[0])-1e-12&&norm(d)<=12+1e-12,"other leaf norm");
 }
 const N=32768,dt=Math.PI/N;
 for(const t of [.1,1,2,10,100,1000]){
  let Z=0,Z2=0,Z0=0,def=0;const rs=Array(40).fill(0);
  for(let i=0;i<N;i++){const th=(i+.5)*dt,s=Math.cos(th),w=2/Math.PI*Math.sin(th)**2*dt,v=w*Math.exp(-t*(1-s));Z+=v;Z2+=w*Math.exp(-2*t*(1-s));def+=v*(1-Math.abs(s));Z0+=w;
   for(let d=1;d<=rs.length;d++)rs[d-1]+=v*Math.sin(d*th)/(d*Math.sin(th));}
  near(Z0,1,"Haar mass");
  const C=Math.PI**2.5/2**2.5,c=4/(3*Math.PI*Math.E*2**1.5);
  ok(Z<=Math.min(1,C*t**-1.5)+1e-10,"upper Z");
  if(t>=1){ok(Z>=c*t**-1.5-1e-8,"lower Z");ok(def/Z>=1/(4*Math.PI*Math.E*C* t)-1e-9,"absolute cosine lower");}
  let hs=0;for(let d=1;d<=rs.length;d++){const r=rs[d-1]/Z;ok(r>=-1e-9,"nonnegative coefficient");if(d>1)ok(r<=1-2*def/(3*Z)+1e-9,"all-spin bound");hs+=d*d*r*r;}
  ok(hs<=Z2/(Z*Z)+1e-8,"Parseval partial");
  for(const l of [3,4,8,16,64,256]){let sum=0;for(let d=2;d<=rs.length;d++)sum+=d*d*(rs[d-1]/Z)**l;ok(sum<=(1-2*def/(3*Z))**(l-2)*(Z2/(Z*Z)-1)+1e-8,"cycle correction");}
 }
 for(const n of [4,8,16]){const shift=(v,d)=>v+((((Math.floor(v/n**d)%n)+1)%n)-(Math.floor(v/n**d)%n))*n**d;
  for(let v=0;v<n**4;v++)for(let d=0;d<4;d++)for(let e=d+1;e<4;e++){
   const p=[[v,d],[shift(v,d),e],[shift(v,e),d],[v,e]],count=p.filter(([x,k])=>k===0&&x<n).length;ok(count<=1,"winding line face incidence");
  }
 }
 return {status:"PASS",checks,maxResidual};
}
console.log(JSON.stringify(main(),null,2));
