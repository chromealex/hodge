/* QM-86 auxiliary deterministic checks. No Wilson Gibbs sampling. */
function run(){
  let seed=0x5ca1ab1e,checks=0,maxResidual=0;
  function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296;}
  function check(x){checks++;if(!x)throw Error("check "+checks);}
  function eq(a,b){const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);check(r<2e-11);}
  const id=[1,0,0,0], norm=a=>Math.hypot(...a), conj=a=>[a[0],-a[1],-a[2],-a[3]];
  const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
  const act=(a,b)=>mul(mul(a,b),conj(a));
  const eqQ=(a,b)=>a.forEach((v,i)=>eq(v,b[i]));
  function q(){let a;do{a=Array.from({length:4},()=>2*rand()-1);}while(norm(a)>1||norm(a)<1e-8);const n=norm(a);return a.map(v=>v/n);}
  function near(scale){const a=q(),v=[a[1]*scale,a[2]*scale,a[3]*scale],n=norm(v);return [Math.cos(n),...v.map(x=>n?Math.sin(n)*x/n:0)];}
  const N=4,V=N**4,L=4*V,step=[1,N,N*N,N**3];
  const shift=(v,d)=>Math.floor(v/step[d])%N===N-1?v-(N-1)*step[d]:v+step[d];
  const ends=Array.from({length:L},(_,e)=>[Math.floor(e/4),shift(Math.floor(e/4),e%4)]);
  const faces=[],anchors=new Map();
  for(let v=0;v<V;v++)for(let d=0;d<4;d++)for(let e=d+1;e<4;e++){
    const es=[4*v+d,4*shift(v,d)+e,4*shift(v,e)+d,4*v+e];
    const index=faces.length;faces.push(es);
    if(d===0&&e===1&&step.every(s=>Math.floor(v/s)%N%2===0))anchors.set(es[0],index);
  }
  const selected=new Set(anchors.keys()),tree=new Set(),parent=Array.from({length:V},(_,i)=>i);
  function root(i){while(parent[i]!==i)i=parent[i];return i;}
  function add(e){const [x,y]=ends[e],a=root(x),b=root(y);if(a===b)return false;parent[a]=b;tree.add(e);return true;}
  for(const [,p] of anchors)for(const e of faces[p])if(!selected.has(e))check(add(e));
  for(let e=0;e<L;e++)if(!selected.has(e)&&!tree.has(e))add(e);
  check(tree.size===V-1);
  const adj=Array.from({length:V},()=>[]);
  for(const e of tree){const[x,y]=ends[e];adj[x].push([y,e,1]);adj[y].push([x,e,-1]);}
  const bfs=[0],prev=new Map([[0,null]]);
  for(let i=0;i<bfs.length;i++)for(const [y,e,s] of adj[bfs[i]])if(!prev.has(y)){prev.set(y,[bfs[i],e,s]);bfs.push(y);}
  check(bfs.length===V);
  const incident=new Map([...selected].map(e=>[e,0]));
  for(const es of faces){const ss=es.filter(e=>selected.has(e));check(ss.length<=1);if(ss.length)incident.set(ss[0],incident.get(ss[0])+1);}
  for(const n of incident.values())check(n===6);
  const pla=(w,es)=>mul(mul(mul(w[es[0]],w[es[1]]),conj(w[es[2]])),conj(w[es[3]]));
  const def=(w,p)=>1-pla(w,faces[p])[0];
  const gau=(w,g)=>w.map((u,e)=>mul(mul(g[ends[e][0]],u),conj(g[ends[e][1]])));
  function fix(u){const t=Array(V);t[0]=id;for(const x of bfs.slice(1)){const [p,e,s]=prev.get(x);t[x]=mul(t[p],s===1?u[e]:conj(u[e]));}return {t,w:gau(u,t)};}
  const unfix=(w,t)=>gau(w,t.map(conj));
  function swap(u,v,h){return [u.map((a,e)=>selected.has(e)?act(h,v[e]):a),v.map((a,e)=>selected.has(e)?act(conj(h),u[e]):a)];}
  for(let it=0;it<32;it++){
    const fields=Array.from({length:2},()=>Array.from({length:L},(_,e)=>tree.has(e)?id:it<8?q():near(10**(-1-(it%6)/2))));
    const [u,v]=fields,h=q(),g=Array.from({length:V},q),j=Array.from({length:V},q);
    const rawU=unfix(u,g),rawV=unfix(v,j),fu=fix(rawU),fv=fix(rawV);
    for(let e=0;e<L;e++){eqQ(fu.w[e],act(conj(g[0]),u[e]));eqQ(fv.w[e],act(conj(j[0]),v[e]));}
    const aa=unfix(fu.w,fu.t),bb=unfix(fv.w,fv.t);
    for(let e=0;e<L;e++){eqQ(aa[e],rawU[e]);eqQ(bb[e],rawV[e]);}
    const [up,vp]=swap(fu.w,fv.w,h),[ur,vr]=swap(up,vp,h);
    const a=q(),b=q(),h2=mul(mul(a,h),conj(b)),[ua,va]=swap(fu.w.map(x=>act(a,x)),fv.w.map(x=>act(b,x)),h2);
    for(let e=0;e<L;e++){eqQ(ur[e],fu.w[e]);eqQ(vr[e],fv.w[e]);eqQ(ua[e],act(a,up[e]));eqQ(va[e],act(b,vp[e]));}
    const upRaw=unfix(up,fu.t),vpRaw=unfix(vp,fv.t);
    for(let e=0;e<L;e++)if(!selected.has(e)){eqQ(upRaw[e],rawU[e]);eqQ(vpRaw[e],rawV[e]);}
    let total=0,budget=0;
    for(let p=0;p<faces.length;p++){
      const e=faces[p].find(e=>selected.has(e)),D=def(fu.w,p)+def(fv.w,p),Dp=def(up,p)+def(vp,p);
      eq(def(rawU,p),def(fu.w,p));eq(def(rawV,p),def(fv.w,p));
      if(e===undefined){eq(D,Dp);continue;}
      const anchor=anchors.get(e),Da=def(fu.w,anchor)+def(fv.w,anchor);
      if(p===anchor){eq(def(up,p),def(fv.w,p));eq(def(vp,p),def(fu.w,p));eq(D,Dp);continue;}
      check(Math.abs(Dp-D)<=6*Da+2*D+2e-11);
      total+=Dp-D;budget+=6*Da+2*D;
    }
    check(Math.abs(total)<=budget+1e-10);
  }
  return {status:"PASS",checks,maxResidual,anchors:anchors.size};
}
console.log(JSON.stringify(run(), null, 2));
