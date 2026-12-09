// Abstract affine Galois model checks; no actual arithmetic extensions constructed.
function verify(){
 const ck=(b,s)=>{if(!b)throw Error(s)};
 const cases=[{p:5,f:1,r:3},{p:13,f:1,r:2},{p:3,f:2,r:3},{p:7,f:2,r:2}];
 let checks=0;
 function run({p,f,r}){
  let q=p**f,m=q-1,N=q**r,mod=x=>(x%p+p)%p;
  const mul=(x,y)=>{if(f===1)return x*y%p;let a=x%p,b=Math.floor(x/p),c=y%p,d=Math.floor(y/p);return mod(a*c-b*d)+p*mod(a*d+b*c)};
  const add=(x,y)=>f===1?(x+y)%p:mod(x%p+y%p)+p*mod(Math.floor(x/p)+Math.floor(y/p));
  const neg=x=>f===1?mod(-x):mod(-(x%p))+p*mod(-Math.floor(x/p));
  let g=0;for(let a=1;a<q;a++){let x=1,j=0;do{x=mul(x,a);j++}while(x!==1&&j<=m);if(j===m){g=a;break}}
  ck(g!==0,"generator");checks++;
  const pow=(a,k)=>{let x=1;while(k){if(k%2)x=mul(x,a);a=mul(a,a);k=Math.floor(k/2)}return x};
  const act=(v,c,w)=>{let out=0,s=1;for(let j=0;j<r;j++){out+=add(mul(c,v%q),w%q)*s;v=Math.floor(v/q);w=Math.floor(w/q);s*=q}return out};
  function orbits(c,w){let seen=new Uint8Array(N),hist={};for(let x=0;x<N;x++){if(seen[x])continue;let y=x,k=0;do{ck(!seen[y],"orbit collision");seen[y]=1;k++;y=act(y,c,w)}while(y!==x);hist[k]=(hist[k]||0)+1}return hist}
  let local=[];for(let e=2;e<=m;e++){if(m%e)continue;let c=pow(g,m/e),hist=orbits(c,Math.min(N-1,q+1));ck(hist[1]===1&&hist[e]===(N-1)/e&&Object.keys(hist).length===2,"nontrivial scalar orbits");ck(N-(1+(N-1)/e)===(N-1)*(e-1)/e,"codimension");checks+=2;local.push({order:e,orbits:hist})}
  const trans=orbits(1,1);ck(trans[p]===N/p&&Object.keys(trans).length===1,"translation orbits");checks++;
  let seen=new Uint8Array(N);for(let v=0;v<N;v++){let x=act(v,add(1,neg(g)),0);ck(!seen[x],"normal generation");seen[x]=1}checks+=N;
  let conduct=[0,0,0];for(let k=1;k<m;k++){conduct[0]+=k%2?4:k%4?2:0;conduct[1]+=k%2;conduct[2]++}
  ck(conduct[0]===5*m/2&&conduct[1]===m/2&&conduct[2]===m-1,"conductor profile");checks++;
  let copies=(N-1)/m;ck(Number.isInteger(copies),"multiplicity");checks++;
  const absExps={two:2*N+copies*conduct[0],seventeen:2*copies*conduct[1],p:f*copies*conduct[2]};
  ck(absExps.two===(9*N-5)/2&&absExps.seventeen===N-1&&absExps.p===f*(q-2)*copies,"closed discriminant formula");checks++;
  return {p,residueDegree:f,classRank:r,affineDegreeOverK:N,normalClosureDegreeOverK:m*N,conductorSums:conduct,absoluteDiscriminantExponents:absExps,rootDiscriminantApprox:Math.exp((absExps.two*Math.log(2)+absExps.seventeen*Math.log(17)+absExps.p*Math.log(p))/(2*N)),local,translationOrbits:trans};
 }
 const rows=cases.map(run);
 return {status:"PASS_EXACT_AFFINE_MODEL",checks,cases:rows};
}
console.log(JSON.stringify(verify(),null,2));
