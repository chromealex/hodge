/* QM-94 deterministic auxiliary checks. */
function run(){
 let checks=0,maxResidual=0,seed=94127;
 function check(b){checks++;if(!b)throw Error("check "+checks)}
 function eq(a,b,tol=2e-10){const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);check(r<tol)}
 function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296}
 const C0=4+4*Math.PI*Math.PI/3,C1=4/3;
 for(let i=0;i<20000;i++){
   const k=6+1000*rand(),s=-1+1.5*rand(),W=k*k*(1-s*s)/4-1.5*k*s;
   check(W+1e-10>=.75*k*(1-s));
   const x=-1+2*rand(),v=2*rand()-1,d=2*rand()-1,t=Math.PI*Math.max(0,Math.min(.5,x)),dt=x>0&&x<.5?Math.PI:0;
   const eta=Math.cos(t),chi=Math.sin(t),ep=-chi*dt,cp=eta*dt;
   eq((ep*v+eta*d)**2+(cp*v+chi*d)**2,d*d+dt*dt*v*v);
 }
 for(const k of [0,.5,2,5.99,6,8,16,64,256,1024]){
   for(const t of [-k,-k/2,-k/4,0,k/4,1,-1]){
     for(const a of [-.8,.1,.9]){
       let mass=0,energy=0,slack=0,ibp=0,rhs=0,ground=0;
       const M=8192,expRate=k+2*t;
       for(let i=0;i<M;i++){
         const theta=Math.PI*(i+.5)/M,s=Math.cos(theta),r=Math.sin(theta),P=1+a*s,dp=a+t*P,w=r*r*Math.exp(expRate*s-Math.abs(expRate));
         mass+=w*P*P;energy+=w*r*r*dp*dp;slack+=w*k*(1-s)*P*P;
         ibp+=w*k*r*r*P*P;rhs+=w*(3*s*P*P-2*r*r*P*dp);
         ground+=w*(r*r*(a+(t+k/2)*P)**2+(k*k*r*r/4-1.5*k*s)*P*P);
       }
       eq(ibp/mass,rhs/mass,2e-9);eq(ground/mass,energy/mass,2e-9);
       check(slack/mass<=C0+C1*energy/mass+1e-9);
     }
   }
 }
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),norm=a=>Math.hypot(...a);
 function q(){let a;do{a=Array.from({length:4},()=>2*rand()-1);}while(norm(a)>1||norm(a)<1e-8);return a.map(x=>x/norm(a));}
 for(let i=0;i<10000;i++){
   const b=q(),B=Array.from({length:6},q),A=Array.from({length:4},(_,j)=>B.reduce((s,v)=>s+v[j],0)),r=norm(A);
   const D=B.reduce((s,v)=>s+1-dot(b,v),0),sigma=6-r,delta=r-dot(b,A);
   eq(D,sigma+delta);check(delta>=-1e-12&&sigma>=-1e-12);
   let pair=0;for(let j=0;j<6;j++)for(let l=j+1;l<6;l++)pair+=B[j].reduce((s,x,m)=>s+(x-B[l][m])**2,0);
   eq(pair,(6+r)*sigma);
   const w=B.reduce((s,v)=>s+4*(1-dot(b,v))+3*Math.sqrt(Math.max(0,1-dot(b,v)**2)),0);
   check(w<=4*D+3*Math.sqrt(12*D)+1e-12);
 }
 for(const N of [4,5,8]){
   const V=N**4,step=[1,N,N*N,N**3],shift=(v,d,s=1)=>{const a=Math.floor(v/step[d])%N;return v+(((a+s+N)%N)-a)*step[d]};
   for(let x=0;x<V;x++)for(let mu=0;mu<4;mu++){
     const privateEdges=[];
     for(let nu=0;nu<4;nu++)if(nu!==mu)for(const s of [-1,1])privateEdges.push(4*shift(x,nu,s)+mu);
     check(new Set(privateEdges).size===6);check(!privateEdges.includes(4*x+mu));
   }
 }
 return {status:"PASS",checks,maxResidual,C0,C1};
}
console.log(JSON.stringify(run(),null,2));
