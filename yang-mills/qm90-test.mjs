/* QM-90: deterministic quaternion, character quadrature and graph controls. */
function run(){
 let seed=0x900f6ab3,checks=0,maxResidual=0;
 function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296;}
 function check(b){checks++;if(!b)throw Error("check "+checks);}
 function eq(a,b){const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);check(r<3e-12);}
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),norm=a=>Math.hypot(...a),sub=(a,b)=>a.map((x,i)=>x-b[i]),id=[1,0,0,0];
 const conj=a=>[a[0],-a[1],-a[2],-a[3]];
 const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
 const act=(a,b)=>mul(mul(a,b),conj(a));
 function q(){let a;do{a=Array.from({length:4},()=>2*rand()-1);}while(norm(a)>1||norm(a)<1e-8);return a.map(x=>x/norm(a));}
 for(let i=0;i<20000;i++){
   const a=q(),h=q(),k=q(),l=q(),b=q(),A=q(),r=norm(a.slice(1)),p=mul(conj(a),act(h,a)),s=norm(p.slice(1)),c=mul(act(k,p),conj(p)),z=act(l,c);
   const v=act(h,a);
   eq(p[0],1-r*r+dot(a.slice(1),v.slice(1)));
   eq(c[0],1-s*s+dot(p.slice(1),act(k,p).slice(1)));
   eq(z[0],c[0]);eq(norm(z),1);
   check(norm(sub(z,id))<=4*r+1e-12);
   const bp=mul(b,z),delta=norm(sub(bp,b)),d=1-dot(b,A),da=1-a[0],loss=dot(b,A)-dot(bp,A);
   eq(dot(sub(b,bp),b),delta*delta/2);
   check(Math.abs(loss)<=delta*Math.sqrt(2*d)+delta*delta/2+1e-12);
   check(Math.abs(loss)<=32*da+d+1e-12);
 }
 const M=96;
 for(const r of [0,.001,.02,.1,.3,.5,.7071067811865476,.9,1]){
   let moment=0,first=0,def=0;const ev=Array(32).fill(0);
   for(let i=0;i<M;i++){
     const t=-1+2*(i+.5)/M,x=1-r*r*(1-t),s2=Math.max(0,1-x*x);
     moment+=s2/M;
     for(let j=0;j<M;j++){
       const u=-1+2*(j+.5)/M,y=1-s2*(1-u),w=1/(M*M);
       first+=w*y;def+=w*(1-Math.abs(y));
       let a=1,b=2*y;
       for(let d=2;d<=32;d++){
         const val=b/d;
         check(Math.abs(val)<=1-(2/3)*(1-Math.abs(y))+1e-10);
         ev[d-1]+=w*val;
         [a,b]=[b,2*y*b-a];
       }
     }
   }
   check(Math.abs(moment-(2*r*r-4*r**4/3))<=r**4/(3*M*M)+1e-12);
   eq(first,1-moment);
   check(def>=moment/4-1e-12);
   for(let d=2;d<=32;d++)check(Math.abs(ev[d-1])<=1-r*r/9+1e-9);
 }
 // Verify the local leaf-tree witness on a periodic 4D torus.
 for(const N of [4,6]){
   const V=N**4,L=4*V,step=[1,N,N*N,N**3],shift=(v,d)=>Math.floor(v/step[d])%N===N-1?v-(N-1)*step[d]:v+step[d];
   const edges=Array.from({length:L},(_,e)=>[Math.floor(e/4),shift(Math.floor(e/4),e%4)]),adj=Array.from({length:V},()=>[]);
   for(let e=0;e<L;e++){const[x,y]=edges[e];adj[x].push([y,e]);adj[y].push([x,e]);}
   for(let axis=0;axis<4;axis++){
     const x=0,j=axis,ds=[0,1,2,3].filter(d=>d!==axis),d=ds[0],e=ds[1],y=shift(x,d),z=shift(x,e),w=shift(y,e);
     const f=d,a=e,detour=[4*y+e,4*z+d];
     const par=Array.from({length:V},(_,i)=>i),tree=new Set();
     function root(i){while(par[i]!==i)i=par[i];return i;}
     function add(k){const[u,v]=edges[k],p=root(u),q=root(v);if(p===q)return false;par[p]=q;tree.add(k);return true;}
     check(edges[detour[0]][1]===w&&edges[detour[1]][1]===w);
     for(const k of detour)check(add(k));
     for(let k=0;k<L;k++)if(!edges[k].includes(x)&&!tree.has(k))add(k);
     check(tree.size===V-2);check(add(f));check(tree.size===V-1);
     check(!tree.has(a)&&!tree.has(j));eq(adj[x].filter(([,k])=>tree.has(k)).length,1);
   }
 }
 const c0=4/(3*Math.PI*Math.E),C=8/(3*Math.PI*c0)*7**1.5,eps=Math.min(.5,(1/(2*C))**(1/3));
 check(C*eps**3<=.5+1e-15);
 for(const beta of [1,8,32,128]){
   const t=eps/Math.sqrt(beta),cap=2/Math.PI*(Math.asin(t)-t*Math.sqrt(1-t*t));
   check(cap<=8/(3*Math.PI)*t**3+1e-15);
   check((1+6*beta)**1.5/c0*cap<=.5+1e-10);
 }
 return {status:"PASS",checks,maxResidual};
}
console.log(JSON.stringify(run(), null, 2));
