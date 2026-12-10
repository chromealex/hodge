// Auxiliary finite replica expansions and quaternion geometry, not Wilson simulation.
function main(){
 let checks=0,maxResidual=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++},near=(a,b,m,t=1e-10)=>{const r=Math.abs(a-b)/Math.max(1,Math.abs(a),Math.abs(b));maxResidual=Math.max(maxResidual,r);ok(r<t,m)};
 let seed=8201;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 const pop=x=>{let n=0;while(x){n++;x&=x-1}return n};
 for(let trial=0;trial<100;trial++){
  const n=3+Math.floor(rng()*3),D=1<<n,mask=D-1,p=[1|2,2|4,4|(1<<(n-1))],w=p.map(()=>Array.from({length:D},()=>.5+2*rng())),F=x=>x&1?1:-1,G=x=>x&(1<<(n-1))?1:-1;
  let Z=0,ef=0,eg=0,efg=0,ZZ=0,cv=0,conn=0,dis=0;
  const wt=x=>p.reduce((s,b,j)=>s*w[j][x&b],1);
  for(let x=0;x<D;x++){let v=wt(x);Z+=v;ef+=v*F(x);eg+=v*G(x);efg+=v*F(x)*G(x);}
  for(let x=0;x<D;x++)for(let y=0;y<D;y++){
   const h=p.map((b,j)=>w[j][x&b]*w[j][y&b]),m=p.map((b,j)=>{let v=Infinity;for(let s=0;s<D;s++)if((s&b)===s)v=Math.min(v,w[j][((x&~s)|(y&s))&b]*w[j][((y&~s)|(x&s))&b]);return v;});
   let sum=0;
   for(let A=0;A<8;A++){
    let mass=1,R=1;
    for(let j=0;j<3;j++)mass*=A>>j&1?h[j]-m[j]:m[j];
    for(let k=0;k<n;k++)for(let j=0;j<3;j++)if((A>>j&1)&&(p[j]&R))R|=p[j];
    const hit=!!(R&(1<<(n-1))),c=(F(x)-F(y))*(G(x)-G(y))/2;
    sum+=mass;ZZ+=mass;cv+=mass*c;if(hit)conn+=mass;else dis+=mass*c;
   }
   near(sum,wt(x)*wt(y),"positive expansion");
  }
  near(ZZ,Z*Z,"normalization");near(cv/ZZ,efg/Z-ef*eg/(Z*Z),"covariance");near(dis/ZZ,0,"switch cancellation");ok(Math.abs(cv)<=2*conn+1e-9,"connectivity bound");
 }
 const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e],conj=([a,b,c,d])=>[a,-b,-c,-d],unit=a=>a.map(v=>v/Math.hypot(...a)),rnd=()=>unit(Array.from({length:4},()=>2*rng()-1));
 for(let k=0;k<20000;k++){
  const P=rnd(),Q=rnd(),R=rnd(),d=1-P[0],e=1-Q[0],lhs=P[0]+Q[0]-mul(R,P)[0]-mul(conj(R),Q)[0],rhs=2*(1-R[0])-d-e-Math.sqrt(2*d)-Math.sqrt(2*e);
  ok(lhs>=rhs-1e-12,"single swap cost");
 }
 for(const delta of [.00001,.001,.01,.1,.5,1,2]){
  const t=Math.acos(1-delta),p=(t-Math.sin(2*t)/2)/Math.PI;
  ok(p<=4*Math.sqrt(2)*delta**1.5/(3*Math.PI)+1e-12,"Haar cap");
 }
 for(const N of [4,8,16]){
  const step=(v,d)=>v+((((Math.floor(v/N**d)%N)+1)%N)-(Math.floor(v/N**d)%N))*N**d;
  const cnt=new Uint16Array(N**4);
  for(let v=0;v<N**4;v++)for(let d=0;d<4;d++)for(let e=d+1;e<4;e++){const xs=[v,step(v,d),step(v,e),step(step(v,d),e)];for(const x of xs)cnt[x]++;}
  for(const v of cnt)ok(v===24,"vertex incidence");
 }
 return {status:"PASS",checks,maxResidual};
}
console.log(JSON.stringify(main(),null,2));
