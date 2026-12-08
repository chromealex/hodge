// Stage 212: exact Hermite-Pade construction and outward residual bounds.
// This does not certify special-value independence or all-degree Padé failure.
function audit(){
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},lcm=(a,b)=>a/gcd(a,b)*b;
const ck=(b,m)=>{if(!b)throw Error(m)};let checks=0;const test=(b,m)=>{ck(b,m);checks++};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),sub=(a,b)=>add(a,neg(b)),div=(a,[c,d])=>mul(a,Q(d,c));
const sum=xs=>xs.reduce(add,Q(0)),K=(k,a)=>mul(Q(k),a),zero=()=>[Q(0),Q(0),Q(0)],cn=a=>[a,Q(0),Q(0)],ep=(a,b)=>a.map((v,i)=>add(v,b[i])),em=(a,b)=>a.map((_,i)=>sum(Array.from({length:i+1},(_,j)=>mul(a[j],b[i-j])))),es=(a,b)=>a.map(v=>mul(v,b)),eqt=(a,b)=>{let r=zero();for(let i=0;i<3;i++)r[i]=div(sub(a[i],sum(Array.from({length:i},(_,j)=>mul(r[j],b[i-j])))),b[0]);return r},pow=(a,j)=>{let r=cn(Q(1));while(j--)r=em(r,a);return r},poly=(co,a)=>co.reduceRight((s,c)=>ep(em(s,a),cn(c)),zero());
const A=[Q(-755,1296),Q(-193,72),Q(-337,72),Q(-4),Q(-2)],B=[Q(715,768),Q(278,72),Q(427,72),Q(4),Q(1)];
const ne=n=>[Q(n),Q(-1),Q(0)],step=n=>{const d=pow(ne(n),4);return [es(eqt(poly(A,ne(n-1)),d),Q(-1)),es(eqt(poly(B,ne(n-2)),d),Q(-1))]};
const N=6,R=[cn(Q(1))];
for(let n=1;n<=3*(N+1);n++){const [a,b]=step(n);R.push(ep(em(a,R[n-1]),n>=2?em(b,R[n-2]):zero()));}
const primitive=v=>{let den=v.reduce((d,q)=>lcm(d,q[1]),1n),w=v.map(q=>q[0]*(den/q[1])),g=w.reduce(gcd,0n);ck(g>0n,"zero row");return {v:w.map(q=>q/g),den,g}};
const pade=n=>{
 const m=3*(n+1),row=k=>Array.from({length:m},(_,i)=>{let j=Math.floor(i/(n+1)),d=i%(n+1);return k<d?Q(0):R[k-d][j]});
 let M=Array.from({length:m-1},(_,k)=>row(k)),piv=[],rr=0;
 for(let c=0;c<m&&rr<M.length;c++){let t=M.findIndex((r,i)=>i>=rr&&r[c][0]!==0n);if(t<0)continue;[M[t],M[rr]]=[M[rr],M[t]];let p=M[rr][c];M[rr]=M[rr].map(q=>div(q,p));for(let i=0;i<M.length;i++){if(i===rr)continue;let f=M[i][c];if(f[0])M[i]=M[i].map((q,j)=>sub(q,mul(f,M[rr][j])))}piv.push(c);rr++}
 test(rr===m-1,"rank");
 let free=Array.from({length:m},(_,i)=>i).find(i=>!piv.includes(i)),v=Array.from({length:m},()=>Q(0));v[free]=Q(1);piv.forEach((c,i)=>v[c]=neg(M[i][free]));
 const p=primitive(v).v;for(let i=0;i<m-1;i++)test(sum(row(i).map((q,j)=>mul(q,Q(p[j]))))[0]===0n,"vanishing");
 const leading=sum(row(m-1).map((q,j)=>mul(q,Q(p[j]))));test(leading[0]!==0n,"exact order");
 return {n,p,order:m-1};
};
const forms=Array.from({length:N},(_,i)=>pade(i+1));
const C=Q(1,8),choose=(n,k)=>{let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n+1-i)/BigInt(i);return b};
const shifted=(co,a)=>Array.from({length:5},(_,i)=>sum(co.slice(i).map((v,j)=>mul(mul(Q(choose(i+j,i)),v),Array.from({length:j},()=>a).reduce(mul,Q(1))))));
for(const [co,shift,bound] of [[A,Q(7,8),3],[B,Q(15,8),1]]){
 let maj=shifted(co.map(([n,d])=>[abs(n),d]),C),den=shifted([Q(0),Q(0),Q(0),Q(0),Q(bound)],shift);
 test(den.every((v,i)=>sub(v,maj[i])[0]>=0n),"coefficient majorant")
}
const S=10n**220n;
const floor=(a,b)=>{ck(b>0n,"floor");let q=a/b;return a<0n&&a%b?q-1n:q},ceil=(a,b)=>-floor(-a,b);
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]],scale=(a,[n,d])=>{if(n<0n)a=[a[1],a[0]];return [floor(a[0]*n,d),ceil(a[1]*n,d)]};
const itprod=(a,b)=>a.map((_,i)=>Array.from({length:i+1},(_,j)=>scale(b[i-j],a[j])).reduce(plus,[0n,0n]));
const ip=(a,b)=>a.map((v,i)=>plus(v,b[i]));
const evalR=(x,T)=>{
 let old=[[0n,0n],[0n,0n],[0n,0n]],cur=[[S,S],[0n,0n],[0n,0n]],s=cur;
 for(let n=1;n<=T;n++){let [a,b]=step(n);let t=ip(itprod(es(a,x),cur),itprod(es(b,mul(x,x)),old));s=ip(s,t);old=cur;cur=t}
 let q=mul(x,Q(7,2)),powN=Q(q[0]**BigInt(T+1),q[1]**BigInt(T+1)),base=div(powN,sub(Q(1),q));
 return s.map((v,j)=>{let err=ceil(S*8n**BigInt(j)*base[0],base[1]);return [v[0]-err,v[1]+err]});
};
const evalRow=(p,n,x)=>primitive(Array.from({length:3},(_,j)=>p.slice(j*(n+1),(j+1)*(n+1)).reduceRight((s,v)=>add(mul(s,x),Q(v)),Q(0))));
const det3=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
const vp=(v,p)=>{if(v===0n)return Infinity;let n=0;while(v%p===0n){v/=p;n++}return n};
const ds=(n,p)=>{let s=0;while(n){s+=n%p;n=Math.floor(n/p)}return s};
const results=[];
for(const [a,b,T] of [[8,1331,240],[27,125,1200]]){
 let x=Q(a,b),I=evalR(x,T),rows=[],V=[];
 let partial=Q(1),xp=Q(1);
 for(let n=1;n<R.length;n++){xp=mul(xp,x);partial=add(partial,mul(R[n][0],xp));for(const p of [2n,3n]){let expected=-6*n+2*ds(n,Number(p))+n*(vp(BigInt(a),p)-vp(BigInt(b),p));test(vp(partial[0],p)-vp(partial[1],p)===expected,"partial sum valuation")}}
 for(const form of forms){const p=evalRow(form.p,form.n,x),L=p.v.map((v,i)=>scale(I[i],Q(v))).reduce(plus,[0n,0n]);
 const max=L.map(abs).reduce((a,b)=>a>b?a:b),min=L[0]>0n?L[0]:L[1]<0n?-L[1]:0n;
 test(min>S,"certified residual exceeds 1");
 const h=p.v.map(abs).reduce((a,b)=>a>b?a:b);
 const lo=String(min).length-1-220,hi=String(max).length-220;test(lo+1===hi,"single power decade");
 const bd=BigInt(b)**BigInt(form.n);test(bd%p.den===0n,"homogeneous denominator");
 const content=p.g*(bd/p.den);
 V.push(p.v);
 rows.push({n:form.n,ord:form.order,heightDigits:String(h).length,evalContent:String(content),residualDecade:[lo,hi]});
 }
 const d=det3(...V.slice(0,3));test(d!==0n,"evaluated rank 3");
 results.push({x:a+"/"+b,T,rows,firstThreeDetDigits:String(abs(d)).length});
}
return {status:"PASS",checks,results};
}
console.log(JSON.stringify(audit(),null,2));
