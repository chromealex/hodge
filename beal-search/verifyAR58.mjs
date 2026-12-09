// AR58 exact finite-ring regression; no number-field unit computations.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 const pow=(a,n,m)=>{let b=1;a=mod(a,m);while(n){if(n%2)b=b*a%m;a=a*a%m;n=Math.floor(n/2)}return b};
 const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
 let tameChecks=0,mod25Checks=0,ringChecks=0,scalarChecks=0;
 for(const [p,r] of [[3,5],[3,7],[5,7],[5,11],[7,11]]){
   for(const [l,other] of [[p,r],[r,p]]){
     const m=l*l, N=p*r, image=new Set();
     for(let t=1;t<m;t++)if(t%l)image.add(pow(t,N,m));
     for(let A=1;A<m;A++)if(A%l)for(let C=1;C<m;C++)if(C%l){
       const rhs=mod(pow(C,l,m)*pow(pow(A,other,m),l*(l-1)-1,m),m);
       if(image.has(rhs))assert(pow(A,l-1,m)===1,"tame implication");
       tameChecks++;
     }
   }
 }
 for(let a=1;a<25;a++)if(a%5)for(let c=1;c<25;c++)if(c%5){assert(mod(8*pow(a,15,25)-243*pow(c,15,25),25)!==0,"mod 25");mod25Checks++}
 for(const [A,C,p,r,q] of [[2,3,3,5,7],[2,3,3,5,11],[2,3,3,5,13],[2,3,3,5,17],[2,5,3,7,11],[3,7,5,7,13]]){
   const m=q*q,N=p*r,zero=()=>Array(N).fill(0),mono=(i,j,c=1)=>{const a=zero();a[(i%p)*r+j%r]=mod(c*pow(C,Math.floor(i/p),m)*pow(A,Math.floor(j/r),m),m);return a};
   const one=mono(0,0),X=mono(1,0),Y=mono(0,1),scalar=(a,c)=>a.map(v=>mod(v*c,m)),add=(a,b)=>a.map((v,i)=>mod(v+b[i],m)),sub=(a,b)=>add(a,scalar(b,-1)),eq=(a,b)=>a.every((v,i)=>v===b[i]);
   function mul(a,b){let out=zero();for(let i=0;i<N;i++)if(a[i])for(let j=0;j<N;j++)if(b[j])out=add(out,mono(Math.floor(i/r)+Math.floor(j/r),i%r+j%r,a[i]*b[j]));return out}
   function rp(a,n){let b=one;while(n){if(n%2)b=mul(a,b);a=mul(a,a);n=Math.floor(n/2)}return b}
   const invC=pow(C,q*(q-1)-1,m),invA=pow(A,q*(q-1)-1,m),YX=mul(Y,mono(p-1,0,invC)),XY=mul(X,mono(0,r-1,invA));
   for(const [x,y,a,c,P,R,ratio] of [[X,Y,A,C,p,r,YX],[Y,X,C,A,r,p,XY]]){
     const principal=sub(one,scalar(ratio,N*q));
     for(let u=0;u<q;u++){
       const t=q*u, f=mod(pow(c,R,m)-pow(a,P,m)*pow(t,N,m),m);
       const num=scalar(rp(sub(x,scalar(y,t)),N),f);
       const den=mul(rp(sub(rp(x,R),scalar(one,a*pow(t,R,m))),P),rp(sub(scalar(one,c),scalar(rp(y,P),pow(t,P,m))),R));
       const approx=sub(one,scalar(ratio,N*t));
       assert(eq(num,mul(den,approx)),"Taylor identity");ringChecks++;
       assert(eq(rp(principal,u),approx),"scalar class identity");scalarChecks++;
     }
   }
 }
 return {status:"PASS",tameChecks,mod25Checks,ringChecks,scalarChecks};
}
console.log(JSON.stringify(verify(),null,2));
