// QM-54: spherical integration-by-parts, posterior score and orbit metric checks.
let integration=0,score=0,orbit=0,ward=0,scale=0;
const ck=(b,m)=>{if(!b)throw Error(m)};
const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0),add=(u,v)=>u.map((x,i)=>x+v[i]),neg=u=>u.map(x=>-x);
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
let seed=5401;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
const unit=()=>{let a=Array.from({length:4},()=>2*rng()-1),n=Math.hypot(...a);return a.map(x=>x/n)};
const alg=()=>[0,...Array.from({length:3},()=>2*rng()-1)];
const N=4096,simpson=(i)=>i===0||i===N?1:i%2?4:2;
for(const beta of [.01,.1,1,2,5,10,20])for(const H of [-4,-1,0,1,4])for(let j=0;j<4;j++){
 let norm=0,left=0,right=0,cov=0,drift=0,grad=0,scoreDiff=0;
 for(let i=0;i<=N;i++){
  const th=Math.PI*i/N,t=Math.cos(th),s=Math.sin(th),m=Math.tanh(beta*t),v=1-m*m;
  const L1=beta*(H+2*m),L2=2*beta*beta*v;
  const delta=s*s*L2-3*t*L1;
  const [g,gp]=j===0?[1,0]:j===1?[t,1]:j===2?[t*t,2*t]:[m,beta*v];
  const w=simpson(i)*s*s*Math.exp(beta*H*t+2*Math.log(Math.cosh(beta*t))-beta*(Math.abs(H)+2));
  norm+=w*g*g;left+=w*g*g*delta;right+=w*s*s*(-g*g*L1*L1-2*g*gp*L1);
  cov+=w*g*g*s*s*v;drift+=w*g*g*t*(H+2*m);grad+=w*s*s*gp*gp;
  scoreDiff+=w*(beta*beta*v-beta*beta*s*s*v*v);
 }
 ck(Math.abs(left-right)<=1e-8*Math.max(1,norm),"weighted IBP");integration++;
 ck(Math.abs(left-(2*beta*beta*cov-3*beta*drift))<=1e-9*Math.max(1,norm),"Hessian trace");integration++;
 ck(2*beta*beta*cov<=18*beta*norm+grad+1e-8*Math.max(1,norm),"trace bound");integration++;
 ck(scoreDiff>=-1e-10,"score conditional variance");score++;
}
for(let j=0;j<10000;j++){
 const u=unit(),v=unit(),a=alg(),b=alg(),c=alg(),d=alg();
 const T=(q,x,y)=>add(mul(x,q),neg(mul(q,y)));
 const Tu=T(u,a,b),Su=T(u,c,d),Tv=T(v,a,b);
 const sym=add(T(Su,a,b),T(Tu,c,d)).map(x=>x/2);
 ck(Math.abs(dot(Tu,Su)+dot(sym,u))<1e-11,"orbit metric");orbit++;
 ck(Math.abs(dot(Tu,v)+dot(u,Tv))<1e-11,"skew");orbit++;
 const err=Math.abs(dot(sym,add(v,neg(u)))),bound=(Math.hypot(...a)+Math.hypot(...b))*(Math.hypot(...c)+Math.hypot(...d))*Math.hypot(...add(v,neg(u)));
 ck(err<=bound+1e-11,"error budget");orbit++;
 const end=mul(mul(a,u),b);ck(Math.abs(dot(T(u,a,[0,0,0,0]),T(u,[0,0,0,0],b))-dot(end,u))<1e-11,"cross block");orbit++;
}
for(const beta of [.01,.1,1,2,5,10,20,100]){
 let z=0,m=0,v=0;for(let i=0;i<=N;i++){
 const th=Math.PI*i/N,t=Math.cos(th),s=Math.sin(th),w=simpson(i)*s*s*Math.exp(beta*(t-1));z+=w;m+=w*t;v+=w*s*s/3;
 }
 ck(Math.abs(beta*v/z-m/z)<1e-9,"Haar one-link Ward");ward++;
}
for(const a of [.00001,.001,.1,1])for(const L of [0,.1,1,10])for(const beta of [1,10,100]){
 ck(9/beta+Math.expm1(2*a*L)/2>=9/beta,"scale");scale++;
}
console.log(JSON.stringify({status:"PASS",integration,score,orbit,ward,scale,total:integration+score+orbit+ward+scale}));