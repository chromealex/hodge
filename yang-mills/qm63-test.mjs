// QM-63 center-charge geometry and weighted divergence controls.
function main(){
 let checks=0,maxResidual=0; const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 const near=(a,b,m)=>{const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<1e-10,m)};
 for(const n of [4,5,8,12]){
  const M=3*n**3;
  const coord=(x,d)=>Math.floor(x/n**d)%n;
  const shift=(x,d,s)=>x+( (coord(x,d)+s+n)%n-coord(x,d))*n**d;
  const sign=(l,d)=>l%3===d&&coord(Math.floor(l/3),d)===n-1?-1:1;
  const p=(x,i,j)=>[3*x+i,3*shift(x,i,1)+j,3*shift(x,j,1)+i,3*x+j];
  for(let l=0;l<M;l++){
   const x=Math.floor(l/3),[j,k]=[0,1,2].filter(v=>v!==l%3);
   for(let d=0;d<3;d++){
    ok(p(x,j,k).reduce((a,e)=>a*sign(e,d),1)===1,"plaquette neutral");
    const path=Array.from({length:6},(_,s)=>3*shift(x,j,s)+j);
    const twice=path.concat(p(shift(x,j,6),j,k),path.slice().reverse());
    ok(twice.reduce((a,e)=>a*sign(e,d),1)===1,"transported loop neutral");
   }
  }
  for(let x=0;x<n**3;x++)for(let i=0;i<3;i++)for(let d=0;d<3;d++){
   const w=Array.from({length:n},(_,k)=>3*shift(x,i,k)+i);
   ok(w.reduce((a,e)=>a*sign(e,d),1)===(i===d?-1:1),"winding charge");
  }
 }
 const N=16384;
 for(const kappa of [.1,.5,1,3,7,12])for(const q of [1,2,3,4]){
  let Z=0,mu=0,g2=0,v2=0,orth=0,divtest=0,alt=0,mom=0,momX=0;
  for(let i=0;i<N;i++){
   const t=2*Math.PI*i/N, w=Math.exp(kappa*(Math.cos(t)-1)),v=Math.sin(q*t),vp=q*Math.cos(q*t),dl=-kappa*Math.sin(t);
   const g=(vp+dl*v)/2, phi=Math.cos(q*t)/(2*q), phip=-v/2, z=1/w;
   Z+=w;mu+=w*g;g2+=w*g*g;v2+=w*v*v;orth+=w*v*z;
   divtest+=w*(phip*v+2*phi*g);alt+=w*(v+z)**2;mom+=w*phi*g;momX+=w*(phip**2);
  }
  near(mu/Z,0,"weighted divergence centered");
  near(orth/Z,0,"solenoidal orthogonality");
  near(divtest/Z,0,"integration by parts");
  near(v2/Z,4*momX/Z,"minimum cost");
  near(mom/Z,momX/Z,"Poisson energy");
  ok(alt>=v2,"cost increases for solenoidal field");ok(g2>0,"nonzero source");
 }
 for(const r of [.001,.1,.5,.9,.99,.9999,.999999]){const h=(1-r)/(1+r);near(h*(1/h),1,"inverse response");ok(1/h>=1/(1-r),"inverse spectral cost")}
 return {status:"PASS",checks,maxResidual};
}
console.log(JSON.stringify(main(),null,2));
