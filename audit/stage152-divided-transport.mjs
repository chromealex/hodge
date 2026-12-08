// Stage 152: exact divided-derivative transport numerator recurrence modulo e^5.
// This tests finite divisibility, not arithmetic smallness or value independence.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"den");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const plus=([a,b],[c,d])=>Q(a*d+b*c,b*d),mul=([a,b],[c,d])=>Q(a*c,b*d);
const zero=()=>Q(0),mat=(f)=>Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>f(i,j)));
const poly=(r)=>Array.from({length:5},()=>Array.from({length:r+1},zero));
const A=mat(()=>poly(1));
let prod=[Q(1)];
for(let l=1;l<=5;l++){let c=Array.from({length:prod.length+1},zero);for(let i=0;i<prod.length;i++){c[i]=plus(c[i],mul(prod[i],Q(l,6)));c[i+1]=plus(c[i+1],prod[i])}prod=c}
for(let i=0;i<5;i++){
 A[i][i][1][0]=Q(1);A[i][i][1][1]=Q(-1);
 if(i<4){A[i][i+1][0][0]=Q(1);A[i][i+1][0][1]=Q(-1)}
 else for(let j=0;j<5;j++)A[i][j][0][1]=prod[j];
}
ck(prod[4][0]===5n&&prod[4][1]===2n,"trace");
const lcm=(a,b)=>a/gcd(a,b)*b;
const d=m=>{let v=1n;for(let i=1n;i<=BigInt(m);i++)v=lcm(v,i);return v};
let P=mat((i,j)=>{let v=poly(0);v[0][0]=Q(i===j?1:0);return v});
const results=[];let checks=0;
for(let r=0;r<=12;r++){
 let bound=576n*6n**BigInt(6*r)*d(6*r)**14n;
 let actual=1n;
 for(const row of P)for(const p of row)for(const e of p)for(const v of e){
   ck(bound%v[1]===0n,"polynomial numerator denominator");actual=lcm(actual,v[1]);checks++;
 }
 const fibers=[];
 for(const [a,b] of [[8n,1331n],[27n,125n]]){
   let D=1n;
   for(const row of P)for(const p of row)for(const e of p){
      let v=zero();for(let j=0;j<=r;j++)v=plus(v,mul(e[j],Q(a**BigInt(j)*b**BigInt(r-j),(b-a)**BigInt(r))));
      ck((bound*(b-a)**BigInt(r))%v[1]===0n,"evaluated denominator");D=lcm(D,v[1]);checks++;
   }
   fibers.push({x:`${a}/${b}`,actualDigits:D.toString().length});
 }
 results.push({r,numeratorDenominatorDigits:actual.toString().length,boundDigits:bound.toString().length,fibers});
 if(r===12)break;
 const next=mat(()=>poly(r+1));
 const accum=(i,j,k,m,v)=>{next[i][j][k][m]=plus(next[i][j][k][m],mul(v,Q(1,r+1)))};
 // (1-x)theta P + r*x*P -r*(1-x)P + P*A
 for(let i=0;i<5;i++)for(let j=0;j<5;j++)for(let e=0;e<5;e++)for(let m=0;m<=r;m++){
   const v=P[i][j][e][m];
   accum(i,j,e,m,mul(v,Q(m-r)));
   accum(i,j,e,m+1,mul(v,Q(2*r-m)));
   for(let h=0;h<5;h++)for(let ee=0;ee+e<5;ee++)for(let t=0;t<=1;t++)accum(i,h,e+ee,m+t,mul(v,A[j][h][ee][t]));
 }
 P=next;
}
return {status:"PASS",checks,selected:results.filter(x=>[0,1,3,6,9,12].includes(x.r)),allOrders:results.length}
}
console.log(JSON.stringify(audit(),null,2));
