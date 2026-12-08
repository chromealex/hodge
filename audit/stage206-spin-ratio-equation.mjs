// Stage 206: exact Taylor fixtures for the scalar ratio equation.
// This does not certify any algebraic degree of a specialized period.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};let checks=0;const test=(b,m)=>{ck(b,m);checks++};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),sub=(a,b)=>add(a,neg(b)),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>sub(a,b)[0]===0n;
const sum=xs=>xs.reduce(add,Q(0)),k=(a,b)=>mul(Q(a),b),z=()=>Q(0),N=7;
const fact=[1n];for(let i=1;i<=N+4;i++)fact.push(fact.at(-1)*BigInt(i));
const bin=(n,r)=>fact[n]/fact[r]/fact[n-r];
const cn=a=>[a,...Array.from({length:N},z)];
const sa=(a,b)=>a.map((v,i)=>add(v,b[i]||Q(0)));
const ss=(a,b)=>a.map((v,i)=>sub(v,b[i]||Q(0)));
const sm=(a,b)=>Array.from({length:N+1},(_,n)=>sum(Array.from({length:n+1},(_,i)=>mul(a[i]||Q(0),b[n-i]||Q(0)))));
const sc=(a,c)=>a.map(v=>mul(v,c));
const sd=(a)=>Array.from({length:N+1},(_,i)=>i<N?k(i+1,a[i+1]):Q(0));
const sv=(a,b)=>{const c=[];for(let i=0;i<=N;i++)c.push(div(sub(a[i]||Q(0),sum(Array.from({length:i},(_,j)=>mul(c[j],b[i-j])))),b[0]));return c};
const det=M=>{let a=M.map(r=>r.map(z=>z)),d=Q(1);for(let i=0;i<a.length;i++){let j=a.findIndex((r,k)=>k>=i&&r[i][0]!==0n);if(j<0)return Q(0);if(j!==i){[a[i],a[j]]=[a[j],a[i]];d=neg(d)}let p=a[i][i];d=mul(d,p);for(let j=i+1;j<a.length;j++){let t=div(a[j][i],p);a[j]=a[j].map((v,k)=>sub(v,mul(t,a[i][k])));}}return d};
const rows=[];
for(const [an,bn] of [[1,2],[8,1331],[27,125],[1,3]]){
const x=Array.from({length:N+1},(_,i)=>div(Q(an,bn),Q(fact[i]))),x2=sm(x,x),den=sm(ss(cn(Q(1)),x),ss(cn(Q(1)),x));
const A=[
sv(ss(sc(x2,Q(715,768)),sc(x,Q(755,1296))),den),
sv(ss(sc(x2,Q(278,72)),sc(x,Q(193,72))),den),
sv(ss(sc(x2,Q(427,72)),sc(x,Q(337,72))),den),
sv(sc(ss(x2,x),Q(4)),den)];
const solve=ini=>{const y=ini.map((v,i)=>div(Q(v),Q(fact[i])));for(let n=0;n<=N-4;n++){
const s=sum(A.map((a,i)=>sum(Array.from({length:n+1},(_,j)=>mul(a[j],mul(Q(fact[n-j+i],fact[n-j]),y[n-j+i]))))));
y.push(neg(mul(Q(fact[n],fact[n+4]),s)));
}return y};
const makeRows=w=>{
const d=[w];for(let i=1;i<=4;i++)d.push(sd(d.at(-1)));
let row=[sa(sa(sa(d[4],sm(A[3],d[3])),sm(A[2],d[2])),sm(A[1],d[1])),
sa(sa(sc(d[3],Q(4)),sc(sm(A[3],d[2]),Q(3))),sc(sm(A[2],d[1]),Q(2))),
sa(sc(d[2],Q(6)),sc(sm(A[3],d[1]),Q(3))),sc(d[1],Q(4))];
const R=[];
for(let i=0;i<4;i++){R.push(row.map(r=>r[0]));row=row.map((r,j)=>ss(sa(sd(r),j?row[j-1]:cn(Q(0))),sm(row[3],A[j])))}
return R};
for(const [i0,i1] of [[[1,2,3,4],[2,1,-1,3]],[[2,0,-1,3],[1,4,0,2]],[[3,-1,2,0],[-2,1,1,5]]]){
const y=solve(i0),v=solve(i1),w=sv(v,y),R=makeRows(w);
test(R.every(r=>eq(sum(r.map((c,i)=>mul(c,Q(i0[i])))),Q(0))),"annihilator identity");
test(eq(det(R),Q(0)),"ratio determinant");
}
const w=Array.from({length:N+1},z);w[4]=Q(1,24);
const R=makeRows(w);
test(R.every((r,i)=>r.slice(i+1).every(v=>v[0]===0n)),"triangular witness");
test(R.every((r,i)=>eq(r[i],Q(bin(4+i,4)))),"leading diagonal");
test(eq(det(R),Q(2625)),"nonzero witness");
rows.push({x:an+"/"+bn,witness:det(R).join("/"),ratioFixtures:3});
}
return {status:"PASS",checks,rows};
}
console.log(JSON.stringify(audit(),null,2));
