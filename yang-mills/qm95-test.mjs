/* QM-95 deterministic auxiliary controls. */
function run(){
 let checks=0,maxResidual=0,seed=95127;
 function check(b){checks++;if(!b)throw Error("check "+checks)}
 function eq(a,b,tol=3e-10){const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);check(r<tol)}
 function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296}
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),norm=a=>Math.hypot(...a),conj=a=>[a[0],-a[1],-a[2],-a[3]];
 const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
 const id=[1,0,0,0],exp=t=>[Math.cos(t),Math.sin(t),0,0],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 function q(){let a;do{a=Array.from({length:4},()=>2*rand()-1);}while(norm(a)>1||norm(a)<1e-8);return a.map(x=>x/norm(a));}
 const rows=[];
 for(const [N,m] of [[5,1],[8,1],[12,2],[16,3]]){
  const V=N**4,L=4*V,step=[1,N,N*N,N**3],shift=(v,d,s=1)=>{const a=Math.floor(v/step[d])%N;return v+(((a+s+N)%N)-a)*step[d]},phi=2*Math.PI*m/N,lambda=4*Math.sin(Math.PI/N)**2;
  const U=Array.from({length:L},(_,e)=>e%4===1?exp(phi*(Math.floor(e/4)%N)):id);
  const Fgrad=Array.from({length:L},()=>[0,0,0]),Sgrad=Array.from({length:L},()=>[0,0,0]),staples=Array.from({length:L},()=>[0,0,0,0]),D=new Float64Array(L);
  const g=x=>Math.cos(2*Math.PI*(x%N)/N),faces=[];
  for(let x=0;x<V;x++)for(let d=0;d<4;d++)for(let e=d+1;e<4;e++){
   const ids=[4*x+d,4*shift(x,d)+e,4*shift(x,e)+d,4*x+e],sgn=[1,1,-1,-1],f=ids.map((i,k)=>sgn[k]===1?U[i]:conj(U[i])),P=f.reduce(mul,id),flux=d===0&&e===1?phi:0;
   P.forEach((v,i)=>eq(v,exp(flux)[i]));faces.push({ids,sgn,d,e,flux});
   const weight=d===0&&e===1?g(x):0;
   for(let j=0;j<4;j++){
    const i=ids[j];D[i]+=1-P[0];
    const rest=[...f.slice(j+1),...f.slice(0,j)].reduce(mul,id);
    const B=sgn[j]===1?conj(rest):rest;
    eq(dot(U[i],B),P[0]);for(let k=0;k<4;k++)staples[i][k]+=B[k];
    for(let k=0;k<3;k++){
     const gen=[0,0,0,0];gen[k+1]=1;const du=mul(gen,U[i]),f2=f.slice();f2[j]=sgn[j]===1?du:conj(du);
     const diff=f2.reduce(mul,id)[0];
     Fgrad[i][k]+=weight*diff;Sgrad[i][k]-=diff;
    }
   }
  }
  let G=0,Q=0,T=0,H=0;
  for(let i=0;i<L;i++){
   const x=Math.floor(i/4),mu=i%4,b=U[i],A=staples[i],sig=6-norm(A),slack=norm(A)-dot(A,b);
   eq(norm(Sgrad[i]),0);eq(slack,0);eq(D[i],sig);eq(sig,mu<=1?2*(1-Math.cos(phi)):0);
   const p=mu===1?-Math.sin(phi)*(g(shift(x,0,-1))-g(x)):0;
   eq(Fgrad[i][0],p);eq(Fgrad[i][1],0);eq(Fgrad[i][2],0);
   G+=dot(Fgrad[i],Fgrad[i]);T+=sig*dot(Fgrad[i],Fgrad[i]);
  }
  for(const f of faces){
   const curl=f.ids.reduce((s,i,k)=>s+f.sgn[k]*Fgrad[i][0],0);
   Q+=curl*curl;H+=Math.cos(f.flux)*curl*curl;
   if(f.d!==0||f.e!==1)eq(curl,0);
  }
  check(G>0&&Q>0);eq(Q/G,lambda);eq(T/G,2*(1-Math.cos(phi)));eq(H/Q,Math.cos(phi));
  rows.push({N,m,defect:1-Math.cos(phi),dispersionToCurl:T/Q});
 }
 // Check the refined color-area Cauchy bound for arbitrary quaternion plaquette and transported tangents.
 for(let i=0;i<20000;i++){
  const P=q(),a=Array.from({length:4},()=>Array.from({length:3},()=>2*rand()-1)),B=[0,0,0],curl=[0,0,0];
  let s=0;for(let j=0;j<4;j++){s+=dot(a[j],a[j]);for(let k=0;k<3;k++)curl[k]+=a[j][k];for(let l=j+1;l<4;l++){const c=cross(a[j],a[l]);for(let k=0;k<3;k++)B[k]+=c[k]}}
  const defect=1-P[0],M=dot(B,B)/s,C=dot(curl,curl),exact=P[0]*C+2*dot(P.slice(1),B);
  check(exact>=C-defect*C-2*Math.sqrt(2*defect*s*M)-1e-12);check(M<=2.25*s+1e-12);
 }
 for(const N of [16,64,256,1024,4096,65536,1e6]){
  const beta=Math.log(N),m=Math.floor(N/(8*beta**.25)),phi=2*Math.PI*m/N,lambda=4*Math.sin(Math.PI/N)**2;
  check(m>=1&&m<N/4);check(phi>0&&phi<Math.PI/2);
  eq(2*(1-Math.cos(phi))/lambda,(Math.sin(Math.PI*m/N)/Math.sin(Math.PI/N))**2,1e-8);
 }
 return {status:"PASS",checks,maxResidual,rows};
}
console.log(JSON.stringify(run(),null,2));
