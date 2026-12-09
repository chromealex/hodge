// Exact witness inputs for the cyclotomic full-torsion criterion.
import {readFileSync} from 'node:fs';
function verify(table){
 let checks=0;const ok=(b,msg)=>{if(!b)throw Error(msg);checks++};
 const mod=(a,m)=>(a%m+m)%m;
 const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return Math.abs(a)};
 const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
 const pow=(a,e,m)=>{a=mod(a,m);let r=1;while(e){if(e%2)r=r*a%m;a=a*a%m;e=Math.floor(e/2)}return r};
 const T=new Map();for(const line of table.trim().split(/\n/)){const [c,d,v]=line.trim().split(/\s+/).map(Number);ok(Number.isInteger(v)&&gcd(gcd(c,d),32)===1&&!T.has(c*32+d),"table row");T.set(c*32+d,v)}
 ok(T.size===768,"table size");
 function sym(a,b){
  let q=Math.floor(a/b),r=mod(a,b),pm=1,qm=0,p0=q,q0=1,s=0;
  while(true){let det=p0*qm-pm*q0;ok(Math.abs(det)===1,"continued fraction determinant");let key=mod(q0,32)*32+mod(det===1?qm:-qm,32);ok(T.has(key),"Manin symbol");s-=T.get(key);if(!r)break;let na=b,nb=r;q=Math.floor(na/nb);r=na%nb;b=nb;let p1=q*p0+pm,q1=q*q0+qm;pm=p0;qm=q0;p0=p1;q0=q1;}
  return s;
 }
 ok(sym(0,1)===1,"base symbol normalization");
 function chi(u){if(u%2===0||u%17===0)return 0;return ([1,7].includes(u%8)?1:-1)*(pow(u,8,17)===1?1:-1)}
 const us=Array.from({length:136},(_,u)=>[u,chi(u)]).filter(x=>x[1]);
 function B(a,q){let s=0;for(const [u,c] of us)s+=c*sym(a*136+u*q,136*q);return s}
 const rows=[];
 for(const [p,q] of [[5,101],[7,1009]]){
  ok(prime(p)&&prime(q)&&q%p===1&&gcd(q,68)===1,"good primes");
  let g=2;while(Array.from({length:q-1},(_,j)=>pow(g,j,q)).filter((v,i)=>v===1&&i>0).length)g++;
  const logs=Array(q).fill(-1);let x=1;for(let j=0;j<q-1;j++){ok(logs[x]===-1,"primitive root");logs[x]=j;x=x*g%q}
  let N=1;for(let x=0;x<q;x++){let v=mod(x*x*x-1156*x,q);N+=1+(v===0?0:pow(v,(q-1)/2,q)===1?1:-1)}
  ok(N%(p*p)===0&&N%(p*p*p)!==0,"exact p-rank order");
  const m=N/(p*p),A=-1156,eq=(P,Q)=>P===null?Q===null:Q!==null&&P[0]===Q[0]&&P[1]===Q[1];
  function add(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[u,v]=Q;if(x===u&&mod(y+v,q)===0)return null;let den=x===u?2*y:u-x;ok(mod(den,q)!==0,"point addition");let slope=mod((x===u?3*x*x+A:v-y)*pow(den,q-2,q),q);let X=mod(slope*slope-x-u,q);return [X,mod(slope*(x-X)-y,q)]}
  function mul(P,n){let R=null;while(n){if(n%2)R=add(R,P);n=Math.floor(n/2);if(n)P=add(P,P)}return R}
  const R=[mul([mod(-16,q),120%q],m),mul([mod(-2,q),48%q],m)];
  ok(R[0]&&R[1]&&!mul(R[0],p)&&!mul(R[1],p),"projected p-torsion");
  for(let j=0;j<p;j++)ok(!eq(mul(R[0],j),R[1]),"independence");
  let sum0=0,sum1=0,sum2=0,bin2=0;
  for(let a=1;a<q;a++){let b=B(a,q),j=logs[a]%p;sum0+=b;sum1=mod(sum1+b*j,p);sum2=mod(sum2+b*j*j,p);bin2=mod(bin2+b*j*(j-1)/2,p)}
  ok(sum0===0&&sum1===0&&bin2!==0&&sum2===mod(2*bin2,p),"actual residual order");
  rows.push({p,q,N,m,g,R,rawSum0:sum0,rawMoment1:sum1,rawMoment2:sum2,rawBin2:bin2,normalizedBin2:mod(bin2*pow(16,p-2,p),p)});
 }
 return {status:"PASS",checks,rows};
}
const table=readFileSync(new URL('./heat-sha-primary-census/tab32.txt',import.meta.url),'utf8');
console.log(JSON.stringify(verify(table),null,2));
