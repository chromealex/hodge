// QM-48 quaternion/character, private-link geometry and scale controls.
let quat=0,character=0,geometry=0,scale=0;
const ck=(b,m)=>{if(!b)throw Error(m)};
let seed=4801;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
const unit=()=>{const v=Array.from({length:4},()=>2*rng()-1),n=Math.hypot(...v);return v.map(x=>x/n)};
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d];
for(let j=0;j<6000;j++){
 const u=unit(),v=unit(),c=mul(mul(mul(u,v),inv(u)),inv(v)),t=(u[2]*v[3]-u[3]*v[2])**2+(u[3]*v[1]-u[1]*v[3])**2+(u[1]*v[2]-u[2]*v[1])**2;
 ck(Math.abs(c[0]-(1-2*t))<1e-12,"trace");quat++;
 ck(Math.abs(c.slice(1).reduce((s,x)=>s+x*x,0)-4*t*(1-t))<1e-12,"center");quat++;
}
for(let d=2;d<=256;d++)for(let j=0;j<=256;j++){
 const th=Math.PI*j/256;
 let c=j===0?1:j===256?(-1)**(d-1):Math.sin(d*th)/(d*Math.sin(th));
 ck(Math.abs(c)<=1-(Math.sin(th)**2)/3+1e-12,"character");character++;
}
for(const N of [4,8,12,16,20]){
 const add=(x,i)=>x.map((v,j)=>j===i?(v+1)%N:v);
 const key=(x,i)=>x.join(",")+":"+i;
 const privateSet=new Set(),chosen=[];
 for(let x=0;x<N;x+=4)for(let y=0;y<N;y+=4)for(let z=0;z<N;z+=4){
  const p=[x,y,z];for(const j of [1,2]){const e=key(add(p,j),0);ck(!privateSet.has(e),"unique");privateSet.add(e);chosen.push([p,j,e]);geometry++;}
 }
 for(let x=0;x<N;x++)for(let y=0;y<N;y++)for(let z=0;z<N;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const p=[x,y,z],edges=[key(p,i),key(add(p,j),i),key(p,j),key(add(p,i),j)];
  ck(edges.filter(e=>privateSet.has(e)).length<=1,"independent");geometry++;
 }
 for(const [p,j,e] of chosen){const edges=[key(p,0),key(add(p,j),0),key(p,j),key(add(p,0),j)];ck(edges.filter(x=>privateSet.has(x)).join()==e,"private loop");geometry++;}
}
const C2=3*Math.PI**3*Math.exp(.5)/2;
for(const beta of [0,.01,.1,1,2,10,100,1000]){
 const B=1+6*beta,e=1/(4*C2*B),delta=1/(64*C2*C2*B*B);
 ck(e<.5&&Math.abs(delta-e*e/4)<1e-14,"constant");scale++;
 ck((4/3)*(3*e*e/16)>=delta-1e-16,"loss");scale++;
 for(const eta of [.5,.1,.001,1e-9]){
  const m=Math.ceil(-Math.log(eta)/delta);
  ck(m*Math.log1p(-delta)<=Math.log(eta)+1e-10,"amplification");scale++;
 }
}
console.log(JSON.stringify({status:"PASS",quat,character,geometry,scale,total:quat+character+geometry+scale,C2,gapPrefactor:1/(64*C2*C2)}));