// STRING-05: exact integral attractor planes and point-counted tensor Euler factors.
function verify(){
 const ok=(v,s)=>{if(!v)throw Error(s)};let checks=0;
 const vec=n=>Array(8).fill(0n).map((_,i)=>BigInt(i===n));
 const pop=n=>(n&1)+((n>>1)&1)+((n>>2)&1);
 const dot=(x,y)=>x.reduce((s,a,i)=>s+a*y[i],0n);
 const J=(v,j)=>{let r=Array(8).fill(0n);for(let i=0;i<8;i++)r[i^(1<<j)]+=((i>>j)&1?1n:-1n)*v[i];return r};
 const sum=(x,y)=>x.map((a,i)=>a+y[i]),scale=(a,x)=>x.map(v=>a*v);
 const pair=(x,y)=>x.reduce((s,a,i)=>s+a*y[7^i]*(pop(i)%2?1n:-1n),0n);
 const plane=(s2,s3)=>{let u=[],v=[];for(let i=0;i<8;i++){const k=pop(i),sgn=BigInt(((i&2)?s2:1)*((i&4)?s3:1));u.push(k%2===0?sgn*(k===0?1n:-1n):0n);v.push(k%2===1?sgn*(k===1?1n:-1n):0n)}return {s2,s3,u,v}};
 const planes=[plane(1,1),plane(1,-1),plane(-1,1),plane(-1,-1)];
 const columns=planes.flatMap(({u,v})=>[u,v]);
 for(let a=0;a<8;a++)for(let b=0;b<8;b++){ok(dot(columns[a],columns[b])===(a===b?4n:0n),"orthogonal Hadamard");checks++}
 for(const {s2,s3,u,v} of planes)for(const w of [u,v]){
  ok(J(J(w,1),0).every((a,i)=>a===-BigInt(s2)*w[i]),"J12 eigen");
  ok(J(J(w,2),0).every((a,i)=>a===-BigInt(s3)*w[i]),"J13 eigen");checks+=2;
 }
 for(let a=0;a<8;a++)for(let b=0;b<8;b++){
   let x=pair(columns[a],columns[b]);
   if((a>>1)!==(b>>1))ok(x===0n,"orthogonal cup");
   else if(a===b)ok(x===0n,"alternating");
   else ok(x===(a%2?-1n:1n)*4n*BigInt(planes[a>>1].s2*planes[a>>1].s3),"plane polarization");
   checks++;
 }
 for(let j=0;j<8;j++){
  const x=vec(j),P=w=>sum(w,scale(-1n,J(J(w,1),0))),Q=w=>sum(w,scale(-1n,J(J(w,2),0)));
  const px=P(Q(x));ok(px.every((v,i)=>v===columns[0][i]*columns[0][j]+columns[1][i]*columns[1][j]),"projector matrix");checks++;
  ok(P(Q(px)).every((v,i)=>v===4n*px[i]),"4P idempotence");checks++;
 }
 const rank=8,index=4n**4n;
 const primes=[];for(let p=3;p<100;p++){if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(d=>p%d===0))continue;primes.push(p)}
 function trace(d,p){const P=BigInt(p),m=x=>(x%P+P)%P;let count=1n;for(let x=0n;x<P;x++)for(let y=0n;y<P;y++)if(m(y*y-x*x*x+BigInt(d*d)*x)===0n)count++;return P+1n-count}
 function polymul(a,b){let r=Array(a.length+b.length-1).fill(0n);a.forEach((v,i)=>b.forEach((w,j)=>r[i+j]+=v*w));return r}
 const mul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,x,k)=>s+x*B[k][j],0n)));
 const rows=[];let localFactors=0;
 for(let d of [1,5,34])for(let p of primes){if(d%p===0)continue;const l=BigInt(p),a=trace(d,p),f=[[0n,-l],[1n,a]],T=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>[0,1,2].reduce((z,k)=>z*f[(i>>k)&1][(j>>k)&1],1n)));
  let M=T,tr=[0n];for(let j=1;j<=8;j++){tr.push(M.reduce((s,r,k)=>s+r[k],0n));M=mul(M,T)}
  let c=[1n];for(let j=1;j<=8;j++){let v=0n;for(let i=1;i<=j;i++)v-=c[j-i]*tr[i];ok(v%BigInt(j)===0n,"Newton exact");checks++;c.push(v/BigInt(j))}
  let cub=a*a*a-3n*l*a,h=[1n,-l*a,l**3n],expected=polymul(polymul(polymul([1n,-cub,l**3n],h),h),h);
  ok(expected.every((x,j)=>x===c[j]),"tensor Euler factors");checks++;localFactors++;
  if(p===13||p===5||d===34&&p===29)rows.push({d,p,a:String(a),cubicTrace:String(cub),tensorPolynomial:c.map(String)});
 }
 return {status:"PASS_EXACT_ATTRACTOR_LATTICE_AND_TENSOR_EULER",checks,localFactors,rank,integralPlaneIndex:String(index),planePairing:"4",normalizedCentralCharge:"2(a^2+b^2) on product",eulerFixtures:rows};
}
console.log(JSON.stringify(verify(),null,2));
