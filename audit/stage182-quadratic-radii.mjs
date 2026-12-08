// Stage 182: exact factorial valuations, scaled reductions and cancellation checks.
// This is not a specialization or Hodge rank certificate.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]};
const plus=([a,b],[c,d])=>Q(a*d+b*c,b*d),mul=([a,b],[c,d])=>Q(a*c,b*d);
const vp=(n,p)=>{if(n===0n)return Infinity;let v=0;while(n%p===0n){n/=p;v++}return v};
const val=(q,p)=>vp(q[0],p)-vp(q[1],p);
const ds=(n,p)=>{let r=0;while(n){r+=n%p;n=Math.floor(n/p)}return r};
const choose=(n,k)=>{let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n+1-i)/BigInt(i);return r};
const power=(n,p)=>{if(n<1)return false;while(n%p===0)n/=p;return n===1};
const mod=(a,p)=>(a%p+p)%p;
function residue(q,p){ck(val(q,p)>=0,"integrality");if(val(q,p)>0)return 0n;for(let t=0n;t<p;t++)if(mod(t*q[1]-q[0],p)===0n)return t;throw Error("unit residue")}
let checks=0;const test=(b,m)=>{ck(b,m);checks++};
const fixtures=[{p:2,d:101,lambda:6,neg:[0,2,4]},{p:3,d:5,lambda:3,neg:[0,1,3,4]}];
const rows=[];
for(const {p,d,lambda,neg} of fixtures){
 const P=BigInt(p),N=40;
 let supports={},reductions={};
 for(let j=0;j<=4;j++){
  const h=[Q(1)];let numVal=0,denVal=0;
  for(let n=1;n<=N;n++){
   const a=j+6*n-5;let b=1n;
   for(let k=0;k<5;k++)b*=BigInt(j+6*n-k);
   h.push(mul(h[n-1],Q(BigInt(a)**5n,b)));
   numVal+=vp(BigInt(a),P);
   for(let k=0;k<6;k++)denVal+=vp(BigInt(j+6*n-k),P);
   test(val(h[n],P)===6*numVal-denVal,"factorial valuation");
   if(neg.includes(j))test(val(h[n],P)===-lambda*n+(ds(6*n+j,p)-ds(j,p))/(p-1),"digit formula");
  }
  if(!neg.includes(j))continue;
  const psi=Array.from({length:Math.min(d,N)+1},(_,k)=>k===0?Q(0):Q((k%2?1n:-1n)*choose(d,k)));
  const pm=(a,b)=>{const c=Array.from({length:Math.min(a.length+b.length-1,N+1)},()=>Q(0));for(let i=0;i<a.length;i++)for(let k=0;k<b.length&&i+k<c.length;k++)c[i+k]=plus(c[i+k],mul(a[i],b[k]));return c};
  let powers=[Q(1)],f=Array.from({length:N+1},()=>Q(0));
  for(let k=0;k<=N;k++){for(let i=0;i<powers.length;i++)f[i]=plus(f[i],mul(h[k],powers[i]));if(k<N)powers=pm(powers,psi)}
  const supp=[],red=[];
  for(let n=0;n<=N;n++){
   const scaled=mul(f[n],Q(P**BigInt(lambda*n))),expected=mul(h[n],Q(P**BigInt(lambda*n)*BigInt(d)**BigInt(n)));
   test(residue(scaled,P)===residue(expected,P),"scaled composition reduction");
   red.push(residue(scaled,P));
   if(red.at(-1)!==0n)supp.push(n);
  }
  supports[j]=supp;reductions[j]=red;
  for(let n=1;n<=1000;n++){
   const unit=ds(6*n+j,p)===ds(j,p);
   let want=false;
   if(p===2&&j!==0)want=power(6*n+j,2);
   if(p===3&&(j===3||j===4))want=power(2*n+1,3);
   test(unit===want,"unit support");
  }
 }
 for(let n=0;n<=N;n++){
   if(p===2)test(reductions[4][n]===(n%2===0?reductions[2][n/2]:0n),"Frobenius relation");
   else test(reductions[3][n]===reductions[4][n],"equal ternary reductions");
 }
 const nonzero=[];
 for(const j of p===2?[2,4]:[3,4]){
   const n0=p===2?(j===2?1:2):1;
   test(n0%d!==0,"initial unit support nonmultiple");
   nonzero.push({j,n0});
 }
 rows.push({p,d,lambda,supports,nonzero,divergent:p===2?["C0","C2"]:["C0","C1"],convergent:p===2?["C1"]:["C2"]});
}
return {status:"PASS",checks,rows};
}
console.log(JSON.stringify(audit(),null,2));
