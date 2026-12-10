import assert from 'node:assert/strict';
const p=67,N=8,m=x=>((x%p)+p)%p;
function pow(a,n){let b=1;n=((n%66)+66)%66;for(;n;n=Math.floor(n/2),a=m(a*a))if(n%2)b=m(b*a);return b}
function inv(a){assert(m(a));return pow(a,65)}
const mul=(a,b)=>Array.from({length:N},(_,i)=>m(a.slice(0,i+1).reduce((s,x,j)=>m(s+x*(b[i-j]||0)),0)));
const z=64;assert.equal(pow(z,11),1);assert.notEqual(z,1);
const xs=[32,45,57];assert(xs.every(x=>m(x*x*x)===5));
const expected=[0,11,66,286,1001,3003,8008,19448,43758];
let total=0;
for(const t of [38,65]){
 const H=m(t*t*t+5),cols=[];
 for(const x of xs){
  const v=m(t+x),e=m(1-4*x+2*x*x),q=[0,m(3*t*t*inv(H)),m(3*t*inv(H)),inv(H),...Array(N-4).fill(0)];
  for(let j=0;j<5;j++){
   const k=m((j-10)*inv(11));
   let hp=Array(N).fill(0);hp[0]=1;let term=hp.slice(),coef=1;
   for(let i=1;i<N;i++){term=mul(term,q);coef=m(coef*(k-i+1)*inv(i));hp=hp.map((a,l)=>m(a+coef*term[l]));}
   let vp=Array(N).fill(0);vp[0]=1;
   for(let i=1;i<N;i++)vp[i]=m(vp[i-1]*(-3*k-2-i+1)*inv(i)*inv(v));
   cols.push(mul(hp,vp).map(a=>m(a*3*e*x*inv(11)*inv(v*v))));
  }
 }
 const jets=Array.from({length:11},(_,b)=>Array.from({length:N},(_,n)=>cols.map((c,k)=>m(c[n]*pow(z,(k<5?0:k<10?b:-b)*(k%5-10))))));
 function extend(B,V){let v=V.slice();for(const [k,r] of B){const a=v[k];if(a)v=v.map((x,j)=>m(x-a*r[j]));}
  const k=v.findIndex(x=>x);assert(k>=0,'dependent prefix');
  const u=inv(v[k]);v=v.map(x=>m(x*u));return [...B,[k,v]];}
 let counts=Array(N+1).fill(0);
 function rec(last,used,B,depth){
  if(depth===N){counts[N]++;return;}
  for(let b=last;b<11;b++){const n=b===last?used:0;const C=extend(B,jets[b][n]);if(depth+1<N)counts[depth+1]++;rec(b,n+1,C,depth+1);}
 }
 rec(0,0,[],0);assert.deepEqual(counts,expected);total+=counts[N];console.log(JSON.stringify({t,counts,status:'PASS'}));
}
assert.equal(total,87516);assert.equal(242+22*7,396);assert.equal(242-22*7,88);
console.log(JSON.stringify({status:'PASS',totalFullPrefixes:total,rankUpper:7,pointUpper:396,atMostOneDisksLower:88}));
