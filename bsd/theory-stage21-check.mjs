import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
function check(s23,s20){
 const mod=(a,m)=>((a%m)+m)%m, assert=(b,m)=>{if(!b)throw Error(m)};
 const pow=(a,e,m)=>{let r=1;for(a=mod(a,m);e;e=Math.floor(e/2),a=a*a%m)if(e%2)r=r*a%m;return r};
 const inv=(a,m)=>{for(let x=1;x<m;x++)if(mod(a*x,m)===1)return x;throw Error("nonunit")};
 const w=s23.baseWeights;assert(w.length===48&&w[0]===1,"base symbol");
 function index(c,d){c=mod(c,32);d=mod(d,32);return d%2?mod(c*inv(d,32),32):32+mod(d*inv(c,32),32)/2}
 function symbol(a,b){
  let r=mod(a,b),s=b,k0=1,k1=0,sign=1,z=0;
  while(s){const q=Math.floor(r/s),k=q*k1+k0;z+=w[index(sign*k1,k)];[k0,k1]=[k1,k];[r,s]=[s,r-q*s];sign=-sign}
  return z;
 }
 const chars=[];
 for(let b=1;b<136;b+=2)if(b%17){
  const c2=[1,7].includes(b%8)?1:-1,c17=pow(b,8,17)===1?1:-1;
  chars.push([b,c2*c17]);
 }
 assert(chars.length===64,"character size");
 const twist=(a,b)=>chars.reduce((z,[r,c])=>z+c*symbol(a*136+r*b,b*136),0);
 assert(twist(0,1)===0,"central value");
 let points=1;for(let x=0;x<5;x++)for(let y=0;y<5;y++)if(mod(y*y-x*x*x+34*34*x,5)===0)points++;
 assert(points===8,"point count"); const ap=6-points;
 const jets=[];
 for(const k of [2,3]){
  const den=5**k,m=den/5;let alpha=0;
  for(let a=1;a<m;a++)if(a%5&&mod(a*a-ap*a+5,m)===0){assert(!alpha,"unique root");alpha=a;}
  assert(alpha,"unit root");
  const eMap=new Map();for(let e=0;e<m;e++)eMap.set(pow(6,4*e,den),e);
  assert(eMap.size===m,"principal unit order");
  const c=[0,0,0];
  for(let a=1;a<den;a++)if(a%5){
   const e=eMap.get(pow(a,4,den));assert(e!==undefined,"exponent");
   const u=mod(pow(inv(alpha,m),k,m)*twist(a,den)-pow(inv(alpha,m),k+1,m)*twist(a,m),m);
   const v=[1,e,e*(e-1)/2];for(let j=0;j<3;j++)c[j]=mod(c[j]+u*v[j],m);
  }
  jets.push({depth:k,modulus:m,alpha,coefficients:c});
 }
 const prior=s23.rows.find(r=>r.n===34&&r.p===5);
 assert(JSON.stringify(jets[0].coefficients)===JSON.stringify(prior.jets[0].coefficients),"stage23 mismatch");
 assert(jets[0].coefficients.join()==="0,0,3"&&jets[1].coefficients.every((x,j)=>mod(x,5)===jets[0].coefficients[j]),"jet reduction");
 const forms=[];
 for(const r of s20.runs){
  const h=r.rows.map(x=>mod(x.plus.h+x.minus.h,25));
  const hm=r.rows.map(x=>mod(x.plus.h-x.minus.h,25));
  const norm=x=>{x=mod(x,25);assert(x%5===0,"height integrality");return x/5};
  const H=[norm(h[0]),norm((h[2]-h[0]-h[1])*13),norm(h[1])];
  const j=norm((hm[4]-hm[3]-hm[1])*13),det=mod(H[0]*H[2]-H[1]*H[1],5);
  const form=[det,0,mod(-j*j,5)];assert(form.join()==="3,0,4","height pencil");
  forms.push({k:r.k,H,j,form});
 }
 const directions=[[1,0],[0,1],[1,1],[2,1],[3,1],[4,1]].map(([a,b])=>({a,b,value:mod(3*a*a+4*b*b,5)}));
 assert(directions.every(r=>r.value!==0),"isotropic direction");
 let primitivePairs=0; const orders=[];
 for(const n of [1,2]){
  const q=5**n,e=4*5**(n-1);assert(e>2,"ramification");
  let count=0;for(let a=0;a<q;a++)for(let b=0;b<q;b++)if(a%5||b%5){
   // coefficient of t^2 after X=(1+t)^a-1, Y=(1+t)^b-1
   assert(mod(3*a*a+4*b*b,5)!==0,"cyclotomic leading cancellation");count++;
  }
  primitivePairs+=count;orders.push({n,ramification:e,primitivePairs:count});
 }
 return {curve:34,p:5,pointCount:points,twistCharacterTerms:chars.length,cyclotomicJets:jets,forms,directions,orders,primitivePairs,arithmeticChecks:"PASS",interpretation:"Theorem-based application uses the stage20 height identity, period-unit normalization, exact cyclotomic control and Agboola–Howard Proposition 2.4.9; no new Kato origin or rank equality."};
}
const read=name=>JSON.parse(readFileSync(new URL(name,import.meta.url),"utf8"));
const result=check(read("stage23.json"),read("theory-stage20-results.json"));
assert.deepEqual(result,read("theory-stage21-results.json"));
console.log(JSON.stringify(result,null,2));
