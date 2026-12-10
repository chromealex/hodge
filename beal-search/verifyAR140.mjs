function ar140Census(p){
 const as=(b,m)=>{if(!b)throw Error(m)};
 const mod=x=>(x%p+p)%p,pow=(a,n)=>{let r=1;a=mod(a);while(n){if(n%2)r=mod(r*a);a=mod(a*a);n=Math.floor(n/2)}return r};
 as(p%33===1&&p>11&&p*p<Number.MAX_SAFE_INTEGER,"prime type");
 for(let j=2;j*j<=p;j++)as(p%j!==0,"prime");
 const xs=[];for(let x=0;x<p;x++)if(x*x%p*x%p===5)xs.push(x);as(xs.length===3,"split E");
 let z=2;while(pow(z,(p-1)/11)===1)z++;z=pow(z,(p-1)/11);
 const zs=Array.from({length:11},(_,i)=>pow(z,i));as(new Set(zs).size===11&&pow(z,11)===1,"zeta");
 const chi=new Int8Array(p);chi.fill(-1);chi[0]=0;for(let x=1;x<p;x++)chi[x*x%p]=1;
 const pw11=new Int32Array(p),roots=new Int32Array(p);roots.fill(-1);
 for(let x=0;x<p;x++){let q=pow(x,11);pw11[x]=q;roots[q]=x;}
 const iv=new Int32Array(p);iv[1]=1;for(let x=2;x<p;x++)iv[x]=mod(-Math.floor(p/x)*iv[p%x]);
 let fields=xs.map(X=>{
   let e=mod(1-4*X+2*(X*X%p)),a=12*iv[e]%p,b=e*iv[4]%p;
   as(roots[b]>=0&&b!==0,"split L");
   let alpha=zs.map(z=>z*roots[b]%p),theta=alpha.map(x=>a*x%p);
   as(new Set(theta).size===11&&alpha.every(x=>pow(x,11)===b),"eleven simple roots");
   function bit(U,T){let x=a*U%p,v=mod(x===T?11*pow(T,10):x-T);as(v!==0,"nonzero generalized evaluation");return chi[v]===-1?1:0}
   const target=theta.map(T=>bit(1,T)),mask=target.reduce((s,x,i)=>s+(x<<i),0);
   as(mask!==0,"exclude pole");
   let lookup=new Map(),num=0;
   for(let u=0;u<p;u++){if(!theta.every((T,i)=>bit(u,T)===target[i]))continue;let r=pw11[u];if(!lookup.has(r))lookup.set(r,[]);lookup.get(r).push(u);num++;}
   return {X,e,a,b,theta,target,mask,lookup,num};
 });
 let surviving=[],regular=0,local=0,singular=0;
 for(let t=0;t<=p;t++){
   let H=t===p?1:mod(t*t%p*t+5),u=fields.map(f=>{let V=t===p?1:mod(t+f.X);if(!V)return f.mask===0?[null]:[];return f.lookup.get(f.e*H%p*pow(iv[V],3)%p)||[]});
   if(t!==p&&!H){singular++;as(!u.every(a=>a.length),"singular pole exclusion");continue;}
   regular++;if(!u.every(a=>a.length))continue;local++;
   for(let a of u[0])for(let b of u[1])for(let c of u[2])if(a*b%p*c%p===1)surviving.push({t:t===p?"inf":t,us:[a,b,c]});
 }
 as(regular+singular===p+1&&singular===3&&local===1&&JSON.stringify(surviving)===JSON.stringify([{t:p-2,us:[1,1,1]}]),"complete unique profile");
 return {p,xs,z,fields:fields.map(({X,e,a,b,theta,mask,num})=>({X,e,a,b,theta,mask,matchingUValues:num})),surviving,regular,singular,local,allProfilesReplayed:true};
}

function ar140Local(p,xs,z){
 const as=(b,m)=>{if(!b)throw Error(m)};
 const mod=x=>(x%p+p)%p,m11=x=>(x%11+11)%11;
 const pow=(a,n,q=p)=>{a=(a%q+q)%q;let r=1;while(n){if(n%2)r=r*a%q;a=a*a%q;n=Math.floor(n/2)}return r};
 let z3=2;while(pow(z3,(p-1)/3)===1)z3++;z3=pow(z3,(p-1)/3);let cycle=xs.map(x=>xs.indexOf(x*z3%p));
 as(cycle.every(i=>i>=0)&&new Set(cycle).size===3&&cycle.every((j,i)=>j!==i),"cubic root cycle");
 let logs=new Map(Array.from({length:11},(_,i)=>[pow(z,i),i]));let log=x=>{let l=logs.get(pow(x,(p-1)/11));as(l!==undefined,"unit");return l};
 let A=[2,10,0,-6,-2,-1,0,2,2,0,1,0,-3,0,1],B=[11,25,-31,-6,8,-6,-13,19,3,-5,0,0,0,0,0];
 function ev(a,X,t){let s=0;for(let i=0;i<3;i++)for(let j=0;j<5;j++)s=mod(s+mod(mod(a[i*5+j]*pow(X,i))*pow(t,j)));return s}
 let directions=[8,6].map(k=>{
   let L=xs.map(X=>{let s=0;for(let j=1;j<=10;j++){let t=mod(pow(z,j)+pow(z,11-j)),den=ev(B,X,t);as(den!==0,"unit denominator");let v=ev(A,X,t)*pow(den,p-2)%p;s+=pow(j,10-k,11)*log(v)}return m11(s)});
   let H=L.map((v,i)=>m11(L[cycle[i]]-L[cycle[cycle[i]]]));as(m11(H.reduce((s,x)=>s+x,0))===0&&H.some(Boolean),"nonzero even weight vector");return {k,L,H}
 });
 const factors=[];let n=p-1;for(let i=2;i*i<=n;i++)if(n%i===0){factors.push(i);while(n%i===0)n/=i}if(n>1)factors.push(n);
 let g=2;while(factors.some(q=>pow(g,(p-1)/q)===1))g++;
 const eta=new Int8Array(p);eta.fill(-1);eta[0]=0;for(let i=1;i<p;i++)eta[i*i%p]=1;
 function det(A){let den=1n,sgn=1n;for(let i=0;i<A.length-1;i++){let k=i;while(k<A.length&&A[k][i]===0n)k++;if(k===A.length)return 0n;if(k!==i){[A[k],A[i]]=[A[i],A[k]];sgn=-sgn}let a=A[i][i];for(let j=i+1;j<A.length;j++)for(let l=i+1;l<A.length;l++){let n=A[j][l]*a-A[j][i]*A[i][l];as(n%den===0n,"Bareiss");A[j][l]=n/den}den=a}return sgn*A[A.length-1][A.length-1]}
 const counts=xs.map(X=>{
   let e=mod(1-4*X+2*mod(X*X)),a=12*pow(e,p-2)%p,c=3*pow(a,10)%p,cs=Array(11).fill(0);cs[0]=1;
   let t=1;for(let i=0;i<p-1;i++,t=t*g%p)cs[i%11]+=eta[mod(t-c)];
   as(t===1,"complete multiplicative orbit");
   let N=det(Array.from({length:10},(_,i)=>Array.from({length:10},(_,j)=>BigInt(cs[(i-j+11)%11]-cs[(10-j+11)%11])))),v=0;
   as(N>0n,"positive Jacobian order");while(N%11n===0n){v++;N/=11n}
   as(v===3,"phi depth");
   return {X,c,cs,order:String(N*11n**BigInt(v)),v}
 });
 as(counts.every(x=>x.order===counts[0].order),"same local order");
 return {p,xs,z,z3,cycle,primitiveGenerator:g,directions,counts,phiTorsionLength:3};
}

function verifyAR140(){
 const as=(b,m)=>{if(!b)throw Error(m)};
 let records=[215359,239713].map(p=>{let census=ar140Census(p),local=ar140Local(p,census.xs,census.z);return {p,census,local,requiredOddPrincipalPrimeIdeals:33,idealCertificate:"pending"}});
 as(JSON.stringify(records.map(r=>r.local.directions.find(x=>x.k===8).H))==="[[3,5,3],[7,2,2]]","weight-eight replay");
 as(records[0].local.counts[0].order==="462331378034182444455298048"&&records[1].local.counts[0].order==="791040626630696704339100672","Jacobian order replay");
 return {status:"PASS",records,ifEitherIdealAuditSucceeds:{traceDifferenceSubgroup:"B subset M4",mod11DimensionUpper:1,occupiedDisksAt980893Upper:1,saturationIndexDivisor:Array.from({length:7},(_,k)=>({distinctAdditionalPoints:k,minimum11PowerDivisor:String(11n**BigInt(Math.max(0,k-1)))}))},current:{tracePointUpper:7,primitiveQuadrupleUpper:6,FreyOccupiedDisksAt980893Upper:3,classParityCertified:false}};
}
console.log(JSON.stringify(verifyAR140(),null,2));
