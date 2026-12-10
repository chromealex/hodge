// Auxiliary algebra, quadrature and torus geometry; not a vacuum simulation.
function main(){
 let checks=0,maxResidual=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++},near=(a,b,m,t=1e-10)=>{const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<t,m)};
 let seed=7201;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),unit=a=>a.map(v=>v/Math.hypot(...a)),conj=([a,b,c,d])=>[a,-b,-c,-d],I=[1,0,0,0];
 const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
 const rand=()=>unit(Array.from({length:4},()=>2*rng()-1));
 for(let k=0;k<5000;k++){
  const g=rand(),a=rand(),b=rand(),v=mul(mul(g,a),conj(g));
  near(mul(v,b)[0],a[0]*b[0]-dot(v.slice(1),b.slice(1)),"mixed trace");
  const theta=Math.PI*rng()/2,alpha=100*rng(),D=alpha*Math.sin(theta)**2,D2=alpha*Math.sin(theta/2)**2;
  ok(D2<=D/2+1e-12,"half-angle deficit");
  ok(.5*Math.sin(theta/2)**2>=Math.sin(theta)**2/8-1e-12,"hemisphere Jacobian");
 }
 for(let k=0;k<18;k++){
  const al=[0,...Array.from({length:3},()=>30*rng())];let z=0,zh=0,mean=0;
  for(let i=0;i<36;i++)for(let j=0;j<36;j++)for(let l=0;l<72;l++){
   const t=(i+.5)*Math.PI/72,p=(j+.5)*Math.PI/36,f=(l+.5)*2*Math.PI/72;
   const q=[Math.cos(t),Math.sin(t)*Math.cos(p),Math.sin(t)*Math.sin(p)*Math.cos(f),Math.sin(t)*Math.sin(p)*Math.sin(f)];
   const d=dot(al,q.map(x=>x*x)),w=Math.sin(t)**2*Math.sin(p);z+=w*Math.exp(-d);zh+=w*Math.exp(-d/2);mean+=w*d*Math.exp(-d);
  }
  ok(zh<=8*z,"uniform exponential moment");ok(mean/z<=2*Math.log(8),"mean slack");
 }
 for(const n of [3,4,5,8])for(const m of [1,Math.floor(n/2),n-1]){
  const coord=(x,d)=>Math.floor(x/n**d)%n,shift=(x,d)=>x+((coord(x,d)+1)%n-coord(x,d))*n**d;
  for(let k=0;k<5;k++){
   const phi=Math.PI*rng(),h=[Math.cos(phi),Math.sin(phi),0,0],g=rand(),hg=mul(mul(g,h),conj(g)),x=mul(mul(g,[0,1,0,0]),conj(g))[1];
   const U=(v,d)=>d===0&&coord(v,0)===n-1?(coord(v,1)<m?hg:h):I;
   let mixed=0,def=0;
   for(let v=0;v<n**4;v++)for(let d=0;d<4;d++)for(let e=d+1;e<4;e++){
    const p=mul(mul(mul(U(v,d),U(shift(v,d),e)),conj(U(shift(v,e),d))),conj(U(v,e)));
    const cross=d===0&&e===1&&coord(v,0)===n-1&&((coord(v,1)<m)!==(coord(shift(v,1),1)<m));
    if(cross)mixed++;
    near(p[0],cross?Math.cos(phi)**2+Math.sin(phi)**2*x:1,"seam plaquette");
    def+=1-p[0];
   }
   ok(mixed===2*n*n,"seam mixed face count");near(def,mixed*Math.sin(phi)**2*(1-x),"total orbit defect",1e-8);
  }
 }
 for(const k of [.001,.1,1,10,100,1000])for(const d of [.01,.1,.5,1,1.9,2]){
  const p=Math.exp(-k*d)*(-Math.expm1(-k*(2-d)))/(-Math.expm1(-2*k));
  ok(p>=0&&p<=Math.exp(-k*d)+1e-12,"rank-one tail");
 }
 return {status:"PASS",checks,maxResidual};
}
console.log(JSON.stringify(main(),null,2));
