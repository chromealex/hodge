// Stage 214: exact moment and scalar Pade checks, including reduced denominators.
// Approximate lambda is for display only; all checks and residual decades are rational.
function audit(){
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const ck=(b,m)=>{if(!b)throw Error(m)};let checks=0;const test=(b,m)=>{ck(b,m);checks++};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),sub=(a,b)=>add(a,neg(b)),div=(a,[c,d])=>mul(a,Q(d,c)),cmp=(a,b)=>{let v=sub(a,b)[0];return v<0n?-1:v>0n?1:0};
const sum=xs=>xs.reduce(add,Q(0)),K=(k,a)=>mul(Q(k),a),sq=a=>mul(a,a);
const evalP=(a,x)=>a.reduceRight((s,c)=>add(mul(s,x),c),Q(0));
const A=[Q(-755,1296),Q(-193,72),Q(-337,72),Q(-4),Q(-2)],B=[Q(715,768),Q(278,72),Q(427,72),Q(4),Q(1)];
const N=8,M=[Q(1)];
for(let n=1;n<=2*N;n++)M.push(div(neg(add(mul(evalP(A,Q(n-1)),M[n-1]),n>=2?mul(evalP(B,Q(n-2)),M[n-2]):Q(0))),Q(BigInt(n)**4n)));
let arcs=Q(1);
for(let n=0;n<M.length;n++){const next=mul(arcs,Q(2*n+1,2*n+2));test(cmp(M[n],next)>=0&&cmp(M[n],Q(1))<=0,"moment sandwich");arcs=next;}
function orth(n){
const H=Array.from({length:n},(_,i)=>Array.from({length:n+1},(_,j)=>j===n?neg(M[n+i]):M[i+j]));
for(let i=0;i<n;i++){let p=H[i][i];test(p[0]>0n,"positive moment pivot");H[i]=H[i].map(v=>div(v,p));for(let j=i+1;j<n;j++){let v=H[j][i];H[j]=H[j].map((w,k)=>sub(w,mul(v,H[i][k])));}}
let q=Array(n+1);q[n]=Q(1);
for(let i=n-1;i>=0;i--)q[i]=sub(H[i][n],sum(Array.from({length:n-i-1},(_,k)=>mul(H[i][i+k+1],q[i+k+1]))));
for(let i=0;i<n;i++)test(sum(q.map((v,j)=>mul(v,M[i+j])))[0]===0n,"orthogonality");
const p=Array.from({length:n},(_,i)=>sum(Array.from({length:n-i},(_,j)=>mul(q[i+j+1],M[j]))));
let h=sum(q.map((v,i)=>sum(q.map((w,j)=>mul(mul(v,w),M[i+j])))));test(h[0]>0n,"positive leading residual");return {n,q,p,h};
}
const polys=Array.from({length:N},(_,i)=>orth(i+1));
const results=[];
for(const [a,b] of [[8,1331],[27,125]]){
 const x=Q(a,b),z=Q(b,a),t=sub(K(2,z),Q(1)),T=[Q(1),t];
 for(let k=2;k<=N+1;k++)T.push(sub(K(2,mul(t,T[k-1])),T[k-2]));
 const rows=[];
 for(const {n,q,p,h} of polys){
 const qz=evalP(q,z),pz=evalP(p,z);test(qz[0]>0n,"no pole");
 const approx=div(mul(z,pz),qz),den=approx[1];
 const lower1=div(sq(z),add(Q(1),K(2,sum(T.slice(1,n+2).map(sq)))));
 const upper1=div(Q(1),mul(sub(Q(1),x),sq(T[n])));
 const lower2=div(h,sq(qz)),upper2=div(lower2,sub(Q(1),x));
 const lo=cmp(lower1,lower2)>0?lower1:lower2,hi=cmp(upper1,upper2)<0?upper1:upper2;
 test(lo[0]>0n&&cmp(lo,hi)<=0,"error bracket");
 const l=mul(Q(den),lo),u=mul(Q(den),hi);
 const dec=q=>{const [a,b]=q;let d=String(a).length-String(b).length;if(d>=0){if(a<b*10n**BigInt(d))d--;}else{if(a*10n**BigInt(-d)<b)d--;}return d;};
 rows.push({n,denDigits:String(den).length,residualLowerDecade:dec(l),residualUpperDecade:dec(u)+1,belowOne:cmp(u,Q(1))<0,aboveOne:cmp(l,Q(1))>0});
 }
 results.push({x:a+"/"+b,lambda:((1-Math.sqrt(1-a/b))/(1+Math.sqrt(1-a/b)))**2,rows});
}
return {status:"PASS",checks,results};
}
console.log(JSON.stringify(audit(),null,2));
