// HEAT-043: exact synthetic finite-quotient models; no arithmetic Sha data.
function verify(){
 let checks=0,rows=[];
 const ok=(b,m)=>{if(!b)throw Error(m);checks++};
 for(const p of [5,7,11,13]){
  for(const a of [0,1,2]){
   for(const divQ of [0,2]){
    // One symplectic pair in M_j, duplicated across the quadratic CM field.
    // F_prev=(Z/p^a)^4, F_next=(Z/p^(a+1))^4.
    const m=BigInt(p)**BigInt(a),P=BigInt(p),M=m*P;
    const mod=(x,n)=>(x%n+n)%n;
    const cor=x=>mod(x,m),res=x=>mod(P*x,M);
    let ker=0n;
    for(let x=0n;x<M;x++){if(cor(x)===0n){ker++;ok(mod(P*x,M)===0n,"elementary kernel");}}
    ok(ker===P,"kernel size");
    for(let x=0n;x<m;x++)ok(cor(res(x))===mod(P*x,m),"cor res=p");
    const samples=[0n,1n,m-1n].filter(x=>x>=0n&&x<m);
    const targets=[0n,1n,m,M-1n];
    for(const x of samples)for(const y of targets){
     // Pairing numerators with common denominator M: x*cor(y)/m = res(x)*y/M.
     ok(mod(P*x*cor(y)-res(x)*y,M)===0n,"adjointness on a symplectic coordinate");
    }
    const dK=2*divQ,k=4+dK,r=2+k/2;
    ok((r%2)===0 && (k-dK)%4===0,"parity");
    ok(M**4n/m**4n===P**BigInt(k-dK),"finite quotient growth");
    rows.push({p,a,divQ,r});
   }
  }
 }
 for(let r=2;r<=30;r++)for(let d=0;d<=r-2;d+=2){
  if((2*r-4-2*d)%4===0)ok(r%2===0,"general parity");
 }
 return {status:"PASS",checks,fixtures:rows.length};
}
console.log(JSON.stringify(verify(),null,2));
