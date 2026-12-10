/* QM-85: auxiliary deterministic checks; not a Wilson Gibbs simulation. */
function run() {
  let seed=0x9e3779b9, checks=0, maxResidual=0;
  function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296;}
  function check(x){checks++;if(!x)throw Error("check "+checks);}
  function eq(a,b){const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);check(r<2e-12);}
  const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), norm=a=>Math.hypot(...a);
  const conj=a=>[a[0],-a[1],-a[2],-a[3]];
  const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
  const q=()=>{let a;do{a=Array.from({length:4},()=>2*rand()-1);}while(norm(a)>1||norm(a)<1e-8);const n=norm(a);return a.map(v=>v/n);};
  const trace=a=>a.reduce(mul,[1,0,0,0])[0];
  const basis=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>+(i===j)));
  const bits=(m,i)=>(m>>i)&1;
  for(let n=0;n<200;n++){
    const u=Array.from({length:4},q),v=Array.from({length:4},q),g=Array.from({length:4},q);
    function h(m,gs){const w=v.map((a,i)=>mul(mul(gs[i],a),conj(gs[(i+1)%4])));return trace(u.map((a,i)=>bits(m,i)?w[i]:a))+trace(w.map((a,i)=>bits(m,i)?u[i]:a));}
    const orig=trace(u)+trace(v);
    eq(h(0,g),orig);eq(h(15,g),orig);
    for(let m=1;m<15;m++){
      let transitions=0;
      for(let x=0;x<4;x++)if(bits(m,x)!==bits(m,(x+3)%4)){
        transitions++;
        const f=a=>h(m,g.map((v,i)=>i===x?a:v));
        const c=basis.map(f);check(norm(c)<=2+1e-12);
        for(const a of basis){eq(f(a.map(v=>-v)),-f(a));}
        for(let i=0;i<5;i++){const a=q();eq(f(a),dot(c,a));}
      }
      check(transitions===2||transitions===4);
    }
  }
  for(const N of [4,8]){
    const V=N**4, step=[1,N,N*N,N**3], shift=(v,d)=>Math.floor(v/step[d])%N===N-1?v-(N-1)*step[d]:v+step[d];
    const faces=[], count=new Uint32Array(V);
    for(let v=0;v<V;v++)for(let d=0;d<4;d++)for(let e=d+1;e<4;e++){
      const vs=[v,shift(v,d),shift(shift(v,d),e),shift(v,e)];
      faces.push({vs,edges:[4*v+d,4*vs[1]+e,4*vs[3]+d,4*v+e]});
      check(new Set(vs).size===4);for(const x of vs)count[x]++;
    }
    for(const c of count)check(c===24);
    for(let trial=0;trial<5;trial++){
      const E=Array.from({length:4*V},()=>rand()<0.5), partial=faces.filter(f=>{const n=f.edges.reduce((a,e)=>a+Number(E[e]),0);return n>0&&n<4;});
      const used=new Set();let k=0;
      for(const f of partial)if(f.vs.every(x=>!used.has(x))){k++;for(const x of f.vs){check(!used.has(x));used.add(x);}}
      check(96*k>=partial.length);
      for(const f of partial)check(f.vs.some(x=>used.has(x)));
    }
  }
  for(let n=0;n<1000;n++){
    const w=Array.from({length:16},()=>Math.exp(12*(rand()-.5))),sum=w.reduce((a,b)=>a+b),p=w.map(v=>v/sum),r=p.map((v,i)=>p[i^1]/v),H=Array.from({length:16},()=>0);
    for(let i=0;i<16;i+=2){H[i]=2*rand()-1;H[i+1]=-H[i];}
    const E=f=>p.reduce((s,v,i)=>s+v*f(r[i],i),0),a=7/64;
    const A=E(r=>Math.min(1,r)), B=E(r=>Math.sqrt(r)), M=E(r=>r**a);
    eq(E(r=>r),1);eq(M,E(r=>r**(1-a)));
    check(A<=B+1e-12);check(B<=M+1e-12);
    eq(A,1-p.reduce((s,v,i)=>s+Math.abs(v-p[i^1]),0)/2);
    eq(E((r,i)=>Math.min(1,r)*H[i]),0);
    eq(E((r,i)=>H[i]),E((r,i)=>Math.max(0,1-r)*H[i]));
    eq(E((r,i)=>H[i]),E((r,i)=>(1-r)*H[i])/2);
  }
  return {status:"PASS",checks,maxResidual};
}
console.log(JSON.stringify(run(), null, 2));
