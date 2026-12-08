// Stage 226: exact valuations and degree-one localized Padé transfer.
// Finite fixtures only; the all-N proofs are in the handoff.
function audit(){
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};let checks=0;const ck=(b,m)=>{if(!b)throw Error(m)},test=(b,m)=>{ck(b,m);checks++};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),sub=(a,b)=>add(a,neg(b)),div=(a,[c,d])=>mul(a,Q(d,c)),eq=(a,b)=>sub(a,b)[0]===0n;
const sum=xs=>xs.reduce(add,Q(0)),K=(k,a)=>mul(Q(k),a),pow=(a,n)=>{let r=Q(1);while(n--)r=mul(r,a);return r};
const ev=(a,x)=>a.reduceRight((s,c)=>add(mul(s,x),c),Q(0));
const A=[Q(-755,1296),Q(-193,72),Q(-337,72),Q(-4),Q(-2)],B=[Q(715,768),Q(278,72),Q(427,72),Q(4),Q(1)];
const N=28,M=[Q(1)];
for(let n=1;n<=N+2;n++)M.push(div(neg(add(mul(ev(A,Q(n-1)),M[n-1]),n>=2?mul(ev(B,Q(n-2)),M[n-2]):Q(0))),Q(BigInt(n)**4n)));
const choose=(n,k)=>{let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n+1-i)/BigInt(i);return r};
const mom=(n,k)=>sum(Array.from({length:n+1},(_,l)=>K((l%2?-1n:1n)*choose(n,l),M[k+l])));
const mu=Array.from({length:N+2},(_,n)=>mom(n,0));
const vp=(n,p)=>{if(!n)return Infinity;let v=0;while(n%p===0n){n/=p;v++}return v};
const val=(r,p)=>vp(r[0],p)-vp(r[1],p),ds=(n,p)=>{let s=0;while(n){s+=n%p;n=Math.floor(n/p)}return s};
for(let n=0;n<mu.length;n++)for(const p of [2n,3n])test(val(mu[n],p)===-6*n+2*ds(n,Number(p)),"modified moment valuation");
const results=[];
for(const [a,b] of [[8,1331],[27,125]]){
 const x=Q(a,b),z=div(Q(1),x),t=div(Q(1),sub(Q(1),z)),bs=mu.map((r,n)=>mul(r,pow(t,n)));
 let v2=0,v3=0,extra3=[];
 for(let n=1;n<=N;n++){
 const S=sum(bs.slice(0,n)),D=sub(bs[n],bs[n+1]),C=add(S,div(mul(bs[n],bs[n]),D));
 const recovered=div(C,sub(Q(1),x));
 const q0=div(mom(n,1),mu[n]),p0=mu[n];
 const correction=mul(z,sum(Array.from({length:n},(_,l)=>mul(pow(sub(Q(1),z),l),mu[n-1-l]))));
 const fromOriginal=div(sub(div(mul(z,p0),sub(z,q0)),correction),pow(sub(Q(1),z),n));
 test(eq(recovered,fromOriginal),"Pade affine transfer");
 for(const p of [2n,3n]){
 const d=4-val(t,p),L=val(bs[n],p),e=L+d-val(sub(Q(1),x),p);
 const distinct=vp(BigInt(n),p)!==vp(BigInt(n+1),p);
 if(distinct){test(val(recovered,p)===e,"unique low term");if(p===2n)v2++;else v3++}
 else {test(val(recovered,p)>=e,"possible cancellation lower valuation");if(p===3n)extra3.push({n,extra:val(recovered,p)-e})}
 }
 }
 results.push({x:a+"/"+b,t:t.join("/"),exact2:v2,exact3:v3,extra3});
}
test(8n*19683n*8n>1323n,"first exponential barrier");
test(128n*27n>98n,"second exponential barrier");
return {status:"PASS",checks,N,results};
}
console.log(JSON.stringify(audit(),null,2));
