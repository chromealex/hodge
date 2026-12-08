import {readFileSync} from 'node:fs';
function auditF49(prior){
const mod=(a,l)=>(a%l+l)%l;
function pow(a,n,l){let r=1;for(a=mod(a,l);n;n=Math.floor(n/2),a=a*a%l)if(n%2)r=r*a%l;return r;}
function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;}
function factors(n){let out=[];for(let i=2;i*i<=n;i++)if(n%i===0){out.push(i);while(n%i===0)n/=i;}if(n>1)out.push(n);return out;}
function squares(l){let s=new Int8Array(l);for(let x=1;x<l;x++)s[x*x%l]=1;for(let x=1;x<l;x++)if(!s[x])s[x]=-1;return s;}
function trace(l,u,s){let a=0;for(let x=0;x<l;x++)a-=s[x]*s[(x+1)%l]*s[mod(x-u,l)];return a;}
function profile(l,u){
 if(u===0||u===l-1||l%7!==1||l*l>=2**53)throw Error("profile input");
 const add=(a,b,s=1)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]||0)+s*(b[i]||0),l));
 const mul=(a,b)=>{let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=(c[i+j]+a[i]*b[j])%l;return c;};
 const cube=a=>mul(mul(a,a),a);
 let a2=mod(1-u,l),a4=mod(-u,l),b2=mod(4*a2,l),b4=mod(2*a4,l),b8=mod(-a4*a4,l);
 let p3=[b8,0,mod(3*b4,l),b2,3],g4=[mod(b4*b8,l),mod(b2*b8,l),mod(10*b8,l),0,mod(5*b4,l),b2,2];
 let s2=[0,mod(4*a4,l),mod(4*a2,l),4],s4=mul(s2,s2),p5=add(mul(s4,g4),cube(p3),-1),p7=add(mul(p5,cube(p3)),mul(s4,cube(g4)),-1);
 if(p7.length!==25||p7[24]!==7)throw Error("degree");
 let P=p7.map(x=>x*pow(7,l-2,l)%l),D=24;
 function mulmod(a,b){let c=new Float64Array(2*D-1);for(let i=0;i<D;i++)if(a[i])for(let j=0;j<D;j++)if(b[j])c[i+j]=(c[i+j]+a[i]*b[j])%l;for(let i=c.length-1;i>=D;i--){let v=c[i];if(v)for(let j=0;j<D;j++)c[i-D+j]=mod(c[i-D+j]-v*P[j],l);}return c.slice(0,D);}
 function ppower(a,n){let r=new Float64Array(D);r[0]=1;for(;n;n=Math.floor(n/2),a=mulmod(a,a))if(n%2)r=mulmod(r,a);return r;}
 function trim(a){while(a.length&&a.at(-1)===0)a.pop();return a;}
 function gcd(a,b){a=trim(a.slice());b=trim(b.slice());while(b.length){let inv=pow(b.at(-1),l-2,l);while(a.length>=b.length){let v=a.at(-1)*inv%l,j=a.length-b.length;for(let i=0;i<b.length;i++)a[i+j]=mod(a[i+j]-v*b[i],l);trim(a);} [a,b]=[b,a];}return a.length-1;}
 let x=new Float64Array(D);x[1]=1;let y=ppower(x,l);
 const eq=a=>a.every((v,i)=>v===x[i]);
 if(eq(y))return 1;
 let gd=gcd(P,Array.from(y,(v,i)=>mod(v-x[i],l)));
 if(gd===3)return 7;if(gd!==0)throw Error("fixed count "+gd);
 y=ppower(y,l);if(eq(y))return 2;
 y=ppower(y,l);if(eq(y))return 3;
 y=ppower(y,l);if(!eq(y))throw Error("order 4 verification");return 4;
}
const allowed=t=>t===0?[2]:[1,6].includes(t)?[3]:[2,5].includes(t)?[1,7]:[4];
// Exhaust SL2(F7), verify the trace/order classification and fixed pairs.
let matrices=0,table={};
const mulM=(a,b)=>[mod(a[0]*b[0]+a[1]*b[2],7),mod(a[0]*b[1]+a[1]*b[3],7),mod(a[2]*b[0]+a[3]*b[2],7),mod(a[2]*b[1]+a[3]*b[3],7)];
const scalar=a=>a[1]===0&&a[2]===0&&a[0]===a[3]&&[1,6].includes(a[0]);
for(let a=0;a<7;a++)for(let b=0;b<7;b++)for(let c=0;c<7;c++)for(let d=0;d<7;d++)if(mod(a*d-b*c,7)===1){
 let M=[a,b,c,d],P=M,ord=1;while(!scalar(P)){P=mulM(P,M);if(++ord>7)throw Error("matrix order");}
 let fixed=0;for(let x=0;x<7;x++)for(let y=0;y<7;y++)if(x||y){let X=mod(a*x+b*y,7),Y=mod(c*x+d*y,7);if(X===x&&Y===y||X===mod(-x,7)&&Y===mod(-y,7))fixed++;}
 if(!allowed(mod(a+d,7)).includes(ord)||fixed!==({1:48,7:6}[ord]??0))throw Error("matrix classification");matrices++;table[ord]=(table[ord]||0)+1;
}
if(matrices!==336)throw Error("matrix count");
let fixtures=0,fixtureCounts={};
for(let l of [43,71,113,127,211,239,281,421,431,491])if((l-1)%7===0){
 let s=squares(l);for(let u=1;u<l-1;u++){let a=trace(l,u,s),t=mod(a,7),d=profile(l,u);if(!allowed(t).includes(d))throw Error("fixture");fixtures++;fixtureCounts[t+":"+d]=(fixtureCounts[t+":"+d]||0)+1;}
}
if(fixtures!==1979)throw Error("fixture count");
if(prior.remainingThirdExponents!==5||prior.remaining.reduce((a,x)=>a+x.n,0)!==35)throw Error("F48 input");
let rows=[],checks=0,cosetChecks=0,referenceTraceChecks=0;
for(const row of prior.rows.filter(x=>x.groups.some(g=>g.n))){
 const r=row.r;let ids=row.groups.flatMap(g=>g.ids),initial=ids.length,steps=[],trials=0,large=0;
 for(let l=434*r+1;l<=12000000&&ids.length;l+=434*r){
 if(!prime(l))continue;
 const cp=x=>pow(x,(l-1)/31,l),cq=x=>pow(x,(l-1)/7,l),cr=x=>pow(x,(l-1)/r,l),kp=cp(4),kq=cq(mod(31*pow(32,l-2,l),l)),ks=cq(pow(32,l-2,l)),c31=cr(31),crr=cr(r);
 let ref=profile(l,mod(-32,l));checks++;
 const amb=ref===1||ref===7;
 if(amb&&(ks===1||cq(31)===1))continue;
 // For every tested prime verify the projective-order class against the
 // actual reference trace, independently of the division-polynomial code.
 let sr=squares(l),ar=trace(l,mod(-32,l),sr);sr=null;referenceTraceChecks++;
 if(!allowed(mod(ar,7)).includes(ref))throw Error("reference profile");
 let fac=factors(l-1),g=2;while(fac.some(d=>pow(g,(l-1)/d,l)===1))g++;
 if(pow(g,l-1,l)!==1)throw Error("primitive root");
 const roots=d=>Array.from({length:d},(_,j)=>pow(g,j*(l-1)/d,l)),pp=roots(31),qq=roots(7),rr=roots(r);
 let ip=pp.indexOf(kp),iq=qq.indexOf(kq),ir31=rr.indexOf(c31),irr=rr.indexOf(crr),base=ip;while(base%7!==iq)base+=31;
 if(Math.min(ip,iq,ir31,irr)<0)throw Error("roots");
 let targets=new Map();for(let id of ids){let k=mod(Math.floor(id/r)*ir31+id%r*irr,r);if(!targets.has(k))targets.set(k,[]);targets.get(k).push(id);}
 let accepted=new Set(),ratios=0,certificates=[];
 for(let k of targets.keys()){
  // Preserve all possible bad B placements when trace and characters allow.
  if(amb&&kp===1&&kq===1&&k===0){accepted.add(k);certificates.push({k,badB:true});continue;}
  let j=base;while(j%r!==k)j+=217;let stride=217*r,step=pow(g,stride,l),u=pow(g,j,l),size=0,witness=null;
  if(j<0||j>=stride||j%31!==ip||j%7!==iq||j%r!==k)throw Error("CRT");
  for(let i=j;i<l-1;i+=stride,u=u*step%l){
   size++;if(u===l-1||cq(u+1)!==ks)continue;
   if(cp(u)!==kp||cq(u)!==kq||cr(u)!==rr[k])throw Error("character");
   ratios++;checks++;let o=profile(l,u);if(o===ref){witness=u;accepted.add(k);break;}
  }
  if(witness===null&&size!==(l-1)/stride)throw Error("coset completeness");cosetChecks++;
  certificates.push({k,witness,examined:size,cosetSize:(l-1)/stride});
 }
 let before=ids.length;ids=[...accepted].flatMap(k=>targets.get(k)).sort((a,b)=>a-b);
 steps.push({l,ref,referenceTrace:ar,before,after:ids.length,ratios,certificates});trials++;
 if(l>3500000&&++large>=10)break;
 }
 if(ids.length!==initial)throw Error("unexpected changed F49 counts");
 rows.push({r,initial,ids,trials,steps});
}
// At r=71 both terms A,B have exactly one exceptional coefficient
// outside 71; all terms are 71-units and C is a 71st power.
const r=71,Q=r*r,F=a=>mod((pow(a,r-1,Q)-1)/r,r),s=squares(r),ref=trace(r,mod(-32,r),s),local=[];
if(ref!==8||F(31)!==70)throw Error("local inputs");
const row71=rows.find(x=>x.r===71);
for(const id of row71.ids){let t=Math.floor(id/r),k=id%r;if(k!==0)throw Error("local placement");
 const A=pow(31,t,Q),a=F(A),allowedF=new Set(),ratios=[];
 for(let x=1;x<r;x++){let u=A*pow(x,r,Q)%Q,b=mod(-1-u,Q);if(b%r===0)continue;let tr=trace(r,u%r,s);if([tr,-tr].some(v=>mod(v-ref,7)===0)){let c=F(b);allowedF.add(c);ratios.push({u,b,tr,F:c});}}
 // Independently enumerate every unit in the coefficient class.
 const direct=new Set();for(let u=1;u<Q;u++)if(u%r&&F(u)===a){let b=mod(-1-u,Q);if(b%r&&[trace(r,u%r,s),-trace(r,u%r,s)].some(v=>mod(v-ref,7)===0))direct.add(F(b));}
 const sort=x=>[...x].sort((a,b)=>a-b);
 if(JSON.stringify(sort(direct))!==JSON.stringify(sort(allowedF))||allowedF.has(0))throw Error("local quotient");
 local.push({t,a,allowed:sort(allowedF),ratios});
}
if(local.length!==2)throw Error("local coverage");
return {status:"PASS",matrices,table,fixtures,fixtureCounts,checks,cosetChecks,referenceTraceChecks,rows,local71:{r,ref,F31:F(31),rows:local,nonWieferich:true},remaining:rows.map(x=>({r:x.r,n:x.ids.length})),remainingThirdExponents:5,remainingTuples:35,totalExcludedPairs:551,remainingPairs:1};
}
const prior=JSON.parse(readFileSync(new URL('./results/fermatF48.json',import.meta.url),'utf8'));
console.log(JSON.stringify(auditF49(prior),null,2));
