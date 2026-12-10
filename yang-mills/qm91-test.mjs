/* QM-91: auxiliary local geometry, quadrature and finite product block controls. */
function run(){
 let checks=0,maxResidual=0,seed=0x91e73ad2;
 function check(b){checks++;if(!b)throw Error("check "+checks);}
 function eq(a,b){const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);check(r<1e-10);}
 function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296;}
 const B=16*Math.PI**3/3,Cp=Math.PI**2/2,D=32*B*B/(3*Math.PI);
 const c=Math.PI/(32*Math.E*(2*B+2*Cp*D)),c0=4/(3*Math.PI*Math.E),C=8*7**1.5/(3*Math.PI*c0),eps=Math.min(.5,(2*C)**(-1/3));
 check(c>0&&eps>0);check(C*eps**3<=.5+1e-15);
 for(const beta of [1,2,8,32,128,1024,1e6]){
   const delta=eps/(1+6*beta);
   check(delta<=eps/Math.sqrt(beta));check(6*beta*delta<=1);
   check(c*delta**4>0);
   let z=0,dz=0,vol=0;const n=4096;
   for(let i=0;i<n;i++){const t=delta*(i+.5)/n,w=2/Math.PI*Math.sin(t)**2*delta/n;
     z+=w*(1-(t/delta)**2)**2;dz+=w*(4*t/delta**2*(1-(t/delta)**2))**2;vol+=w;}
   check(z>=delta**3/B);check(vol<=2*delta**3/(3*Math.PI));check(dz/z**2<=D*delta**(-5));
   for(let i=0;i<2000;i++){
      const r=eps/Math.sqrt(beta)+(1-eps/Math.sqrt(beta))*rand(),t=.5*rand(),x=1-r*r*(1-t),s2=1-x*x;
      check(s2>=r*r/2-1e-15);
      const theta=delta*rand(),y=Math.cos(theta);
      check(1-y<=2*s2+1e-15);
      if(theta>1e-9)check(Math.PI/(4*s2*Math.sin(theta))>=Math.PI/(4*delta));
   }
 }
 for(const N of [4,5,8]){
   const V=N**4,L=4*V,step=[1,N,N*N,N**3],shift=(v,d)=>Math.floor(v/step[d])%N===N-1?v-(N-1)*step[d]:v+step[d];
   const incident=Array.from({length:L},()=>new Set());
   for(let v=0;v<V;v++)for(let d=0;d<4;d++)for(let e=d+1;e<4;e++){
     const face=[4*v+d,4*shift(v,d)+e,4*shift(v,e)+d,4*v+e];
     const key=face.join(":");for(const i of face)incident[i].add(key);
   }
   for(let x=0;x<V;x++)for(let mu=0;mu<4;mu++){
      const [d,e]=[0,1,2,3].filter(i=>i!==mu),j=4*x+mu,i=4*shift(x,e)+d;
      check(incident[j].size===6&&incident[i].size===6);
      check([...incident[j]].every(p=>!incident[i].has(p)));
      check(i!==j);
   }
 }
 // Finite product-law Q K Q calculation; K has good-state gap gamma, identity on bad states.
 for(let trial=0;trial<1000;trial++){
   const p=.5+.5*rand(),g=rand(),q=.1+.8*rand(),f=Array.from({length:4},()=>2*rand()-1),pa=[p,1-p],pb=[q,1-q];
   const bar=[0,1].map(b=>pa[0]*f[b]+pa[1]*f[b+2]),mean=pb[0]*bar[0]+pb[1]*bar[1];
   const norm=pa.reduce((v,a,i)=>v+a*pb.reduce((s,b,j)=>s+b*(f[2*i+j]-mean)**2,0),0);
   const inner=pb.reduce((s,b,j)=>s+b*(bar[j]-mean)*(1-p*g)*(bar[j]-mean),0);
   const within=pa.reduce((v,a,i)=>v+a*pb.reduce((s,b,j)=>s+b*(f[2*i+j]-bar[j])**2,0),0);
   eq(norm-inner,within+p*g*pb.reduce((s,b,j)=>s+b*(bar[j]-mean)**2,0));
   check(norm-inner>=p*g*norm-1e-12);
 }
 return {status:"PASS",checks,maxResidual,referenceConstant:c,epsilon:eps};
}
console.log(JSON.stringify(run(), null, 2));
