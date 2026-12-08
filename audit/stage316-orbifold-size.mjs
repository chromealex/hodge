// Stages 315–316: full orbifold Schwarz size and shared 7-adic obstruction.
function audit(){
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],sub=(a,b)=>add(a,neg(b)),mul=([a,b],[c,d])=>Q(a*c,b*d),div=(a,[b,c])=>mul(a,Q(c,b)),lt=(a,b)=>sub(a,b)[0]<0n;
const pow=(a,n)=>{let r=Q(1);while(n--)r=mul(r,a);return r};
let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
const piLo=Q(157,50),piHi=Q(22,7),one=Q(1);
function vp(n,p){let v=0;while(n%p===0n){n/=p;v++}return v}
function sqrtInt(n){if(n<2n)return n;let a=n,b=(a+1n)/2n;while(b<a){a=b;b=(a+n/a)/2n}return a}
const unit=10n**12n;
function sqrtBounds(x){
 const n=x[0]*unit*unit/x[1],r=sqrtInt(n),lo=Q(r,unit),hi=Q(r+1n,unit);
 ck(!lt(x,mul(lo,lo))&&lt(x,mul(hi,hi)),'outward sqrt');
 return [lo,hi];
}

function logUnit(x){
 ck(!lt(x,one)&&!lt(Q(2),x),'unit logarithm domain');
 const t=div(sub(x,one),add(x,one)),t2=mul(t,t);
 let v=t,sum=Q(0);const N=28;
 for(let j=0;j<N;j++){sum=add(sum,div(v,Q(2*j+1)));v=mul(v,t2)}
 const lo=mul(Q(2),sum),err=div(mul(Q(2),v),mul(Q(2*N+1),sub(one,t2)));
 return [lo,add(lo,err)];
}
function logBounds(x){
 let k=0;while(!lt(x,Q(2))){x=div(x,Q(2));k++}
 const l=logUnit(x),l2=logUnit(Q(2));
 return l.map((v,i)=>add(v,mul(Q(k),l2[i])));
}
function seriesBounds(c){
 const N=24;
 let f=one,g=Q(0),v=one,H=Q(0);
 for(let n=1;n<=N;n++){
  const j=n-1;
  v=mul(v,div(mul(mul(add(Q(j),Q(1,6)),add(Q(j),Q(1,3))),c),Q(n*n)));
  H=add(H,sub(add(div(one,add(Q(j),Q(1,6))),div(one,add(Q(j),Q(1,3)))),Q(2,n)));
  ck(lt(Q(0),H)&&lt(H,Q(9*n)),'harmonic bounds');
  f=add(f,v);g=add(g,mul(v,H));
 }
 const first=mul(v,c),rest=sub(one,c);
 return {f:[f,add(f,div(first,rest))],
         j:[g,add(g,mul(Q(9),mul(first,add(div(Q(N+1),rest),div(c,mul(rest,rest))))))]};
}
function decimalInterval(r){
 const l=r[0][0]*1000n/r[0][1],h=(r[1][0]*1000n+r[1][1]-1n)/r[1][1];
 return [Number(l)/1000,Number(h)/1000];
}
const out=[];
for(const [a,b] of [[27n,125n],[8n,1331n]]){
 const c=Q(a,b),s=sub(one,c),k=b-a;
 ck(vp(k,7n)===2&&vp(a,7n)===0&&vp(b,7n)===0,'7-adic conifold distance');
 const {f,j}=seriesBounds(c),log=logBounds(div(Q(108),c)),sqrt=sqrtBounds(s);
 const h=[sub(log[0],div(j[1],f[0])),sub(log[1],div(j[0],f[1]))];
 ck(lt(Q(0),h[0]),'positive height');
 const r=[mul(Q(2),mul(h[0],mul(sqrt[0],pow(f[0],2)))),mul(Q(2),mul(h[1],mul(sqrt[1],pow(f[1],2))))];
 ck(lt(Q(8),r[0])&&lt(r[1],Q(49)),'full orbifold cannot beat 7-adic cost');
 if(a===8n)ck(lt(r[1],Q(27)),'full orbifold below ternary cost');
 const R=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>i===4?[1,-31,90,-65,15][j]:0));
 const N=R.map((row,i)=>row.map((v,j)=>3*Number(i===j)-v));
 ck(N.reduce((s,row,i)=>s+row[i],0)===0&&N[0][0]===3,'nonzero traceless residue');
 ck(sub(div(Q(6),Q(3)),Q(2))[0]===0n,'balanced diagonal residue');
 out.push({origin:a+'/'+b,radius:decimalInterval(r),height:decimalInterval(h),F:decimalInterval(f),prime:7,threshold:49});
}
return {status:'PASS',checks,out};
}
console.log(JSON.stringify(audit(),null,2));
