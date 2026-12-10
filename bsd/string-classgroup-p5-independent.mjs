import {readFileSync} from 'node:fs';
function verify(data){
 const ck=(b,s)=>{if(!b)throw Error(s)},m=(a,b)=>(a%b+b)%b;
 const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
 const sq=a=>mul(a,a),zero=[0n,0n],C=[-289n,-578n],P=5;
 // Discriminant upper bound and rational Minkowski inequality pi > 314159/100000.
 const disc=2n**18n*17n**4n*5n**3n,fac=40320n,den=8n**8n;
 ck(disc*fac**2n*(400000n)**8n < BigInt(data.bound)**2n*den**2n*314159n**8n,"Minkowski bound");
 function normDet(co){
  let a=co.map(([x,y],j)=>[BigInt(x)*(j<2?17n:1n),BigInt(y)*(j<2?17n:1n)]);
  let matrix=Array.from({length:4},()=>Array.from({length:4},()=>zero));
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){let k=i+j;matrix[k%4][j]=k<4?a[i]:mul(a[i],C)}
  let det=zero;
  function walk(perm,used){if(perm.length===4){let invs=0,t=[1n,0n];for(let j=0;j<4;j++){t=mul(t,matrix[j][perm[j]]);for(let i=0;i<j;i++)if(perm[i]>perm[j])invs++}det=add(det,invs%2?t.map(v=>-v):t);return}
   for(let i=0;i<4;i++)if(!used.includes(i))walk([...perm,i],[...used,i]);}
  walk([],[]);let n=det[0]**2n+det[1]**2n;ck(n%17n**8n===0n,"integral norm");return n/17n**8n;
 }
 const M=data.bound,sieve=new Uint8Array(M+1);sieve.fill(1,2);for(let q=2;q*q<=M;q++)if(sieve[q])for(let n=q*q;n<=M;n+=q)sieve[n]=0;
 const inv=(a,b)=>{let u=1n,v=0n,k=b;a=m(a,b);while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ck(a===1n,"inverse");return m(u,k)};
 const invN=(a,b)=>Number(inv(BigInt(a),BigInt(b)));
 const fm=(a,b,q)=>mul(a,b).map(v=>m(v,q));
 const cols=[],split=new Map(),inert=new Map();
 for(let q=3;q<=M;q++)if(sieve[q]&&q!==5&&q!==17){
 if(q%4===1){const groups=new Map(),factor=invN(578,q);for(let r=1;r<q;r++){let r4=m(m(r*r,q)**2,q),i=m(-(r4+289)*factor,q);if(m(i*i+1,q)===0){if(!groups.has(i))groups.set(i,[]);groups.get(i).push(r)}}for(const i of [...groups.keys()].sort((a,b)=>a-b)){const group=groups.get(i);ck(group.length===4,"root count");const r=group[0],roots=[r];for(let k=1;k<4;k++)roots.push(m(roots[k-1]*invN(i,q),q));ck(roots.every(t=>group.includes(t)),"root permutation");let ix=cols.length;cols.push([q,i,r]);if(!split.has(q))split.set(q,[]);split.get(q).push({ix,i,roots})}}
 else if(q*q<=M){const target=[m(-289,q),m(-578,q)];let group=[];for(let x=0;x<q;x++)for(let y=0;y<q;y++){let r=[x,y],r2=fm(r,r,q);if(fm(r2,r2,q).join(",")===target.join(","))group.push(r)}if(!group.length)continue;ck(group.length===4,"inert root count");let r=group[0],roots=[r];for(let k=1;k<4;k++)roots.push(fm(roots[k-1],[0,q-1],q));ck(roots.every(t=>group.some(s=>s.join(",")===t.join(","))),"inert permutation");let ix=cols.length;cols.push([q,null,r]);inert.set(q,{ix,roots})}
 }
 ck(JSON.stringify(cols)===JSON.stringify(data.columns),"independent generators");
 function exactVal(co,q,r,e){let P=BigInt(q),R=BigInt(r),mod=P;for(let k=0;k<e;k++){let next=mod*P,f=R**8n+578n*R**4n+417605n,df=8n*R**7n+2312n*R**3n;ck(f%mod===0n,"Hensel lift");R=m(R-f/mod*inv(df,P)*mod,next);mod=next}
 let I=m(-(R**4n+289n)*inv(578n,mod),mod);ck(m(I*I+1n,mod)===0n,"recover i");let v=m(R*R*inv(17n,mod),mod),[a,b,c,d]=co.map(([x,y])=>BigInt(x)+BigInt(y)*I);let z=m(a+b*R+c*v+d*R*v,mod);ck(z!==0n,"valuation bound");let n=0;while(z%P===0n){z/=P;n++}return n}
 const mat=[];let totalVal=0;
 for(const w of data.witness){let N=normDet(w.co);ck(N===BigInt(w.norm),"determinant norm");let product=1n,last=1;for(const[q,e]of w.factors){ck(sieve[q]&&q>last&&e>0,"prime factors");last=q;product*=BigInt(q)**BigInt(e)}ck(product===N,"exact smooth norm");
 let row=new Int32Array(cols.length);for(const[q,e]of w.factors){if([2,5,17].includes(q))continue;if(q%4===1){for(const{ix,roots}of split.get(q)||[])for(let k=0;k<4;k++){let v=exactVal(w.co,q,roots[k],e);totalVal++;row[ix]=m(row[ix]+[1,2,4,3][k]*v,5)}}else{ck(q*q<=M,"large inert");if(!inert.has(q))continue;const{ix,roots}=inert.get(q);let zeros=0;for(let k=0;k<4;k++){let r=roots[k],v=fm(fm(r,r,q),[invN(17,q),0],q);let[a,b,c,d]=w.co;let z=add(add(a,fm(b,r,q)),add(fm(c,v,q),fm(d,fm(r,v,q),q)));if(z.every(x=>m(x,q)===0)){zeros++;row[ix]=m(row[ix]+[1,2,4,3][k],5)}}ck(2*zeros===e,"inert valuations")}}
 let sparse=Array.from(row).map((v,i)=>[i,v]).filter(x=>x[1]!==0);ck(JSON.stringify(sparse)===JSON.stringify(w.row),"independent valuation row");mat.push(row)
 }
 let rank=0;for(let j=0;j<cols.length;j++){let i=rank;while(i<mat.length&&!mat[i][j])i++;if(i===mat.length)continue;[mat[i],mat[rank]]=[mat[rank],mat[i]];let u=[0,1,3,2,4][mat[rank][j]];for(let k=j;k<cols.length;k++)mat[rank][k]=m(mat[rank][k]*u,5);for(let i=rank+1;i<mat.length;i++){let c=mat[i][j];if(c)for(let k=j;k<cols.length;k++)mat[i][k]=m(mat[i][k]-c*mat[rank][k],5)}rank++}
 ck(rank===316&&cols.length===317,"dense rank");
 return {status:"PASS_INDEPENDENT_MINKOWSKI_CERTIFICATE",discriminantUpper:disc.toString(),bound:M,generators:cols.length,determinantNorms:data.witness.length,valuationChecks:totalVal,rank,nullity:cols.length-rank};
}
console.log(JSON.stringify(verify(JSON.parse(readFileSync(new URL('./string-classgroup-p5-certificate.json',import.meta.url),'utf8'))),null,2));
