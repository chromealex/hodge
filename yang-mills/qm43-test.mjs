// QM-43: finite-state conditional projection and gap arithmetic controls.
let pairs=0, graphs=0, constants=0;
const ck=x=>{if(!x)throw Error("QM43 assertion")};
const rho=b=>Math.expm1(3*b);
let seed=8193;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
for(const b of [0,.001,.02,.05,.1,.3,1])for(let q=0;q<200;q++){
 const a=[.01+rand(),.01+rand()],c=[.01+rand(),.01+rand()],w=Array.from({length:4},()=>b*rand());
 const p=w.map((v,k)=>Math.exp(-v)*a[k>>1]*c[k&1]),z=p.reduce((s,v)=>s+v,0);for(let k=0;k<4;k++)p[k]/=z;
 const m=[p[0]+p[1],p[2]+p[3]],n=[p[0]+p[2],p[1]+p[3]];
 const corr=Math.abs(p[0]*p[3]-p[1]*p[2])/Math.sqrt(m[0]*m[1]*n[0]*n[1]);
 ck(corr<=rho(b)+1e-12);pairs++;
 for(let j=0;j<4;j++){let i=j>>1,k=j&1;const ratio=p[j]/(m[i]*n[k]);ck(ratio>=Math.exp(-3*b)-1e-12&&ratio<=Math.exp(3*b)+1e-12);pairs++;}
 for(let j=0;j<8;j++){
  const f=p.map(()=>2*rand()-1), A=f.map((v,k)=>v-(p[k&1]*f[k&1]+p[2+(k&1)]*f[2+(k&1)])/n[k&1]),B=f.map((v,k)=>v-(p[k&2]*f[k&2]+p[(k&2)+1]*f[(k&2)+1])/m[k>>1]);
  const cross=p.reduce((s,v,k)=>s+v*2*A[k]*B[k],0),diag=p.reduce((s,v,k)=>s+v*(A[k]**2+B[k]**2),0);
  ck(cross+Math.min(1,rho(b))*diag>=-1e-12);pairs++;
 }
}
for(const N of [2,3,4,5,6])for(const b of [.005,.02,.05,.08])for(const cycle of [false,true]){
 const edges=Array.from({length:N-1},(_,i)=>[i,i+1]);if(cycle&&N>2)edges.push([0,N-1]);
 const D=Math.max(...Array.from({length:N},(_,i)=>edges.filter(e=>e.includes(i)).length)),size=2**N;
 const p=Array.from({length:size},(_,x)=>Math.exp(-b*edges.reduce((s,[i,j])=>s+(((x>>i)^(x>>j))&1),0)));
 const z=p.reduce((s,v)=>s+v,0);for(let x=0;x<size;x++)p[x]/=z;
 const apply=f=>f.map((v,x)=>{let r=0;for(let i=0;i<N;i++){const y=x^(1<<i);r+=p[y]/(p[x]+p[y])*(v-f[y]);}return r});
 for(let j=0;j<50;j++){const f=p.map(()=>2*rand()-1),g=apply(f),mean=p.reduce((s,v,x)=>s+v*f[x],0),form=p.reduce((s,v,x)=>s+v*f[x]*g[x],0),varf=p.reduce((s,v,x)=>s+v*(f[x]-mean)**2,0),square=p.reduce((s,v,x)=>s+v*g[x]**2,0);
 const c=1-D*rho(b);ck(square>=c*form-1e-11);graphs++;ck(form>=c*varf-1e-11);graphs++;}
}
for(const D of [1,2,3,4,6,12,24]){const b=Math.log1p(1/D)/3;ck(Math.abs(1-D*rho(b))<1e-12);constants++;}
const factor=Math.exp(-.12)*(1-6*rho(.02));ck(factor>.55&&factor<.56);constants++;
console.log(JSON.stringify({status:"PASS",pairs,graphs,constants,total:pairs+graphs+constants,factor,bcrit:Math.log1p(1/6)/3}));