// Finite group exact low-spin twirls, radial quadrature and quaternion controls; not Wilson simulation.
function main(){
 let checks=0,maxResidual=0; const ok=(b,m)=>{if(!b)throw Error(m);checks++},near=(a,b,m,t=1e-9)=>{const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<t,m+": "+a+" vs "+b)};
 const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e],conj=([a,b,c,d])=>[a,-b,-c,-d],I=[1,0,0,0],prod=a=>a.reduce(mul,I),ch=(p,d)=>d===1?1:d===2?2*p[0]:4*p[0]**2-1;
 const G=[];for(let i=0;i<4;i++)for(const s of [-1,1])G.push(Array.from({length:4},(_,j)=>j===i?s:0));for(let m=0;m<16;m++)G.push(Array.from({length:4},(_,i)=>(m>>i&1?.5:-.5)));
 let seed=8301;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const rand=()=>{const a=Array.from({length:4},()=>2*rng()-1);return a.map(v=>v/Math.hypot(...a))};
 for(let trial=0;trial<4;trial++){
  const U=Array.from({length:4},rand),V=Array.from({length:4},rand),P=prod(U),Q=prod(V);
  for(const s of [[1,0,0,0],[1,1,0,0],[1,0,1,0]]){
   const b=s.reduce((n,x,i)=>n+(x!==s[(i+3)%4]),0),active=s.map((x,i)=>x!==s[(i+3)%4]),ix=active.map((x,i)=>x?i:-1).filter(x=>x>=0);
   const W=V.map(v=>G.map(g=>G.map(h=>mul(mul(g,v),conj(h)))));
   const sums=Array.from({length:3},()=>Array(3).fill(0)),total=24**b;
   for(let z=0;z<total;z++){let k=z,a=[0,0,0,0];for(const i of ix){a[i]=k%24;k=Math.floor(k/24);}const w=W.map((v,i)=>v[a[i]][a[(i+1)%4]]),p=prod(U.map((u,i)=>s[i]?w[i]:u)),q=prod(U.map((u,i)=>s[i]?u:w[i]));for(let d=1;d<=3;d++)for(let e=1;e<=3;e++)sums[d-1][e-1]+=ch(p,d)*ch(q,e)/total;}
   for(let d=1;d<=3;d++)for(let e=1;e<=3;e++)near(sums[d-1][e-1],d===e?ch(P,d)*ch(Q,d)/d**b:0,"switch character");
  }
 }
 for(const beta of [.1,1,10,100,1000,10000]){
  let Z=0,Z2=0;const N=65536,limit=Math.min(Math.PI,Math.sqrt(100/beta)),h=limit/N;
  for(let i=0;i<N;i++){const t=(i+.5)*h,w=2/Math.PI*Math.sin(t)**2*h;Z+=w*Math.exp(-beta*2*Math.sin(t/2)**2);Z2+=w*Math.exp(-2*beta*2*Math.sin(t/2)**2);}
  const c=Math.sqrt(Math.PI)/(4*Math.PI)*(Math.PI**2/2)**1.5*2; // loose cap estimate
  ok(Z<=Math.min(1,c*beta**-1.5)+1e-8,"radial bound");ok(Z2<=Math.min(1,c*(2*beta)**-1.5)+1e-8,"radial bound2");
 }
 for(let trial=0;trial<300;trial++){
   const U=Array.from({length:4},rand),V=Array.from({length:4},rand),H=[];
   for(let s=0;s<16;s++)H.push(prod(U.map((u,i)=>s>>i&1?u:V[i]))[0]+prod(U.map((u,i)=>s>>i&1?V[i]:u))[0]);
   const C=Array.from({length:16},(_,m)=>H.reduce((a,v,s)=>{let b=m&s,k=0;while(b){b&=b-1;k++;}return a+v*(k%2?-1:1)/16;},0));
   for(let m=0;m<16;m++){let b=m,k=0;while(b){b&=b-1;k++;}if(k%2)near(C[m],0,"odd coupling");}
   for(let s=0;s<16;s++)near(C.reduce((a,v,m)=>{let b=m&s,k=0;while(b){b&=b-1;k++;}return a+v*(k%2?-1:1);},0),H[s],"Walsh recovery");
 }
 for(const t of [.1,.3,.8,1.2]){
  const a=[t,t,-t,-t],c=a.map(Math.cos),s=a.map(Math.sin);
  const j=(i,k)=>-2*s[i]*s[k]*c.reduce((v,x,l)=>v*(l===i||l===k?1:x),1);
  ok(j(0,1)*j(1,2)*j(0,2)<0,"triangle frustration");
 }
 return {status:"PASS",checks,maxResidual};
}
console.log(JSON.stringify(main(),null,2));
