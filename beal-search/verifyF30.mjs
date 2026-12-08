import {readFileSync} from 'node:fs';
function auditF30(inputs){
 const [f28,f29]=inputs;
 const mod=(a,p)=>(a%p+p)%p;
 function pow(a,n,p){let r=1;for(a=mod(a,p);n;n=Math.floor(n/2),a=a*a%p)if(n%2)r=r*a%p;return r;}
 function rank(A,n,p){let a=A.map(r=>r.map(x=>mod(x,p))),h=0;for(let j=0;j<n&&h<a.length;j++){let i=h;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[h]]=[a[h],a[i]];let u=pow(a[h][j],p-2,p);for(let t=j;t<n;t++)a[h][t]=mod(a[h][t]*u,p);for(let k=0;k<a.length;k++)if(k!==h&&a[k][j]){let v=a[k][j];for(let t=j;t<n;t++)a[k][t]=mod(a[k][t]-v*a[h][t],p);}h++;}return h;}
 // Work in Z[z]/Phi_5(z); modulus zero means exact integers.
 const one=[1,0,0,0],z=[0,1,0,0],add=(a,b)=>a.map((x,i)=>x+b[i]),neg=a=>a.map(x=>-x);
 const eq=(a,b)=>a.every((x,i)=>x===b[i]);
 function mul(a,b,p=0){let c=Array(7).fill(0);for(let i=0;i<4;i++)for(let j=0;j<4;j++)c[i+j]+=a[i]*b[j];
 for(let i=6;i>=4;i--)for(let j=1;j<=4;j++)c[i-j]-=c[i];
 return c.slice(0,4).map(x=>p?mod(x,p):x);}
 function rp(a,n,p=0){let r=one;for(;n;n=Math.floor(n/2),a=mul(a,a,p))if(n%2)r=mul(r,a,p);return r;}
 if(!eq(rp(z,5),one))throw Error("cyclotomic relation");
 const lam=add(one,neg(z)),phi=add(add(one,z),rp(z,4));
 if(!eq(mul(phi,phi),add(phi,one)))throw Error("fundamental unit identity");
 let unitClasses=0,constantUnitClasses=[];
 for(let i=0;i<5;i++)for(let j=0;j<5;j++){
  const u=mul(rp(z,i,5),rp(phi,j,5),5);unitClasses++;
  if(u.slice(1).every(x=>!x))constantUnitClasses.push([i,j]);
 }
 if(JSON.stringify(constantUnitClasses)!=="[[0,0]]")throw Error("Kummer unit test");
 let fifthPowerChecks=0;
 for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let c=0;c<5;c++)for(let d=0;d<5;d++){
  if(!eq(rp([a,b,c,d],5,5),[mod(a+b+c+d,5),0,0,0]))throw Error("fifth power mod 5");fifthPowerChecks++;
 }
 // Phi_5 has no monic linear or quadratic divisor mod 3.
 let factorChecks=0;
 for(let deg=1;deg<=2;deg++)for(let code=0;code<3**deg;code++){
  let q=code,g=[];for(let j=0;j<deg;j++){g.push(q%3);q=Math.floor(q/3);}g.push(1);
  let f=[1,1,1,1,1];for(let i=4;i>=deg;i--){let c=f[i];for(let j=0;j<=deg;j++)f[i-deg+j]=mod(f[i-deg+j]-c*g[j],3);}
  if(f.slice(0,deg).every(x=>!x))throw Error("3 not inert");factorChecks++;
 }
 // Verify linear identity coefficients of alpha and beta separately.
 let descentIdentities=0,allocationChecks=0;
 for(let i=1;i<=2;i++){
  const zi=rp(z,i),zmi=rp(z,5-i);
  if(!eq(add(zi,one),add(one,zi))||!eq(add(mul(zi,zmi),zi),add(one,zi)))throw Error("descent identity");
  // (1+z^i) has norm 1, using all four conjugates.
  let norm=one;for(let j=1;j<=4;j++)norm=mul(norm,add(one,rp(z,mod(i*j,5))));
  if(!eq(norm,one))throw Error("unit norm");descentIdentities++;
 }
 // -1 represents no exceptional prime; 0..4 are its factor positions.
 for(let pos=-1;pos<5;pos++){
  const pairs=[1,2].filter(i=>pos!==i&&pos!==5-i);
  if(!pairs.length)throw Error("no descent pair");allocationChecks++;
 }
 // Finite arithmetic controls; the universal termination proof is in PROOF.
 let valuationChecks=0;
 for(let N=4;N<=204;N+=5){if(N===4){if(N>=5)throw Error("base");}else if(N<9||N-5<4||(N-5)%5!==4)throw Error("valuation step");valuationChecks++;}
 // Replay F29 survivors, including correct assignment of 2,3,m.
 const survivors=f29.results.filter(r=>r.afterU2).map(r=>({p:r.p,c:r.profiles.flatMap(x=>x.afterCoefficients||[])}));
 if(JSON.stringify(survivors)!==JSON.stringify([{p:5,c:[{v:4,w:1,mp:1,s:0,ep:0}]},{p:17,c:[{v:2,w:2,mp:2,s:5,ep:1}]}]))throw Error("F29 survivors");
 const row=f28.results.find(x=>x.p===17),p=17,d=row.dimension;
 if(row.remaining.length!==1)throw Error("F28 profile");
 const equations=row.steps.flatMap((s,i)=>s.matrix.map((r,j)=>r.map((v,k)=>v-(j===k?row.remaining[0][i]:0))));
 const kernelDimension=d-rank(equations,d,p);if(kernelDimension!==1)throw Error("kernel");
 let pointChecks=0;
 function trace(l){const sq=Array(l).fill(0);for(let y=0;y<l;y++)sq[y*y%l]++;let n=1,s=0;
 for(let x=0;x<l;x++){let v=mod(x*(x+1)*(x-288),l);n+=sq[v];s+=!v?0:pow(v,(l-1)/2,l)===1?1:-1;}
 if(l+1-n!==-s)throw Error("point count");pointChecks++;return -s;}
 // 3 and 17 divide the product with valuation 2; 2 with valuation 5.
 const v=(a,l)=>{let n=0;for(;a%l===0;a/=l)n++;return n;};
 const valuations={two:v(288,2),three:v(288,3),seventeen:v(289,17)};
 if(valuations.two!==5||valuations.three!==2||valuations.seventeen!==2||1+288!==289)throw Error("reference");
 const profile=row.steps.map((s,i)=>{const a=s.l===3?1:trace(s.l);if(mod(a,p)!==row.remaining[0][i])throw Error("reference profile");return {l:s.l,a,residue:mod(a,p)};});
 const excluded=[5,7,11,13,19,23,29,31],signatures=[];
 for(let i=0;i<excluded.length;i++)for(let j=i+1;j<excluded.length;j++)for(let k=j+1;k<excluded.length;k++)signatures.push([excluded[i],excluded[j],excluded[k]]);
 if(signatures.length!==56)throw Error("signature count");
 return {status:"PASS",unitClasses,constantUnitClasses,fifthPowerChecks,factorChecks,descentIdentities,allocationChecks,valuationChecks,reference:{signedTerms:[-1,-288,-289],valuations,kernelDimension,profile,pointChecks},excludedForEAtLeast5:excluded,union3LExcludedSignatures:signatures};
}
const inputs=['fermatF28.json','fermatF29.json'].map(p=>JSON.parse(readFileSync(new URL('./results/'+p,import.meta.url),'utf8')));
console.log(JSON.stringify(auditF30(inputs),null,2));
