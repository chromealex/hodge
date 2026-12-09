// Exact arithmetic fixtures; field degree and discriminant theorem proved in PROOF-AR77.md.
function verifyAR77(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 const pow=(a,n,m)=>{let b=1n;a=mod(a,m);while(n){if(n%2n)b=mod(b*a,m);a=mod(a*a,m);n/=2n}return b};
 const inv=(a,m)=>{let x=mod(a,m),b=m,u=1n,v=0n;while(b){let k=x/b;[x,b]=[b,x-k*b];[u,v]=[v,u-k*v]}assert(x===1n,"nonunit");return mod(u,m)};
 const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
 const lift=(a,k,target,l)=>{const F=mod(pow(a,k,l*l)-target,l*l);assert(F%l===0n,"root seed");return a+l*mod(-(F/l)*inv(k*pow(a,k-1n,l),l),l)};
 let gridChecks=0,valuationChecks=0,rectangleChecks=0,discChecks=0,dicksonChecks=0,fixtureChecks=0,embeddingChecks=0;
 const summaries=[];
 for(const [p0,r0,q0] of [[3,5,7],[3,5,11],[3,7,5],[5,7,3],[3,13,11],[3,23,11]]){
   const p=BigInt(p0),r=BigInt(r0),q=BigInt(q0),N=p*r;let l0=2*p0*r0+1;while(!prime(l0)||l0===q0)l0+=2*p0*r0;
   const l=BigInt(l0),m=l*l;
   const P=lift(BigInt(Array.from({length:l0-2},(_,i)=>i+2).find(a=>pow(BigInt(a),p,l)===1n)),p,1n,l);
   const Q=lift(BigInt(Array.from({length:l0-2},(_,i)=>i+2).find(a=>pow(BigInt(a),r,l)===1n)),r,1n,l);
   const X=2n,Y=3n;
   for(let i=0;i<p0;i++)for(let j=0;j<r0;j++){
     const c0=mod(Y*pow(Q,BigInt(j),l)*inv(X*pow(P,BigInt(i),l),l),l);
     for(const c of [c0,c0+l]){
       const a=Array.from({length:p0*r0},(_,k)=>mod(c*X*pow(P,BigInt(Math.floor(k/r0)),m)-Y*pow(Q,BigInt(k%r0),m),m));
       assert(a.filter(x=>x%l===0n).length===1&&a[i*r0+j]%l===0n,"unique vanishing factor");gridChecks++;
       const norm=a.reduce((s,x)=>mod(s*x,m),1n),diff=mod(pow(c*X,N,m)-pow(Y,N,m),m);
       assert(norm===diff&&((a[i*r0+j]===0n)===(diff===0n)),"valuation norm");valuationChecks++;
       const idx=(u,v)=>((u%p0+p0)%p0)*r0+(v%r0+r0)%r0;
       const corners=[a[idx(i,j)],a[idx(i-2,j-2)],a[idx(i,j-2)],a[idx(i-2,j)]];
       assert(corners.slice(1).every(x=>x%l!==0n),"rectangle isolates valuation");rectangleChecks++;
     }
   }
   let hits=0;
   for(let a=1;a<p0;a++)for(let b=1;b<r0;b++)for(let i=0;i<p0;i++)for(let j=0;j<r0;j++){
    const corners=[[-1,-1],[-1,1],[1,-1],[1,1]].map(([u,v])=>[mod(i+a*u,p0),mod(j+b*v,r0)]);
    const n=corners.filter(([u,v])=>u===0&&v===0).length;
    assert(n<=1,"distinct rectangle embeddings");
    hits+=n;
   }
   assert(hits===4*(p0-1)*(r0-1),"bad embedding count");embeddingChecks++;
   summaries.push({p:p0,r:r0,q:q0,auxPrime:l0,gridSize:p0*r0,discriminantNormExponent:(p0-1)*(r0-1)*(q0-1)});
 }
 const trim=a=>{while(a.length&&a[a.length-1]===0)a.pop();return a};
 function det(A,l){let d=1,n=A.length;for(let i=0;i<n;i++){let j=i;while(j<n&&!A[j][i])j++;if(j===n)return 0;if(j!==i){[A[j],A[i]]=[A[i],A[j]];d=mod(-d,l)}const x=A[i][i];d=mod(d*x,l);const u=Number(inv(BigInt(x),BigInt(l)));for(let k=i+1;k<n;k++){let t=mod(A[k][i]*u,l);for(let z=i;z<n;z++)A[k][z]=mod(A[k][z]-t*A[i][z],l)}}return d}
 for(const q of [3,5,7,11,13,17])for(const l of [101,103,109]){
   let a=[2],b=[0,1];for(let n=2;n<=q;n++){let c=[0,...b];for(let k=0;k<a.length;k++)c[k]=mod(c[k]-a[k],l);[a,b]=[b,c]}
   for(let T=0;T<l;T++){
     const f=b.slice();f[0]=mod(f[0]-T,l);const g=trim(f.slice(1).map((x,i)=>mod(x*(i+1),l)));
     const n=f.length-1,m=g.length-1,S=Array.from({length:n+m},()=>Array(n+m).fill(0));
     const ff=f.slice().reverse(),gg=g.slice().reverse();
     for(let i=0;i<m;i++)for(let k=0;k<=n;k++)S[i][i+k]=ff[k];
     for(let i=0;i<n;i++)for(let k=0;k<=m;k++)S[m+i][i+k]=gg[k];
     const disc=mod((n*(n-1)/2%2?-1:1)*det(S,l),l);
     const expected=Number(mod(pow(BigInt(q),BigInt(q),BigInt(l))*pow(BigInt(4-T*T),BigInt((q-1)/2),BigInt(l)),BigInt(l)));
     assert(disc===expected,"Dickson discriminant");discChecks++;
   }
   for(let v=1;v<l;v++){
     const x=Number(mod(BigInt(v)+inv(BigInt(v),BigInt(l)),BigInt(l)));let y=0;for(let k=b.length-1;k>=0;k--)y=mod(y*x+b[k],l);
     assert(y===Number(mod(pow(BigInt(v),BigInt(q),BigInt(l))+pow(inv(BigInt(v),BigInt(l)),BigInt(q),BigInt(l)),BigInt(l))),"Dickson inversion");dicksonChecks++;
   }
 }
 const l=3181n,q=11n,c=2859772706641823255791n,N=15n,M=q**13n;
 const P=440n,Q=425n,X=967n,Y=561n;
 assert(prime(Number(l))&&pow(P,3n,l)===1n&&P!==1n&&pow(Q,5n,l)===1n&&Q!==1n,"split cyclotomic roots");fixtureChecks++;
 assert(pow(X,3n,l)===3n&&pow(Y,5n,l)===10n,"split radical roots");fixtureChecks++;
 const D=243n*c**N-1000n;
 assert(D>0n&&c%10n===1n,"positive coprime bases");fixtureChecks++;
 assert(mod(D,M)===q**q,"singular local qth power");fixtureChecks++;
 assert(mod(D,l*l)===3120561n&&mod(D,l)===0n&&mod(D/l,l)===981n,"exact tame valuation one");fixtureChecks++;
 const w=mod(Y*inv(c*X,l),l),U=mod(P*inv(Q,l)+Q*inv(P,l),l),V=mod(P*Q+inv(P*Q,l),l);
 assert(w===263n&&mod(1n-U*w+w*w,l)===0n&&mod(1n-V*w+w*w,l)!==0n,"rectangle numerator only");fixtureChecks++;
 const Pl=lift(P,3n,1n,l),Ql=lift(Q,5n,1n,l),Xl=lift(X,3n,3n,l),Yl=lift(Y,5n,10n,l),m=l*l;
 const wl=mod(Yl*inv(c*Xl,m),m),Ul=mod(Pl*inv(Ql,m)+Ql*inv(Pl,m),m),Vl=mod(Pl*Ql+inv(Pl*Ql,m),m);
 const num=mod(1n-Ul*wl+wl*wl,m),den=mod(1n-Vl*wl+wl*wl,m);
 const h=mod((Pl*inv(Ql,m)-Ql*inv(Pl,m))*inv(Pl*Ql-inv(Pl*Ql,m),m),m);
 const k=mod(num*inv(den*h,m),m);
 assert(k%l===0n&&k!==0n,"Kummer valuation one");fixtureChecks++;
 return {status:"PASS_EXACT_AR77_IDENTITIES",gridChecks,valuationChecks,rectangleChecks,discChecks,dicksonChecks,fixtureChecks,embeddingChecks,summaries,fixture:{p:3,r:5,q:11,A0:10,C0:3,a:1,c:String(c),ell:String(l),qMod:String(M),qRemainder:String(mod(D,M)),ellSquaredRemainder:String(mod(D,m)),kModEllSquared:String(k)}};
}
console.log(JSON.stringify(verifyAR77(),null,2));
