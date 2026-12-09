// Exact local Gauss polynomial and conductor-count checks; not a computation of actual Hecke L-values.
function verify(){
 const out=[];
 for(const p of [5,13]){
  const m=p*p, phi=m-m/p;
  const units=Array.from({length:m},(_,i)=>i).filter(i=>i%p!==0);
  const fp=u=>{let x=1;for(let j=0;j<p-1;j++)x=x*u%m;return ((x-1)/p)%p};
  function gs(s){let v=Array(m).fill(0n);for(const u of units){let k=((u+s*p*fp(u))%m+m)%m;v[k]++}return v}
  let a=gs(1),b=gs(-1),prod=Array(m).fill(0n);
  for(let i=0;i<m;i++)if(a[i])for(let j=0;j<m;j++)if(b[j])prod[(i+j)%m]+=a[i]*b[j];
  for(let i=m-1;i>=phi;i--){let c=prod[i];for(let j=0;j<p;j++)prod[i-phi+j*p]-=c}
  if(prod[0]!==BigInt(m)||prod.slice(1).some(Boolean))throw Error("Gauss identity");
  out.push({p,conductor:m,gaussProduct:m});
 }
 let cases=[];
 for(const p of [5,13])for(const [a,b] of [[1,0],[1,1],[2,1],[2,2]]){
  let m=p**a,l=p**b,d=m*l;
  for(const [r,s,t,u] of [[1,0,0,1],[1,1,1,2],[0,1,1,1]]){
   const order=(x,y)=>{let j=0;while(x%m!==0||y%l!==0){x=x*p%m;y=y*p%l;j++}return j};
   const c=j=>j?j+1:0;
   let r1=order(r,s),r2=order(t,u);
   let C1=0,C2=0,v=0;
   for(let i=0;i<m;i++)for(let j=0;j<l;j++){
    let x=(i*r+j*s*(m/l))%m,y=(i*t+j*u*(m/l))%m;
    let n1=order(x,0),n2=order(y,0),n=order(i,j);
    C1+=c(n1);C2+=c(n2);
    if(n)v+=2*p**(a-n);
   }
   let sum=r=>{let S=0;for(let j=1;j<=r;j++)S+=(j+1)*(p**j-p**(j-1));return d/p**r*S};
   if(C1!==sum(r1)||C2!==sum(r2)||(C1+C2)%2)throw Error("disc");
   let V=v/((p-1)*p**(a-1)),sha=4*((p+1)*(l-1)/(p-1)+(a-b)*l-a-b);
   if(2*V-4*(a+b)!==sha)throw Error("relative exponent");
   cases.push({p,a,b,r1,r2,discriminantExponent:C1+C2,V,sha});
  }
 }
 return {status:"PASS",gauss:out,rectangles:cases.length,cases};
}
console.log(JSON.stringify(verify(),null,2));
