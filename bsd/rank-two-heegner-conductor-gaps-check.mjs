// Sharp conductor-gap examples in integral cyclic group rings, not actual Heegner computations.
function verify(){
 const ok=(x,m)=>{if(!x)throw Error(m)};
 const add=(a,b)=>{let c=Array(Math.max(a.length,b.length)).fill(0n);for(let i=0;i<c.length;i++)c[i]=(a[i]||0n)+(b[i]||0n);return c};
 function mul(a,b){const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)if(a[i])for(let j=0;j<b.length;j++)if(b[j])c[i+j]+=a[i]*b[j];return c}
 function phi(p,k){const m=p**(k-1),f=Array((p-1)*m+1).fill(0n);for(let j=0;j<p;j++)f[j*m]=1n;return f}
 function fold(a,M){const v=Array(M).fill(0n);for(let i=0;i<a.length;i++)v[i%M]+=a[i];return v}
 function diff(a){return a.map((v,i)=>a[(i+a.length-1)%a.length]-v)}
 const sum=a=>a.reduce((s,v)=>s+v,0n);
 function rem(a,f){let v=a.slice();for(let i=v.length-1;i>=f.length-1;i--){let c=v[i];if(c)for(let j=0;j<f.length;j++)if(f[j])v[i-f.length+1+j]-=c*f[j]}return v.slice(0,f.length-1)}
 function val(a,p){if(!a)return Infinity;let s=0;while(a%BigInt(p)===0n){a/=BigInt(p);s++}return s}
 function K(a){let M=a.length,MM=BigInt(M),t=0n;for(let j=0;j<M;j++)t+=BigInt(j)*a[(M-j)%M];let out=[t];for(let i=1;i<M;i++)out.push(out[i-1]-MM*a[i]+sum(a));return out}
 let checks=0,rows=[];
 for(const p of [3,5,13])for(let n=1;n<=(p===3?5:p===5?4:2);n++){
   let M=p**n,phis=Array.from({length:n},(_,i)=>phi(p,i+1)),cases=0,maxMissing=0;
   for(let mask=0;mask<2**n;mask++){
    let P=[1n],Q=[1n],s=0;
    for(let i=0;i<n;i++)if(mask>>i&1){Q=mul(Q,phis[i]);s++}else P=mul(P,phis[i]);
    ok(mul(P,Q).every(x=>x===1n)&&mul(P,Q).length===M,"norm factorization");checks++;
    // Integral group-ring model y=Q(X) times a monomial; augmentation p^s.
    let y=fold(Q,M),D=sum(y);ok(val(D,p)===s,"sharp augmentation valuation");checks++;
    for(let r=1;r<=3;r++){
     let z=y.slice();for(let k=0;k<r;k++)z=diff(z);
     ok(sum(z)===0n,"trace zero");checks++;
     let missing=0;for(let i=0;i<n;i++){let absent=rem(z,phis[i]).every(x=>x===0n);ok(absent===Boolean(mask>>i&1),"conductor absence exact");if(absent)missing++;checks++}
     let Py=fold(mul(P,y),M);ok(Py.every(x=>x===Py[0]),"P y invariant");checks++;
     ok(Py.every(x=>x*sum(Q)===D),"trace divisible by Q(1)");checks++;
     ok(missing===s,"sharp gap count");checks++;
     if(r===1){const kz=K(z);ok(kz.every((v,i)=>v===BigInt(M)*y[i]-D),"finite derivative identity");checks++;}
     let present=0;for(let i=0;i<n;i++)if(!(mask>>i&1))present+=phis[i].length-1;
     ok(present>=p**(n-s)-1,"dimension lower bound");checks++;cases++;
    }
    maxMissing=Math.max(maxMissing,s);
   }
   rows.push({p,n,M,cases,maxMissing});
 }
 return {status:"PASS",checks,cases:rows.reduce((s,r)=>s+r.cases,0),rows,actualHeegnerClassesComputed:false,complexRankComparisonProved:false};
}
console.log(JSON.stringify(verify(),null,2));
