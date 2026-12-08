// Stages 313–314: exact rational conformal-size comparison and local ramification checks.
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
function agmBounds(xlo,xhi){
 let alo=one,ahi=one,blo=xlo,bhi=xhi;
 for(let j=0;j<5;j++){
  const nlo=div(add(alo,blo),Q(2)),nhi=div(add(ahi,bhi),Q(2));
  blo=sqrtBounds(mul(alo,blo))[0];bhi=sqrtBounds(mul(ahi,bhi))[1];
  alo=nlo;ahi=nhi;
 }
 ck(!lt(ahi,blo),'AGM interval');return [blo,ahi];
}
function bound(a,ramified){
 let xlo=a,xhi=a,flo=sub(one,a),fhi=flo;
 if(ramified){
  const [tlo,thi]=sqrtBounds(sub(one,a));
  xlo=div(sub(one,thi),Q(2));xhi=div(sub(one,tlo),Q(2));
  flo=tlo;fhi=thi;
 }
 const aa=agmBounds(sqrtBounds(xlo)[0],sqrtBounds(xhi)[1]);
 const bb=agmBounds(sqrtBounds(sub(one,xhi))[0],sqrtBounds(sub(one,xlo))[1]);
 return [div(mul(mul(Q(2),piLo),flo),mul(aa[1],bb[1])),div(mul(mul(Q(2),piHi),fhi),mul(aa[0],bb[0]))];
}
const out=[];
for(const [a,b,p,cost] of [[27n,125n,2n,8n],[8n,1331n,3n,27n]]){
 const c=Q(a,b),s=sub(one,c),k=b-a;
 ck(vp(k,p)===(p===2n?1:3),'bad prime distance');
 ck(lt(mul(pow(Q(44,7),4),pow(s,3)),mul(pow(Q(cost),4),c)),'unramified elementary bound');
 const [lo,hi]=bound(c,false),[lo2,hi2]=bound(c,true);
 ck(lt(hi,Q(cost)),'unramified disk obstruction');
 if(p===3n)ck(lt(hi2,Q(cost)),'even conifold ramification still insufficient');
 else ck(lt(Q(cost),lo2),'even conifold ramification removes this single obstruction');
 const beta=Q(k,a);
 ck(vp(beta[0],p)-vp(beta[1],p)===(p===2n?1:3),'determinant branch location');
 out.push({origin:a+'/'+b,prime:String(p),requiredSize:String(cost),unramified:[lo,hi].map(x=>x.map(String)),conifoldRamified:[lo2,hi2].map(x=>x.map(String)),approxUnramified:[lo,hi].map(([n,d])=>Number(n)/Number(d)),approxRamified:[lo2,hi2].map(([n,d])=>Number(n)/Number(d))});
}
for(let e=1;e<=60;e++){
 ck(((-5*e)%2===0)===(e%2===0),'conifold ramification');
 ck([1,2,3,4,5].every(i=>(i*e)%6===0)===(e%6===0),'infinity ramification');
}
return {status:'PASS',checks,out};
}
console.log(JSON.stringify(audit(),null,2));
