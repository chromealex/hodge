// Stage 178: jump normalization and quadratic relation checks on the two-branch orbit.
// This does not certify the existence of a numerical specialization inequality.
function audit(){
 const ck=(b,m)=>{if(!b)throw Error(m)};
 const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
 const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
 const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],sub=(a,b)=>add(a,neg(b)),mul=([a,b],[c,d])=>Q(a*c,b*d),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>sub(a,b)[0]===0n;
 let checks=0;
 const m=[Q(4,27),Q(1,6),Q(1,18),Q(3,256),Q(1,512)];
 const p0=div(mul(m[0],m[4]),mul(m[2],m[2])),p1=div(mul(m[1],m[3]),mul(m[2],m[2]));
 ck(eq(p0,Q(3,32))&&eq(p1,Q(81,128)),"jump pair normalization");checks+=2;
 ck(eq(div(mul(Q(27),p0),p1),Q(4)),"relative coefficient");checks++;
 ck(eq(div(mul(Q(12),p0),Q(3)),Q(3,8)),"sqrt3 coefficient");checks++;
 const C=(a,b=0)=>[Q(a),Q(b)],ca=(a,b)=>a.map((v,i)=>add(v,b[i])),cn=a=>a.map(neg),cs=(a,b)=>ca(a,cn(b)),cm=([a,b],[c,d])=>[sub(mul(a,c),mul(b,d)),add(mul(a,d),mul(b,c))],conj=([a,b])=>[a,neg(b)];
 for(const [a,b,c,d] of [[2,3,5,7],[0,2,-3,1],[9,-4,1,8]]){
  const u=C(a,b),v=C(c,d),cross=cs(cm(u,conj(v)),cm(conj(u),v));
  const z=cm([Q(0),Q(1,2)],cross);
  ck(eq(z[0],Q(a*d-b*c))&&eq(z[1],Q(0)),"cross product sign");checks++;
 }
 const basis=i=>Array.from({length:5},(_,j)=>Q(i===j?1:0));
 const gram=v=>[1,-4,6,-4,1].reduce((r,b,i)=>add(r,mul(Q(b),mul(v[i],v[4-i]))),Q(0));
 const testPairs=[[basis(0),basis(4)],[basis(1),basis(3)],[[Q(1),Q(0),Q(1),Q(0),Q(-3)],basis(0)]];
 const rows=testPairs.map(([u,v])=>{
  ck(eq(gram(u),Q(0))&&eq(gram(v),Q(0)),"isotropic pair");checks+=2;
  return [sub(mul(u[0],v[4]),mul(v[0],u[4])),sub(mul(u[1],v[3]),mul(v[1],u[3])),mul(sub(u[2],v[2]),sub(u[2],v[2]))];
 });
 ck(eq(rows[0][0],Q(1))&&eq(rows[0][1],Q(0))&&eq(rows[0][2],Q(0)),"first isolating pair");checks++;
 ck(eq(rows[1][0],Q(0))&&eq(rows[1][1],Q(1))&&eq(rows[1][2],Q(0)),"second isolating pair");checks++;
 ck(eq(rows[2][2],Q(1)),"third isolating pair");checks++;
 return {status:"PASS",checks,jumpRatios:[p0.join("/"),p1.join("/")],unscaledEvaluationMatrix:rows.map(r=>r.map(v=>v.join("/")))};
}
console.log(JSON.stringify(audit(),null,2));
