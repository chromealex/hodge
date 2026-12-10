/* QM-89: deterministic graph and quaternion controls, no Wilson Gibbs simulation. */
function run(){
 let seed=0x891ff53a,checks=0,maxResidual=0;
 function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296;}
 function check(b){checks++;if(!b)throw Error("check "+checks);}
 function eq(a,b){const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);check(r<3e-12);}
 const id=[1,0,0,0],norm=a=>Math.hypot(...a),conj=a=>[a[0],-a[1],-a[2],-a[3]];
 const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
 const act=(a,b)=>mul(mul(a,b),conj(a)),eqQ=(a,b)=>a.forEach((v,i)=>eq(v,b[i]));
 function q(){let a;do{a=Array.from({length:4},()=>2*rand()-1);}while(norm(a)>1||norm(a)<1e-8);return a.map(x=>x/norm(a));}
 const N=4,V=N**4,L=4*V,step=[1,N,N*N,N**3],shift=(v,d)=>Math.floor(v/step[d])%N===N-1?v-(N-1)*step[d]:v+step[d];
 const edges=Array.from({length:L},(_,e)=>[Math.floor(e/4),shift(Math.floor(e/4),e%4)]),adj=Array.from({length:V},()=>[]);
 for(let e=0;e<L;e++){const[x,y]=edges[e];adj[x].push([y,e]);adj[y].push([x,e]);}
 const tree=new Set(),parent=new Map([[0,null]]),bfs=[0];
 for(let i=0;i<bfs.length;i++)for(const[y,e]of adj[bfs[i]])if(!parent.has(y)){parent.set(y,[bfs[i],e]);tree.add(e);bfs.push(y);}
 check(tree.size===V-1);
 const chords=edges.map((_,e)=>e).filter(e=>!tree.has(e)),cuts=new Map();
 for(const f of tree){
   const A=new Set([0]),queue=[0];for(let i=0;i<queue.length;i++)for(const[y,e]of adj[queue[i]])if(e!==f&&tree.has(e)&&!A.has(y)){A.add(y);queue.push(y);}
   const cross=e=>A.has(edges[e][0])!==A.has(edges[e][1]);
   const others=chords.filter(cross);check(others.length>=2);cuts.set(f,{A,others});
 }
 const witness=new Map();for(const[f,{A,others}]of cuts)for(const j of others)if(!witness.has(j))witness.set(j,{f,A,e:others.find(e=>e!==j)});
 check(witness.size===chords.length);
 for(let trial=0;trial<70;trial++){
   const j=chords[Math.floor(rand()*chords.length)],{f,A,e}=witness.get(j);
   const fromA=i=>A.has(edges[i][0]),ori=(w,i)=>fromA(i)?w[i]:conj(w[i]),setOri=(w,i,u)=>{w[i]=fromA(i)?u:conj(u);};
   const w=Array.from({length:L},(_,i)=>tree.has(i)?id:q()),h=q(),k=q();
   function gauge(w,b){return w.map((u,i)=>mul(mul(A.has(edges[i][0])?id:b,u),conj(A.has(edges[i][1])?id:b)));}
   function pivot(w,h){
     const a=ori(w,e),z=gauge(w,a);
     eqQ(z[e],id);eqQ(ori(z,f),conj(a));
     setOri(z,f,act(h,ori(z,f)));
     const out=gauge(z,ori(z,f));
     for(const i of tree)eqQ(out[i],id);
     return out;
   }
   function local(w,k){const v=w.slice();setOri(v,j,act(k,ori(w,j)));return v;}
   const a=ori(w,e),ap=act(h,a),p=mul(conj(a),ap),b=ori(w,j);
   const wp=pivot(w,h);
   eqQ(ori(wp,e),ap);eqQ(ori(wp,j),mul(b,p));
   const back=pivot(wp,conj(h));for(let i=0;i<L;i++)eqQ(back[i],w[i]);
   const z=pivot(local(pivot(local(w,conj(k)),h),k),conj(h));
   const c=mul(mul(mul(k,p),conj(k)),conj(p));
   for(let i=0;i<L;i++)if(i!==j)eqQ(z[i],w[i]);
   eqQ(ori(z,j),mul(b,c));
 }
 // Explicit local trace change in a theta graph, and uniform small-angle bound.
 for(let i=0;i<10000;i++){
   const a=q(),h=q(),k=q(),b=q(),p=mul(conj(a),act(h,a)),c=mul(mul(mul(k,p),conj(k)),conj(p));
   check(norm(c.map((x,j)=>x-id[j]))<=4*norm(a.slice(1))+1e-12);
   eqQ(mul(mul(b,c),conj(c)),b);
 }
 const a=[0,1,0,0],h=[Math.SQRT1_2,0,0,Math.SQRT1_2],p=mul(conj(a),act(h,a)),k=[Math.cos(Math.PI/8),Math.sin(Math.PI/8),0,0],c=mul(mul(mul(k,p),conj(k)),conj(p));
 check(Math.abs(c[0]-1)>0.1);eqQ(mul(conj(c),c),id);
 return {status:"PASS",checks,maxResidual,chords:chords.length,cuts:cuts.size};
}
console.log(JSON.stringify(run(), null, 2));
