// QM-53: finite reversible path identity, bounded kernel and cap geometry.
let cap=0,forms=0,posterior=0,scale=0;
const ck=(x,m)=>{if(!x)throw Error(m)};
let seed=5301;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0),unit=()=>{const v=Array.from({length:4},()=>2*rng()-1),n=Math.hypot(...v);return v.map(x=>x/n)};
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d];
for(const beta of [1,2,5,20,100])for(let i=0;i<1000;i++){
 const c=()=>{const v=unit().slice(1),r=Math.hypot(...v),t=rng()/(4*Math.sqrt(beta));return [Math.cos(t),...v.map(x=>x/r*Math.sin(t))]};
 const a=c(),b=c(),d=c(),e=c(),p=mul(mul(mul(a,b),inv(d)),inv(e));
 ck(1-p[0]<=1/(2*beta)+1e-12,"spatial");cap++;
 ck(1-dot(a,b)<=1/(8*beta)+1e-12,"temporal");cap++;
}
for(const n of [2,3,5,8,16])for(let j=0;j<100;j++){
 const w=Array.from({length:n},()=>Array(n).fill(0));
 for(let x=0;x<n;x++)for(let y=x;y<n;y++)w[x][y]=w[y][x]=.001+rng();
 const Z=w.flat().reduce((s,v)=>s+v,0);for(const r of w)for(let y=0;y<n;y++)r[y]/=Z;
 const p=w.map(r=>r.reduce((s,v)=>s+v,0)),f=p.map(()=>[2*rng()-1,2*rng()-1]),D=Array.from({length:n},()=>Array(n).fill(0));
 for(let x=0;x<n;x++)for(let y=x;y<n;y++)D[x][y]=D[y][x]=4*rng();
 const sq=x=>dot(f[x],f[x]);
 for(const s of [.1,1,2,3,4]){
 let prob=0,cross=0,absCross=0,badLoss=0,loss=0;
 for(let x=0;x<n;x++)for(let y=0;y<n;y++){
  const diff=f[x].reduce((v,z,k)=>v+(z-f[y][k])**2,0),p0=w[x][y];
  loss+=p0*diff/2;
  if(D[x][y]>=s){prob+=p0*sq(x);cross+=p0*dot(f[x],f[y]);absCross+=p0*Math.sqrt(sq(x)*sq(y));badLoss+=p0*diff/2;}
 }
 ck(Math.abs(prob-cross-badLoss)<1e-11,"identity");forms++;
 ck(prob<=absCross+loss+1e-11,"bound");forms++;
 }
 const q=unit(),v=Array.from({length:n},unit),a=p.reduce((s,x,i)=>s+x*(1-dot(q,v[i])),0),m=q.map((_,k)=>p.reduce((s,x,i)=>s+x*v[i][k],0));
 ck(Math.abs(1-dot(q,m)-a)<1e-12,"mean");posterior++;
 ck(dot(m,m)-dot(q,m)**2<=2*a+1e-12,"tangent");posterior++;
 ck(1-dot(m,m)<=2*a+1e-12,"covariance");posterior++;
}
for(const beta of [1,2,10,100,10000])for(const M of [3,192,12288,1000000]){
 const C=1.5*Math.log(beta)+Math.log(24*Math.PI**3)+1,u=2,s=(C+u)/beta;
 ck(Math.abs((beta*s-C)-u)<1e-12,"threshold");scale++;
 ck(Math.exp(-M*u)<=1,"tail");scale++;
}
console.log(JSON.stringify({status:"PASS",cap,forms,posterior,scale,total:cap+forms+posterior+scale}));