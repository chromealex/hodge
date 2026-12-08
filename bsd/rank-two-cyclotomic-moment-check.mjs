// Finite algebraic checks, not values of any elliptic L-function.
function verify(){
 const ok=(v,m)=>{if(!v)throw Error(m)};
 const mod=(a,q)=>(a%q+q)%q;
 const pow=(a,n,q)=>{let r=1;while(n){if(n%2)r=r*a%q;a=a*a%q;n=Math.floor(n/2)}return r};
 const prime=q=>{for(let k=2;k*k<=q;k++)if(q%k===0)return false;return q>=2};
 const bin2=j=>j*(j-1)/2;
 let rows=[];
 for(const p of [3,5,7,13])for(let n=1;n<=(p===13?2:3);n++){
   const M=p**n;
   let q=M+1;while(!prime(q))q+=M;
   const inv=x=>{ok(mod(x,q)!==0,"inverse");return pow(mod(x,q),q-2,q)};
   let z=1;for(let a=2;a<q;a++){let x=pow(a,(q-1)/M,q);if(pow(x,M/p,q)!==1){z=x;break}}
   ok(z!==1&&pow(z,M,q)===1,"primitive root");
   const zs=Array.from({length:M},(_,j)=>pow(z,j,q));
   let congruences=0, fourier=0, sharp=0;
   for(let seed=1;seed<=12;seed++){
    // Integral Laurent group-ring series, represented by a finite Laurent polynomial.
    let a=Array(M).fill(0),c=[0,0,0];
    for(let k=-2*M;k<=2*M;k++){let v=mod(k*k+17*k*seed+13*seed,37)-18;a[mod(k,M)]+=v;c[0]+=v;c[1]+=v*k;c[2]+=v*bin2(k)}
    let s=[0,0,0];for(let j=0;j<M;j++){s[0]+=a[j];s[1]+=a[j]*j;s[2]+=a[j]*bin2(j)}
    for(let k=0;k<3;k++){ok(mod(c[k]-s[k],M)===0,"moment congruence");congruences++}
    const vals=zs.map((_,k)=>mod(a.reduce((sum,v,j)=>mod(sum+v*zs[(j*k)%M],q),0),q));
    let out=mod(vals[0]*mod((M-1)*(M-2),q)*inv(6%q),q);
    // M=3 yields a prime q>=7, so the division by 6 is legal.
    for(let k=1;k<M;k++){
     const w=zs[M-k],d=inv(1-w);
     const weight=mod(-mod((M-1)*inv(2),q)*d-w*d*d,q);
     out=mod(out+vals[k]*weight,q);
    }
    ok(out===mod(s[2],q),"Fourier second moment");fourier++;
   }
   // H=(X^M-1)(X-1)+(X^-M-1)(X^-1-1).
   const h=[[M+1,1],[M,-1],[1,-1],[0,2],[-M-1,1],[-M,-1],[-1,-1]];
   const folded=Array(M).fill(0);for(const [e,v] of h)folded[mod(e,M)]+=v;
   ok(folded.every(x=>x===0),"invisible perturbation");sharp++;
   ok(h.reduce((a,[e,v])=>a+v,0)===0&&h.reduce((a,[e,v])=>a+e*v,0)===0,"constant and linear zero");sharp++;
   ok(h.reduce((a,[e,v])=>a+bin2(e)*v,0)===2*M,"sharp error");sharp++;
   rows.push({p,n,M,auxiliaryPrime:q,congruences,fourier,sharp});
 }
 return {status:"PASS",rows,congruences:rows.reduce((s,r)=>s+r.congruences,0),fourier:rows.reduce((s,r)=>s+r.fourier,0),sharp:rows.reduce((s,r)=>s+r.sharp,0),actualLValuesComputed:false,complexZeroTransferProved:false};
}
console.log(JSON.stringify(verify(),null,2));
