// QM-32 deterministic Fourier and quaternion expansion controls.
let seed=20261210;function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),add=(a,b)=>a.map((v,i)=>v+b[i]),sc=(a,t)=>a.map(v=>v*t),sub=(a,b)=>a.map((v,i)=>v-b[i]),norm=a=>Math.hypot(...a),sum=a=>a.reduce((s,v)=>s+v,0),zero=[0,0,0],ds=[0,1,2].flatMap(i=>[-1,1].map(s=>zero.map((v,j)=>i===j?s:0))),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],mul=(a,b)=>{let x=a.slice(1),y=b.slice(1);return [a[0]*b[0]-dot(x,y),...add(add(sc(y,a[0]),sc(x,b[0])),cross(x,y))]},exp=x=>{let l=norm(x);return [Math.cos(l),...sc(x,l?Math.sin(l)/l:1)]},conj=q=>[q[0],...sc(q.slice(1),-1)],vec=()=>zero.map(()=>2*rnd()-1);
let fourier=0,ray=0,quadratic=0,quartic=0,cusp=0;
for(let N of [6,8,10,12,16,24,32]){
 const sites=[];for(let x=0;x<N;x++)for(let y=0;y<N;y++)for(let z=0;z<N;z++)sites.push([x,y,z]);
 let even=sites.filter(a=>sum(a)%2===0),odd=sites.filter(a=>sum(a)%2===1);
 for(let mode of [[1,0,0],[1,1,0],[1,2,3],[2,0,0],[0,0,0]]){
  const f=a=>Math.cos(2*Math.PI*dot(a,mode)/N),g=a=>sum(ds.map(d=>f(add(a,d)))),v=6-(2*sum(mode.map(m=>Math.cos(2*Math.PI*m/N))))**2/6;
  for(let a of even){let lhs=6*f(a)-sum(ds.map(d=>g(add(a,d))))/6;if(Math.abs(lhs-v*f(a))>1e-10)throw Error("symbol");fourier++;}
  let E=sum(odd.map(a=>{let x=ds.map(d=>f(add(a,d))),m=sum(x)/6;return sum(x.map(v=>(v-m)**2))})),V=sum(even.map(a=>f(a)**2));
  if(Math.abs(E-v*V)>1e-9*Math.max(1,V))throw Error("energy");ray++;
 }
}
for(let t=0;t<500;t++){
 const xs=Array.from({length:6},vec),mean=sc(xs.reduce(add,zero),1/6),expected=sum(xs.map(x=>norm(sub(x,mean))**2))/2,h=1e-3,A=xs.map(x=>exp(sc(x,h))).reduce(add,[0,0,0,0]);
 if(Math.abs((6-norm(A))/h**2-expected)>2e-6)throw Error("quadratic");quadratic++;
 let vs=Array.from({length:4},vec),eps=.005,U=vs.map(x=>exp(sc(x,eps))),V=U.slice(1).flatMap(u=>[mul(mul(u,U[0]),conj(u)),mul(mul(conj(u),U[0]),u)]),expected4=sum(vs.slice(1).map(x=>4*norm(cross(x,vs[0]))**2));
 let actual=(6-norm(V.reduce(add,[0,0,0,0])))/eps**4;
 if(Math.abs(actual-expected4)>0.01*Math.max(1,expected4))throw Error("quartic");quartic++;
}
for(let beta of [.1,1,3,10,100]){
 let h=1e-6/beta,t=beta*2*Math.sin(h/2),v=-t+1.5*Math.log1p(t);
 if(Math.abs(v/h-beta/2)>1e-5*beta)throw Error("cusp");cusp++;
}
console.log(JSON.stringify({status:"PASS",fourier,ray,quadratic,quartic,cusp,total:fourier+ray+quadratic+quartic+cusp,lambdaN64:6-(4+2*Math.cos(2*Math.PI/64))**2/6}));
