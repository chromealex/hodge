// AR73 exact synthetic dual, cyclotomic-action and modular root tests. No number-field ray group or Chebotarev prime computations.
function verifyAR73(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 const pow=(a,n,m)=>{let b=1n;a=mod(a,m);while(n){if(n%2n)b=mod(a*b,m);a=mod(a*a,m);n/=2n}return b};
 const inverse=(a,m)=>{let x=mod(a,m),b=m,u=1n,v=0n;while(b){let k=x/b;[x,b]=[b,x-k*b];[u,v]=[v,u-k*v]}assert(x===1n,"inverse");return mod(u,m)};
 let dualChecks=0,semidirectChecks=0,cyclotomicChecks=0,rootChecks=0,scaleChecks=0;
 const densities=[];
 for(const q of [3,5,7,11])for(let h=0;h<=3;h++){
   const total=q**(h+1);let count=0;
   for(let f=0;f<total;f++){
     let c=f,coeff=[];for(let i=0;i<=h;i++){coeff.push(c%q);c=Math.floor(c/q)}
     if(coeff.slice(0,h).every(x=>!x)&&coeff[h]!==0)count++;
     dualChecks++;
   }
   assert(count===q-1,"dual cardinality");
   densities.push({q,h,numerator:count,denominator:total});
 }
 for(const q of [3,5,7,11,13,17,19]){
   const mul=([a,b],[c,d])=>[(a+b*c)%q,b*d%q];
   const gp=(x,n)=>{let y=[0,1];while(n){if(n%2)y=mul(y,x);x=mul(x,x);n=Math.floor(n/2)}return y};
   for(let d=1;d<q;d++){
     let e=1,t=d;while(t!==1){t=t*d%q;e++}
     let k=q;while(k%e!==1%e)k+=q;
     for(let v=0;v<q;v++){
       const x=gp([v,d],k);
       assert(x[1]===d&&gp(x,e).join(",")==="0,1","prime-to-q lift");
       for(let j=1;j<e;j++)assert(gp(x,j).join(",")!=="0,1","exact order");
       const xi=gp(x,e-1);
       assert(mul(mul(x,[1,1]),xi).join(",")===[d,1].join(","),"cyclotomic conjugation");
       semidirectChecks++;
     }
     if(d!==1)for(let v=0;v<q;v++){
       assert((v*d%q===v)===(v===0),"trivial and cyclotomic actions incompatible");
       cyclotomicChecks++;
     }
   }
 }
 const cases=[[3,5,7,5,6],[3,5,11,10,3],[3,7,5,3,2],[5,7,3,2,7],[5,7,11,3,10],[3,5,13,3,5]];
 const profiles=[];
 function liftRoot(value,degree,seed,Q,k){
   let u=BigInt(seed),m=Q;
   assert(mod(pow(u,degree,m)-value,m)===0n,"root seed");
   for(let i=1;i<k;i++){
     const next=m*Q,F=mod(pow(u,degree,next)-value,next);
     assert(F%m===0n,"Hensel input");
     const deriv=mod(degree*pow(u,degree-1n,Q),Q);
     const digit=mod(-(F/m)*inverse(deriv,Q),Q);
     u+=m*digit;m=next;
     assert(pow(u,degree,m)===mod(value,m),"lifted root");
     rootChecks++;
   }
   return u;
 }
 for(const [p,r,q,A0,C0] of cases){
   const Q=BigInt(q),P=BigInt(p),Rr=BigInt(r),N=P*Rr,k=q+2,M=Q**BigInt(k),a0=BigInt(A0),c0=BigInt(C0);
   const rx=[],ry=[];for(let u=1;u<q;u++){if(pow(BigInt(u),P,Q)===mod(c0,Q))rx.push(u);if(pow(BigInt(u),Rr,Q)===mod(a0,Q))ry.push(u)}
   assert(rx.length&&ry.length,"fixture roots");
   let checked=0;
   for(const x of rx)for(const y of ry){
     const RX=liftRoot(c0,P,x,Q,k),RY=liftRoot(a0,Rr,y,Q,k);
     for(let a=0;a<q;a++)for(let seed=1;seed<q;seed++){
       const seedLog=mod((pow(BigInt(seed),Q-1n,Q*Q)-1n)/Q,Q);
       const root=mod(BigInt(seed)*(1n-Q*(BigInt(a)-seedLog)),M);
       assert(mod((pow(root,Q-1n,Q*Q)-1n)/Q,Q)===BigInt(a),"chosen scalar");
       const target=mod(pow(root,N,M)-Q**Q,M);
       const second=liftRoot(target,N,Number(root%Q),Q,k);
       assert(mod(second-root,Q**Q)===0n,"coherent deep roots");
       const cs=mod(root*inverse(RX,M),M),as=mod(second*inverse(RY,M),M);
       assert(cs%Q!==0n&&as%Q!==0n,"unit scale residues");
       const C=mod(c0*pow(cs,P,M),M),A=mod(a0*pow(as,Rr,M),M);
       assert(pow(C,Rr,M)===pow(root,N,M)&&pow(A,P,M)===pow(second,N,M),"reconstructed powers");
       assert(mod(pow(C,Rr,M)-pow(A,P,M),M)===Q**Q,"singular local equation");
       scaleChecks++;checked++;
     }
   }
   profiles.push({p,r,q,A0,C0,rootPairs:rx.length*ry.length,checked});
 }
 return {status:"PASS_EXACT_AR73_IDENTITIES",dualChecks,semidirectChecks,cyclotomicChecks,rootChecks,scaleChecks,densities,profiles};
}
console.log(JSON.stringify(verifyAR73(),null,2));
