/* QM-87 auxiliary deterministic finite-orbit and latent-spin controls. */
function run(){
  let seed=0x875bba2c,checks=0,maxResidual=0;
  function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296;}
  function check(x){checks++;if(!x)throw Error("check "+checks);}
  function eq(a,b){const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);check(r<2e-11);}
  const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),norm=a=>Math.hypot(...a),id=[1,0,0,0];
  const sub=(a,b)=>a.map((x,i)=>x-b[i]);
  function q(){let a;do{a=Array.from({length:4},()=>2*rand()-1);}while(norm(a)>1||norm(a)<1e-8);const n=norm(a);return a.map(v=>v/n);}
  function cost(u,v,A,B){return dot(sub(u,v),sub(A,B));}
  const parity=(x)=>{let p=1;while(x){p=-p;x&=x-1;}return p;};
  for(let trial=0;trial<200;trial++){
    const n=1+trial%8,beta=0.1+4*rand(),edges=[];
    for(let i=0;i<n;i++){
      const u=q(),v=q(),Da=2-u[0]-v[0],faces=Array.from({length:5},()=>[q(),q()]);
      let delta=0,budget=30*Da;
      for(const [A,B] of faces){
        const D=2-dot(u,A)-dot(v,B),d=cost(u,v,A,B);
        eq(d,dot(u,A)+dot(v,B)-dot(v,A)-dot(u,B));
        check(Math.abs(d)<=6*Da+2*D+1e-12);delta+=d;budget+=2*D;
      }
      check(Math.abs(delta)<=budget+1e-12);edges.push({u,v,faces,delta});
    }
    const weights=[],states=1<<n;
    for(let mask=0;mask<states;mask++){
      let loss=0,original=0,newTrace=0;
      for(let i=0;i<n;i++){
        const {u,v,faces,delta}=edges[i],sw=(mask>>i)&1;
        if(sw)loss+=delta;
        for(const [A,B] of faces){
          original+=dot(u,A)+dot(v,B);newTrace+=dot(sw?v:u,A)+dot(sw?u:v,B);
        }
      }
      eq(loss,original-newTrace);weights.push(Math.exp(-beta*loss));
    }
    const Z=weights.reduce((a,b)=>a+b,0),productZ=edges.reduce((a,e)=>a*(1+Math.exp(-beta*e.delta)),1);
    eq(Z,productZ);
    for(let J=0;J<states;J++){
      let avg=0,prod=1;
      for(let m=0;m<states;m++)avg+=weights[m]*parity(J&m)/Z;
      for(let i=0;i<n;i++)if((J>>i)&1)prod*=Math.tanh(beta*edges[i].delta/2);
      eq(avg,prod);
    }
    for(let i=0;i<n;i++){
      const mean=edges[i].delta;
      const p=1/(1+Math.exp(-beta*mean));
      eq(p-(1-p),Math.tanh(beta*mean/2));
    }
    const t=edges.map(e=>beta*Math.abs(e.delta)),avg=t.reduce((a,b)=>a+b)/n;
    check(t.reduce((p,x)=>p*Math.tanh(x/2),1)<=Math.tanh(avg/2)**n+1e-12);
  }
  // Full spin enumeration: central latent spin z, n conditionally independent leaves.
  for(const n of [2,3,5,7])for(const coupling of [0.2,0.7,1.3,2]){
    const configs=[],states=1<<n;
    for(const z of [-1,1])for(let m=0;m<states;m++){
      const x=Array.from({length:n},(_,i)=>(m>>i)&1?1:-1);
      const w=Math.exp(coupling*z*x.reduce((a,b)=>a+b,0));configs.push({z,x,w});
    }
    const Z=configs.reduce((a,c)=>a+c.w,0);
    eq(Z,2*(2*Math.cosh(coupling))**n);
    for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
      eq(configs.reduce((a,c)=>a+c.w*c.x[i]/Z,0),0);
      eq(configs.reduce((a,c)=>a+c.w*c.x[i]*c.x[j]/Z,0),Math.tanh(coupling)**2);
    }
    let signed=0,expected=0;
    for(const a of configs)for(const b of configs){
      const prob=a.w*b.w/Z**2,H=(a.x[0]-b.x[0])*(a.x[n-1]-b.x[n-1]);
      const r0=coupling*(a.z-b.z)*(a.x[0]-b.x[0]),r1=coupling*(a.z-b.z)*(a.x[n-1]-b.x[n-1]);
      check(Math.abs(r0)<=4*coupling+1e-12);check(Math.abs(r1)<=4*coupling+1e-12);
      signed+=prob*H;expected+=prob*H*Math.tanh(r0/2)*Math.tanh(r1/2);
    }
    eq(signed,2*Math.tanh(coupling)**2);eq(expected,signed);
  }
  return {status:"PASS",checks,maxResidual};
}
console.log(JSON.stringify(run(), null, 2));
