// QM-41 exact lattice Gaussian dispersion and winding checks.
let dispersion=0, symmetries=0, positivity=0, limits=0, walk=0;
const ck=x=>{if(!x)throw Error("QM41 assertion")};
const w=x=>2*Math.asinh(Math.sqrt(Math.max(0,x))/2);
for(let j=0;j<=1200;j++){let x=j/100;ck(Math.abs(2*Math.cosh(w(x))-2-x)<1e-12);dispersion++}
function sum(N,C){let s=0;for(let i=0;i<N;i++)for(let j=0;j<N;j++)for(let k=0;k<N;k++){let x=4*(Math.sin((2*Math.PI*i+C[0])/(2*N))**2+Math.sin((2*Math.PI*j+C[1])/(2*N))**2+Math.sin((2*Math.PI*k+C[2])/(2*N))**2);s+=w(x)}return s}
const val=(N,C)=>2*N*(sum(N,C)-sum(N,[0,0,0]));
for(const N of [2,3,4,5,8,12,16,24,32]){
 let v0=sum(N,[0,0,0]);
 for(let j=0;j<=12;j++){let C=[Math.PI*j/12,Math.PI*(j%5)/5,-Math.PI*(j%7)/7],v=sum(N,C),tol=1e-10*N**3;
 ck(v>=v0-tol);positivity++;
 for(let D of [C.map(x=>-x),[C[1],C[2],C[0]],[C[0]+2*Math.PI,C[1]-2*Math.PI,C[2]+4*Math.PI]]){ck(Math.abs(v-sum(N,D))<tol);symmetries++}
 if(j>0)ck(v>v0+1e-12);
 }
}
for(const C of [[Math.PI,0,0],[Math.PI,Math.PI,0],[Math.PI,Math.PI,Math.PI],[.5,.7,.9]]){
 const a=val(16,C),b=val(32,C),c=val(64,C);
 ck(c>0&&Math.abs(c-b)<Math.abs(b-a));limits++;
}
for(let N of [3,4,5,8,16])for(let t of [.1,1,5,20,100]){
 for(let r=0;r<N;r++){
  let p=0;for(let k=0;k<N;k++)p+=Math.exp(-4*t*Math.sin(Math.PI*k/N)**2)*Math.cos(2*Math.PI*k*r/N)/N;
  ck(p>=-1e-13&&p<=1+1e-13);walk++;
 }
}
console.log(JSON.stringify({status:"PASS",dispersion,symmetries,positivity,limits,walk,total:dispersion+symmetries+positivity+limits+walk,examples:[16,32,64].map(N=>({N,scaledPotential:val(N,[Math.PI,0,0])}))}));