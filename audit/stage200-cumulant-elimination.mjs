// Stage 200: exact cumulant expansion, zeta elimination and two-point resultant.
// This does not certify algebraic independence of the evaluated G-data.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};let checks=0;const test=(b,m)=>{ck(b,m);checks++};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),sub=(a,b)=>add(a,neg(b)),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>sub(a,b)[0]===0n;
const sum=xs=>xs.reduce(add,Q(0)),k=(a,b)=>mul(Q(a),b),pow=(a,n)=>{let r=Q(1);while(n--)r=mul(r,a);return r};
for(const row of [[7,3,2,5,-2,4,6,9,8,2,3],[11,-4,3,8,5,-3,2,7,9,1,-2],[13,1,-5,2,4,2,3,11,-4,-1,5],[5,4,3,2,-3,7,-2,10,6,4,2]]){
 const [m,b,c,d,mp,bp,cp,dp,t,A,B]=row.map((v,i)=>Q(v,i%3+1));
 const z=Q(13,17),K2=add(b,k(5,t)),K3=add(c,k(420,z)),K4=add(d,k(86,pow(t,2)));
 const alpha=div(sub(A,Q(30)),Q(12)),beta=div(sub(sub(B,Q(161)),k(60,alpha)),Q(24));
 const direct=sum([pow(m,4),k(6,mul(pow(m,2),K2)),k(4,mul(m,K3)),k(3,pow(K2,2)),K4,k(12,mul(mul(alpha,t),add(pow(m,2),K2))),k(24,mul(beta,pow(t,2)))]);
 const compact=sum([pow(m,4),k(6,mul(pow(m,2),b)),k(4,mul(m,c)),k(3,pow(b,2)),d,mul(mul(A,t),add(pow(m,2),b)),mul(B,pow(t,2)),k(1680,mul(m,z))]);
 test(eq(direct,compact),"cumulant expansion");
 const derivative=sum([k(4,mul(pow(m,3),mp)),k(12,mul(mul(m,mp),b)),k(6,mul(pow(m,2),bp)),k(4,mul(mp,c)),k(4,mul(m,cp)),k(6,mul(b,bp)),dp,mul(mul(A,t),add(k(2,mul(m,mp)),bp)),k(1680,mul(mp,z))]);
 const f=div(bp,mp),g=div(cp,mp),h=div(dp,mp);
 const poly=sum([k(3,pow(m,4)),k(6,mul(f,pow(m,3))),mul(sum([k(6,b),k(4,g),mul(A,t)]),pow(m,2)),mul(sum([k(6,mul(b,f)),h,mul(mul(A,t),f)]),m),neg(k(3,pow(b,2))),neg(d),neg(mul(mul(A,t),b)),neg(mul(B,pow(t,2)))]);
 test(eq(poly,sub(mul(div(m,mp),derivative),compact)),"elimination quartic");
 test(eq(B,sum([Q(161),k(60,alpha),k(24,beta)])),"pi-fourth coefficient");
}
const bounds=[];
for(const [a0,a1,b0,b1,threshold] of [[-7286626,-7286625,31738810,31738811,485],[-5712892,-5712891,11756594,11756595,100]]){
 const lo=sum([Q(161),k(60,Q(a0,1000000)),k(24,Q(b0,1000000))]);
 const hi=sum([Q(161),k(60,Q(a1,1000000)),k(24,Q(b1,1000000))]);
 test(sub(lo,Q(threshold))[0]>0n,"nonzero coefficient certified by inherited interval");
 bounds.push([lo.join("/"),hi.join("/")]);
}
const det=M=>{let a=M.map(r=>r.map(z=>z)),d=Q(1);for(let i=0;i<a.length;i++){let j=a.findIndex((r,k)=>k>=i&&r[i][0]!==0n);if(j<0)return Q(0);if(j!==i){[a[i],a[j]]=[a[j],a[i]];d=neg(d)}let p=a[i][i];d=mul(d,p);for(let j=i+1;j<a.length;j++){let t=div(a[j][i],p);a[j]=a[j].map((v,k)=>sub(v,mul(t,a[i][k])));}}return d};
for(const row of [[2,3,-7,4,-1,5],[3,-5,2,7,4,-9],[1,2,1,1,-2,1],[1,0,-1,1,0,-1]]){
 const [a,b,c,d,e,f]=row.map(x=>Q(x)),z=Q(0);
 const R=det([[a,b,c,z],[z,a,b,c],[d,e,f,z],[z,d,e,f]]);
 const formula=sub(pow(sub(mul(a,f),mul(c,d)),2),mul(sub(mul(a,e),mul(b,d)),sub(mul(b,f),mul(c,e))));
 test(eq(R,formula),"resultant expression");
}
return {status:"PASS",checks,piFourthCoefficientBounds:bounds};
}
console.log(JSON.stringify(audit(),null,2));
