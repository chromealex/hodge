// HEAT-044: finite-field algebra models, not CM theta evaluations.
function verify(){
 let checks=0,forms=0,models=0;const ok=(b,msg)=>{if(!b)throw Error(msg);checks++};
 for(const p of [5,7,11,13]){
  const mod=x=>(x%p+p)%p;
  for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++){
   if(!a&&!b&&!c)continue;
   const val=(x,y)=>mod(a*x*x+b*x*y+c*y*y);
   let count=val(1,0)!==0?1:0;
   for(let t=0;t<p;t++)if(val(t,1)!==0)count++;
   ok(count>=p-1,"binary quadratic projective bound");
   if(!a&&!c)ok(count===p-1,"pure mixed term");
   ok(mod(val(1,1)-val(1,0)-val(0,1))===b,"polarization");
   forms++;
  }
  for(let d=2;d<p;d++){
   // Homogeneous product of distinct linear factors through the projective directions.
   const H=(x,y,z)=>{let v=1;for(let j=0;j<d;j++)v=mod(v*(x-j*y-z));return v};
   let count=H(1,0,0)!==0?1:0;
   for(let x=0;x<p;x++)if(H(x,1,0)!==0)count++;
   for(let y=0;y<p;y++)for(let x=0;x<p;x++)if(H(x,y,1)!==0)count++;
   ok(count>=1+(p-d)*(p+1),"ternary projective lower bound");
   models++;
  }
  // Formal substitution sigma_i -> (1+t)^a_i, check leading quadratic.
  const mul=(u,v)=>{const w=[0,0,0,0];for(let i=0;i<4;i++)for(let j=0;i+j<4;j++)w[i+j]=mod(w[i+j]+u[i]*v[j]);return w};
  for(let x=0;x<p;x++)for(let y=0;y<p;y++){
   const C=n=>[0,n,n*(n-1)/2,n*(n-1)*(n-2)/6].map(mod);
   const X=C(x),Y=C(y),XX=mul(X,X),XY=mul(X,Y),YY=mul(Y,Y);
   ok(mod(2*XX[2]+3*XY[2]+4*YY[2])===mod(2*x*x+3*x*y+4*y*y),"leading substitution");
  }
 }
 return {status:"PASS",checks,forms,models};
}
console.log(JSON.stringify(verify(),null,2));
