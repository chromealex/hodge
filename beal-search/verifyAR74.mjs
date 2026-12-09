// Exact finite-field fixtures; no global rational points computed.
function verifyAR74(){
 const assert=(b,m)=>{if(!b)throw Error(m)};
 const mod=(a,l)=>(a%l+l)%l;
 const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
 const pow=(a,n,l)=>{let b=1;a=mod(a,l);while(n){if(n%2)b=b*a%l;a=a*a%l;n=Math.floor(n/2)}return b};
 const inv=(a,l)=>{assert(mod(a,l)!==0,"inverse of zero");return pow(a,l-2,l)};
 let rectangleChecks=0,cayleyChecks=0,recoveryChecks=0,polynomialChecks=0,rankChecks=0;
 const summaries=[];
 for(const [p,r,q] of [[3,5,7],[3,5,11],[3,5,13],[3,7,5],[5,7,3],[3,13,11],[3,23,11],[5,11,3]]){
   let l=2*p*r+1;while(!prime(l)||l===q)l+=2*p*r;
   const P=Array.from({length:l-2},(_,i)=>i+2).find(a=>pow(a,p,l)===1);
   const Q=Array.from({length:l-2},(_,i)=>i+2).find(a=>pow(a,r,l)===1);
   assert(P&&Q,"primitive roots");
   const A=mod(P*inv(Q,l)+Q*inv(P,l),l),B=mod(P*Q+inv(P*Q,l),l);
   const D=mod((P-inv(P,l))*(Q-inv(Q,l)),l),S=mod(A+B,l);
   assert(D===mod(B-A,l)&&D!==0,"delta");
   assert([A-2,A+2,B-2,B+2].every(x=>mod(x,l)!==0),"branch nonzero");
   const b1=mod((A-2)*inv(B-2,l),l),b2=mod((A+2)*inv(B+2,l),l);
   assert(b1!==b2&&b1&&b2,"distinct branch values");
   let checked=0;
   for(let w=1;w<l;w++){
     const n=mod(1-A*w+w*w,l),d=mod(1-B*w+w*w,l);
     assert(n===mod((P-Q*w)*(inv(P,l)-inv(Q,l)*w),l),"signed numerator");
     assert(d===mod((P-inv(Q,l)*w)*(inv(P,l)-Q*w),l),"signed denominator");
     rectangleChecks+=2;
     if(!n||!d||mod(n+d,l)===0)continue;
     const R=mod(n*inv(d,l),l);
     assert(R!==1,"nonboundary cross ratio");
     for(let u=1;u<Math.min(l-1,15);u++){
       const mu=mod(R*inv(pow(u,q,l),l),l);
       if(mu===l-1)continue;
       const m=mod((mu-1)*inv(D*(mu+1),l),l),z=mod((u-1)*inv(D*(u+1),l),l);
       const plus=mod((1+D*m)*pow(1+D*z,q,l),l);
       const minus=mod((1-D*m)*pow(1-D*z,q,l),l);
       const E=mod((plus+minus)*inv(2,l),l),O=mod((plus-minus)*inv(2*D,l),l);
       assert(E!==0&&O!==0,"valid Cayley chart");
       assert(mod(O*(2*(1+w*w)-S*w)-E*w,l)===0,"quadratic relation");
       assert(mod(plus*inv(minus,l),l)===R,"ratio reconstruction");
       cayleyChecks+=2;
       const y=mod(4*O*w-(S*O+E),l),F=mod((E+(S-4)*O)*(E+(S+4)*O),l);
       assert(y*y%l===F,"hyperelliptic equation");
       assert(mod((y+S*O+E)*inv(4*O,l),l)===w,"scale recovery");
       recoveryChecks+=2;checked++;
     }
   }
   function choose(n,k){let x=1;for(let i=1;i<=k;i++)x=x*(n+1-i)/i;return x}
   const trim=a=>{while(a.length&&a[a.length-1]===0)a.pop();return a};
   const multiply=(a,b)=>{let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j],l);return trim(c)};
   const rem=(a,b)=>{a=a.slice();while(a.length>=b.length){let k=a.length-b.length,c=mod(a[a.length-1]*inv(b[b.length-1],l),l);for(let j=0;j<b.length;j++)a[j+k]=mod(a[j+k]-c*b[j],l);trim(a)}return a};
   const gcd=(a,b)=>{while(b.length){let c=rem(a,b);a=b;b=c}return a};
   let models=0;
   for(let m=0;m<l;m++){
     if(mod(1-D*D*m*m,l)===0)continue;
     const E=[],O=[];
     for(let k=0;k<=q;k++){
       E.push(mod(choose(q,k)*(k%2?m*pow(D,k+1,l):pow(D,k,l)),l));
       O.push(mod(choose(q,k)*(k%2?pow(D,k-1,l):m*pow(D,k,l)),l));
     }
     const F=multiply(trim(E.map((v,k)=>mod(v+(S-4)*O[k],l))),trim(E.map((v,k)=>mod(v+(S+4)*O[k],l))));
     assert([2*q,2*q-1].includes(F.length-1),"branch at infinity degree");
     const deriv=trim(F.slice(1).map((v,i)=>mod(v*(i+1),l)));
     assert(gcd(F,deriv).length===1,"squarefree polynomial");
     polynomialChecks+=2;models++;
   }
   const N=p*r,cols=[];
   for(let i=0;i<p;i++)for(let j=0;j<r;j++){
     let v=Array(N).fill(0);for(const a of [-1,1])for(const b of [-1,1]){
       let k=mod(i+a,p)*r+mod(j+b,r);v[k]=mod(v[k]+a*b,q)
     }
     for(let x=0;x<p;x++)assert(v.slice(x*r,(x+1)*r).reduce((a,b)=>a+b,0)%q===0,"row zero");
     for(let y=0;y<r;y++)assert(v.filter((_,k)=>k%r===y).reduce((a,b)=>a+b,0)%q===0,"column zero");
     cols.push(v);rankChecks++;
   }
   let row=0;
   for(let col=0;col<N&&row<N;col++){
     let pivot=row;while(pivot<N&&!cols[pivot][col])pivot++;if(pivot===N)continue;
     [cols[row],cols[pivot]]=[cols[pivot],cols[row]];
     let u=inv(cols[row][col],q);for(let k=col;k<N;k++)cols[row][k]=mod(cols[row][k]*u,q);
     for(let i=row+1;i<N;i++){const c=cols[i][col];if(c)for(let k=col;k<N;k++)cols[i][k]=mod(cols[i][k]-c*cols[row][k],q)}
     row++;
   }
   assert(row===(p-1)*(r-1),"mixed rectangle rank");rankChecks++;
   summaries.push({p,r,q,auxPrime:l,checked,models,mixedRank:row,genus:q-1,fieldDegree:p*r*(p-1)*(r-1)/4,normalClosureRelativeDegree:(p-1)*(r-1),qDividesRelativeDegree:(p-1)*(r-1)%q===0});
 }
 return {status:"PASS_EXACT_RECTANGLE_MODELS",rectangleChecks,cayleyChecks,recoveryChecks,polynomialChecks,rankChecks,summaries};
}
console.log(JSON.stringify(verifyAR74(),null,2));
