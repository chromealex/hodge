/* QM-93 deterministic auxiliary checks. */
function run(){
 let checks=0,maxResidual=0,seed=931421;
 function check(b){checks++;if(!b)throw Error("check "+checks)}
 function eq(a,b){const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);check(r<2e-11)}
 function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296}
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),norm=a=>Math.hypot(...a),conj=a=>[a[0],-a[1],-a[2],-a[3]];
 const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
 const ns=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]].map(v=>v.map(t=>t/Math.sqrt(3))),U=ns.map(n=>[0,...n]);
 const rot=(n,v)=>v.map((x,j)=>2*dot(n,v)*n[j]-x);
 for(let i=0;i<4;i++){eq(norm(ns[i]),1);for(let j=i+1;j<4;j++)eq(dot(ns[i],ns[j]),-1/3)}
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)eq(ns.reduce((s,n)=>s+n[i]*n[j],0),i===j?4/3:0);
 const plaq=(a,b)=>mul(mul(mul(a,b),conj(a)),conj(b))[0];
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)eq(plaq(U[i],U[j]),-7/9);
 for(let i=0;i<4;i++){
   const grad=Array(3).fill(0);
   for(let j=0;j<4;j++)if(j!==i)for(let k=0;k<3;k++)grad[k]+=4*(ns[i][k]-dot(ns[i],ns[j])*ns[j][k]);
   grad.forEach((g,k)=>eq(g,32/3*ns[i][k]));
 }
 // Exact local first variation: differentiate the four oriented factors for each incident face.
 for(const N of [4,5]){
 const V=N**4,L=4*V,step=[1,N,N*N,N**3],shift=(v,d)=>Math.floor(v/step[d])%N===N-1?v-(N-1)*step[d]:v+step[d];
 const inc=Array.from({length:L},()=>[]);
 for(let v=0;v<V;v++)for(let d=0;d<4;d++)for(let e=d+1;e<4;e++){
   const ids=[4*v+d,4*shift(v,d)+e,4*shift(v,e)+d,4*v+e];
   ids.forEach((id,k)=>inc[id].push([ids,k]));
 }
 for(let id=0;id<L;id++){
   eq(inc[id].length,6);
   for(let k=0;k<3;k++){
     const gen=[0,0,0,0];gen[k+1]=1;let grad=0;
     for(const [ids,pos] of inc[id]){
       const f=ids.map((e,i)=>i<2?U[e%4]:conj(U[e%4]));
       const d=mul(gen,U[id%4]);f[pos]=pos<2?d:conj(d);
       grad-=f.reduce(mul,[1,0,0,0])[0];
     }eq(grad,0);
   }
 }
 // All lattice momenta, test random complex adjoint vectors via exact Fourier identity.
 for(let p=0;p<V;p++){
   const a=Array.from({length:3},()=>2*rand()-1),b=Array.from({length:3},()=>2*rand()-1),scale=Math.hypot(...a,...b);
   for(let i=0;i<3;i++){a[i]/=scale;b[i]/=scale}
   let energy=0,formula=0,total=0,minsum=0;
   for(let mu=0;mu<4;mu++){
     const t=dot(ns[mu],a)**2+dot(ns[mu],b)**2,theta=2*Math.PI*(Math.floor(p/step[mu])%N)/N,co=Math.cos(theta),si=Math.sin(theta),ar=rot(ns[mu],a),br=rot(ns[mu],b);
     total+=t;minsum+=Math.min(t,1-t);
     energy+=a.reduce((s,v,k)=>s+(v-co*ar[k]+si*br[k])**2+(b[k]-si*ar[k]-co*br[k])**2,0);
     formula+=2-2*co*(2*t-1);
   }
   eq(total,4/3);eq(energy,formula);check(minsum>=1/3-1e-12);check(energy>=4/3-1e-12);
 }
 }
 // Four radial directions: exact action difference from trigonometric identity.
 for(let it=0;it<3000;it++){
   const t=Array.from({length:4},()=>2*rand()-1),w=U.map((u,i)=>[Math.sin(t[i]),...u.slice(1).map(x=>x*Math.cos(t[i]))]);let s=0,pred=0;
   for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){s+=1-plaq(w[i],w[j]);pred+=16/9*Math.cos(t[i])**2*Math.cos(t[j])**2}
   eq(s,pred);
   const v=Array.from({length:4},()=>2*rand()-1),h=1e-3;
   const val=v=>{let s=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)s+=16/9*Math.cos(v[i])**2*Math.cos(v[j])**2;return s};
   const second=2*(val(v.map(x=>h*x))-32/3)/h**2;
   check(Math.abs(second+32/3*dot(v,v))<=1e-4);
 }
 return {status:"PASS",checks,maxResidual};
}
console.log(JSON.stringify(run(),null,2));
