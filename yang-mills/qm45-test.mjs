// QM-45 exact geometry and finite binary cylinder controls.
let geometry=0, conditional=0, product=0, obstruction=0;
const ck=(b,m)=>{if(!b)throw Error(m)};
for(const N of [4,6,8,12])for(const n of [1,2,3,7]){
 const col=(t,x,i)=>2*i+(((t+x.reduce((s,v,j)=>s+(j===i?0:v),0))%2+2)%2);
 const shift=(x,i)=>x.map((v,j)=>j===i?(v+1)%N:v);
 for(let t=-n+1;t<n;t++)for(let x=0;x<N;x++)for(let y=0;y<N;y++)for(let z=0;z<N;z++){
  const p=[x,y,z];for(let i=0;i<3;i++){
   if(t+1<n){ck(col(t,p,i)!==col(t+1,p,i),"time");geometry++}
   for(let j=i+1;j<3;j++){
    const c=[col(t,p,i),col(t,shift(p,j),i),col(t,p,j),col(t,shift(p,i),j)];
    ck(new Set(c).size===4,"face");geometry++;
   }
  }
 }
}
let seed=12345;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
for(const m of [1,2,3])for(const beta of [.1,.4,1.2,2.5])for(const n of [1,2]){
 const d=2**m,sign=(x,i)=>((x>>i)&1)?1:-1;
 const M=Array.from({length:d},(_,x)=>Math.exp(.37*beta*Array.from({length:m-1},(_,i)=>sign(x,i)*sign(x,i+1)).reduce((s,v)=>s+v,0)/2));
 const T=M.map((v,x)=>M.map((w,y)=>v*w*Math.exp(beta*Array.from({length:m},(_,i)=>sign(x,i)*sign(y,i)).reduce((s,v)=>s+v,0))));
 const mv=(A,v)=>A.map(r=>r.reduce((s,p,i)=>s+p*v[i],0));
 let o=M.map(()=>1/Math.sqrt(d)),lambda=0;
 for(let k=0;k<20000;k++){const v=mv(T,o),norm=Math.hypot(...v);const next=v.map(x=>x/norm);lambda=norm;if(Math.hypot(...next.map((x,i)=>x-o[i]))<1e-14){o=next;break}o=next}
 const K=T.map((r,x)=>r.map((v,y)=>v*o[y]/(lambda*o[x])));
 const states=[],width=2*n+1;let Z=0;
 function add(path,w){if(path.length===width){states.push({path,w});Z+=w;return}for(let y=0;y<d;y++)add([...path,y],w*(path.length?K[path.at(-1)][y]:o[y]**2))}
 add([],1);for(const s of states)s.w/=Z;
 const bitCount=m*(2*n-1);
 const colors=Array.from({length:2},()=>[]);
 for(let t=1;t<width-1;t++)for(let i=0;i<m;i++)colors[(t+i)%2].push((t-1)*m+i);
 const variance=(f,key)=>{const a=new Map();for(const s of states){const k=key(s.path),v=f[s.path[n]],p=a.get(k)||[0,0,0];p[0]+=s.w;p[1]+=s.w*v;p[2]+=s.w*v*v;a.set(k,p)}return [...a.values()].reduce((s,[w,v,z])=>s+z-v*v/w,0)};
 const keyFor=(p,mask)=>{let code=0;for(let t=1;t<width-1;t++)code|=p[t]<<((t-1)*m);return p[0]+","+p.at(-1)+","+(code&~mask)};
 for(let q=0;q<8;q++){
  const f=M.map(()=>2*rnd()-1),v1=variance(f,p=>p.at(-1)),v2=variance(f,p=>p[0]+","+p.at(-1));
  ck(v2<=v1+1e-10,"bridge");conditional++;
  let g=f;for(let i=0;i<n;i++)g=mv(K,g);
  const energy=f.reduce((s,v,x)=>s+o[x]**2*(v*v-g[x]*g[x]),0);
  ck(Math.abs(energy-v1)<1e-9,"physical identity");conditional++;
  for(const color of colors){const mask=color.reduce((s,i)=>s|(1<<i),0);let v=variance(f,p=>keyFor(p,mask));
   ck(v<=v2+1e-10,"color");conditional++;
  }
 }
 for(const color of colors){if(color.length<2)continue;
  const mask=color.reduce((s,i)=>s|(1<<i),0),a=new Map();
  for(const s of states){let code=0;for(let t=1;t<width-1;t++)code|=s.path[t]<<((t-1)*m);let key=keyFor(s.path,mask);let arr=a.get(key)||new Map();arr.set(code&mask,s.w);a.set(key,arr)}
  for(const arr of a.values()){const weights=[...arr.values()],codes=[...arr.keys()],tot=weights.reduce((s,v)=>s+v,0),marg=color.map(i=>codes.reduce((s,c,k)=>s+((c>>i)&1)*weights[k],0)/tot);
   for(let j=0;j<codes.length;j++){let v=marg.reduce((s,p,k)=>s*(((codes[j]>>color[k])&1)?p:1-p),1);ck(Math.abs(weights[j]/tot-v)<1e-9,"product");product++}
  }
 }
}
for(const r of [.1,.5,.9,.99,.999,.999999]){
 let d=0;for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1]){
  const p=(1+r*x*y)*(1+r*x*z)/8,mean=r*(y+z)/(1+r*r*y*z);
  d+=p*(x-mean)**2;
 }
 ck(Math.abs(d-(1-r*r)/(1+r*r))<1e-12,"binary bridge");obstruction++;
}
let sweep=0;
{
let seed=8172;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
for(let m=2;m<=8;m++)for(let beta of [.1,.4,1.2,2.5]){
 const size=2**m,sgn=(x,i)=>((x>>i)&1)?1:-1,field=Array.from({length:m},()=>2*rnd()-1);
 const p=Array.from({length:size},(_,x)=>Math.exp(beta*(field.reduce((s,v,i)=>s+v*sgn(x,i),0)+Array.from({length:m-1},(_,i)=>sgn(x,i)*sgn(x,i+1)).reduce((s,v)=>s+v,0))));
 const z=p.reduce((s,v)=>s+v,0);for(let x=0;x<size;x++)p[x]/=z;
 const norm2=f=>f.reduce((s,v,x)=>s+p[x]*v*v,0);
 const sub=(u,v)=>u.map((x,i)=>x-v[i]);
 const E=(f,i)=>f.map((v,x)=>{const y=x^(1<<i);return (p[x]*v+p[y]*f[y])/(p[x]+p[y])});
 for(let j=0;j<25;j++){
  const f=p.map(()=>2*rnd()-1),mean=p.reduce((s,v,x)=>s+v*f[x],0),order=[...Array.from({length:Math.ceil(m/2)},(_,i)=>2*i),...Array.from({length:Math.floor(m/2)},(_,i)=>2*i+1)];
  let w=f,loss=0;
  for(let i of order){const v=E(w,i);loss+=norm2(sub(w,v));w=v}
  const en=order.reduce((s,i)=>s+norm2(sub(w,E(w,i))),0);
  ck(Math.abs(loss-(norm2(f)-norm2(w)))<1e-10,"loss");sweep++;
  ck(en<=4*loss+1e-10,"DL");sweep++;
  ck(norm2(sub(f,w))<=2*loss+1e-10,"layers");sweep++;
  ck(loss<=norm2(f)-mean*mean+1e-10,"variance");sweep++;
 }
}
}
console.log(JSON.stringify({status:"PASS",geometry,conditional,product,obstruction,sweep,total:geometry+conditional+product+obstruction+sweep}));