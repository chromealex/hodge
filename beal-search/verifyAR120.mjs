function ar120(){
const as=(b,m)=>{if(!b)throw Error(m)};
function local(d){
let M=8;
const mod=(a,M)=>(a%M+M)%M;
const K=(a=0,b=0)=>[mod(a,M),d===2?mod(b,M):0];
const add=(a,b)=>K(a[0]+b[0],a[1]+b[1]),neg=a=>K(-a[0],-a[1]),sc=(a,s)=>K(a[0]*s,a[1]*s);
const mul=(a,b)=>K(a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]);
const pow=(a,n)=>{let r=K(1);while(n){if(n%2)r=mul(r,a);a=mul(a,a);n=Math.floor(n/2)}return r};
let rad,theta,eps,ei,R;
function setup(B){M=B;R=1;for(let q=2;q<M;q*=2){if(mod(mul(mul(K(R),K(R)),K(R))[0]-5,2*q))R+=q;as(mod(mul(mul(K(R),K(R)),K(R))[0]-5,2*q)===0,"root");}
const X=d===1?K(R):K(0,R);
eps=add(add(K(1),sc(X,-4)),sc(mul(X,X),2));ei=add(add(K(41),sc(X,24)),sc(mul(X,X),14));as(JSON.stringify(mul(eps,ei))===JSON.stringify(K(1)),"epsilon");
rad=sc(pow(eps,5),2);theta=sc(pow(ei,5),6);}
const Z=()=>Array.from({length:11},()=>K()),constant=a=>{let r=Z();r[0]=a;return r};
const plus=(a,b)=>a.map((v,i)=>add(v,b[i])),negative=a=>a.map(neg);
function times(a,b){let r=Z();for(let i=0;i<11;i++)if(a[i].some(Boolean))for(let j=0;j<11;j++)if(b[j].some(Boolean)){let v=mul(a[i],b[j]);if(i+j>=11)v=mul(v,rad);r[(i+j)%11]=add(r[(i+j)%11],v)}return r}
function term(c,r){let a=Z();a[r%11]=mul(c,pow(rad,Math.floor(r/11)));return a}
function determinant(A){let n=A.length,cache=new Map();function rec(i,mask){if(i===n)return constant(K(1));if(cache.has(mask))return cache.get(mask);let s=Z();for(let j=0;j<n;j++)if(!(mask>>j&1)){let v=times(A[i][j],rec(i+1,mask|1<<j));let parity=0;for(let k=j+1;k<n;k++)parity^=(mask>>k)&1;s=plus(s,parity?negative(v):v)}cache.set(mask,s);return s}return rec(0,0)}
function candidate(m,uu,hh,extra=0){
const k=2*(m-1)+3+extra,B=2**k;setup(B);const u=K(...uu),h=K(...hh),vrad=sc(u,2),unitOrder=2**(k+4);
const ve=()=>Array.from({length:m},()=>K());
function vterm(c,r){let a=ve();a[r%m]=mul(c,pow(vrad,Math.floor(r/m)));return a}
function vm(a,b){let r=ve();for(let i=0;i<m;i++)if(a[i].some(Boolean))for(let j=0;j<m;j++)if(b[j].some(Boolean)){let v=mul(a[i],b[j]);if(i+j>=m)v=mul(v,vrad);r[(i+j)%m]=add(r[(i+j)%m],v)}return r}
function vp(a,n){let r=vterm(K(1),0);while(n){if(n%2)r=vm(r,a);a=vm(a,a);n=Math.floor(n/2)}return r}
const invunit=a=>{let b=pow(a,(d===1?1:3)*B/2-1);as(JSON.stringify(mul(a,b))===JSON.stringify(K(1)),"inverse");return b};
const coeff=mul(mul(sc(pow(sc(ei,3),10),3),pow(invunit(u),20)),pow(invunit(h),22));
const z=vterm(coeff,22-2*m);z[0]=add(z[0],K(1));
let r=1;for(let i=1;i<Math.log2(unitOrder);i++)if((11*r-1)%2**(i+1))r+=2**i;
as((11*r-1)%unitOrder===0,"inverse 11");
const q=vp(z,r);as(JSON.stringify(vp(q,11))===JSON.stringify(z),"root check");
let x=vm(vterm(mul(h,h),2*(m-1)),q);
let A=Array.from({length:m},()=>Array.from({length:m},()=>Z()));
for(let j=0;j<m;j++)for(let i=0;i<m;i++){let k=i+j;A[k%m][j]=plus(A[k%m][j],constant(mul(x[i],pow(vrad,Math.floor(k/m)))));}
for(let i=0;i<m;i++)A[i][i]=plus(A[i][i],negative(term(theta,9)));
let f=determinant(A),div=2**(2*(m-1));as(f.every(a=>a.every(v=>v%div===0)),"norm division");
return f.map(a=>a.map(v=>v/div%8));
}
function residue(a,r){let q=Math.floor(r/11),i=r%11,s=2**q;as(a[i].every(v=>v%s===0),"depth division");return a[i].map(v=>(v/s)%2)}
function bits(a){setup(8);const one=constant(K(1));let v=a.map(x=>K(...x));let f=residue(v,0);as(f.some(Boolean),"not unit");if(d===2){let z=K(...f);v=times(v,constant(mul(z,z)));}
as(JSON.stringify(residue(v,0))===JSON.stringify(K(1)),"normalization");let res=0;
for(let r=1;r<22;r++){let c=residue(plus(v,negative(one)),r);if(!c.some(Boolean))continue;
if(r%2){for(let j=0;j<d;j++)if(c[j]){res|=1<<(((r-1)/2)*d+j);let b=K(j===0?1:0,j===1?1:0);v=times(v,plus(one,term(b,r)));}}
else{let b=K(...c);if(d===2)b=mul(b,b);let s=plus(one,term(b,r/2));v=times(v,times(s,s));}
as(residue(plus(v,negative(one)),r).every(x=>x===0),"elimination");}
let c=residue(plus(v,negative(one)),22);return res|((d===1?c[0]:c[1])<<(11*d));}
const basis=[],piv=Array(11*d+1).fill(0),rows=[];
for(let m of [1,3,5,7,9]){for(let u of (d===1?[[1,0]]:[[1,0],[0,1],[1,1]]))for(let h of (d===1?[[1,0]]:[[1,0],[0,1],[1,1]])){let n=candidate(m,u,h),b=bits(n),v=b;rows.push({m,u,h,bits:b});for(let j=piv.length-1;j>=0;j--)if(v>>j&1){if(piv[j])v^=piv[j];else{piv[j]=v;basis.push({m,u,h,bits:b,norm:n});break}}}if(basis.length===5*d)break;}
for(const r of basis){const n=candidate(r.m,r.u,r.h,1);as(JSON.stringify(n)===JSON.stringify(r.norm),"precision stability");}
for(const a of basis)for(const b of basis){setup(8);as(bits(times(a.norm,b.norm))===(a.bits^b.bits),"linear");}
setup(8);const normP=plus(constant(K(-3)),term(sc(ei,3),2));const bitP=bits(normP);let test=bitP;for(let j=piv.length-1;j>=0;j--)if(test>>j&1)test^=piv[j];as(test===0,"P in local image");
const terminal=plus(constant(K(1)),term(d===1?K(1):K(0,1),22));as(bits(terminal)===(1<<(11*d)),"terminal class");
return {d,rank:basis.length,basis,rows,knownPointBits:bitP,terminalBits:bits(terminal)};
}
return [local(1),local(2)];
}
const r=ar120();if(r.some(x=>x.rank!==5*x.d))throw Error('incomplete basis');console.log(JSON.stringify(r,null,2));
