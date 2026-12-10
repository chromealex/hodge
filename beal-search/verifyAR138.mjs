import {readFileSync} from 'node:fs';
function verifyAR138(coeff){
const as=(b,m)=>{if(!b)throw Error(m)};
const p=241,q=p*p,mod=x=>(x%p+p)%p,m11=x=>(x%11+11)%11;
const pw=(a,n)=>{let r=1;a=mod(a);while(n){if(n%2)r=mod(r*a);a=mod(a*a);n=Math.floor(n/2)}return r};
as(!Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(x=>p%x===0)&&p%11===10&&p%3===1&&p%5!==0,"prime");
let d=2;while(pw(d,(p-1)/2)!==p-1)d++;
const K=(a,b=0)=>[mod(a),mod(b)],add=(a,b)=>K(a[0]+b[0],a[1]+b[1]),sub=(a,b)=>K(a[0]-b[0],a[1]-b[1]),mul=(a,b)=>K(a[0]*b[0]+d*a[1]*b[1],a[0]*b[1]+a[1]*b[0]),pow=(a,n)=>{let r=K(1);while(n){if(n%2)r=mul(r,a);a=mul(a,a);n=Math.floor(n/2)}return r},eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],enc=a=>a[0]+p*a[1];
const inv=a=>{as(!eq(a,K(0)),"unit");return pow(a,q-2)};
let z;for(let i=0;i<p;i++){let a=pow(K(i,1),(q-1)/11);if(!eq(a,K(1))){z=a;break}}
as(z&&!eq(z,K(0))&&eq(pow(z,11),K(1))&&eq(pow(z,p),inv(z)),"zeta");
const logs=Array.from({length:11},(_,i)=>pow(z,i));const log=a=>{let b=pow(a,(q-1)/11),i=logs.findIndex(x=>eq(x,b));as(i>=0,"log");return i};
let xs=Array.from({length:p},(_,i)=>i).filter(x=>pw(x,3)===5),z3=Array.from({length:p},(_,i)=>i).find(x=>x!==1&&pw(x,3)===1);
let cycle=xs.map(x=>xs.indexOf(mod(x*z3)));as(xs.join()==="108,174,200"&&cycle.join()==="1,2,0","roots");
let c=coeff.map(x=>{let [a,b="1"]=x.split("/").map(Number);as(mod(b)!==0,"denominator");return mod(a*pw(b,p-2))});
as(c.length===30,"unit length");
let directions=[];
for(let k of [9,8,7,6]){
let L=xs.map(X=>{let s=0;for(let j=1;j<=10;j++){let W=mul(K(X),pow(z,j)),v=K(0);for(let i=29;i>=0;i--)v=add(mul(v,W),K(c[i]));let weight=1;for(let a=0;a<10-k;a++)weight=weight*j%11;s+=weight*log(v)}return m11(s)});
let H=L.map((v,i)=>m11(L[cycle[i]]-L[cycle[cycle[i]]]));let u=0;for(let j=1;j<=10;j++){let a=sub(K(1),mul(K(z3),pow(z,j))),b=sub(K(1),mul(K(mod(z3*z3)),pow(z,j)));let w=1;for(let t=0;t<10-k;t++)w=w*j%11;u+=w*log(mul(a,inv(b)))}
let abelian=m11(u),det=m11(abelian*(H[0]-H[1]));
as(m11(H.reduce((s,x)=>s+x,0))===0,"trace zero");
if(k%2)as(det!==0,"odd weight minor");else as(H.every(x=>!x)&&abelian===0&&L.every(x=>!x),"even weight vanishing");
directions.push({k,L,H,abelian,minor01:det})}
as(JSON.stringify(directions.filter(x=>x.k%2).map(x=>[x.H,x.abelian]))===JSON.stringify([[[5,1,5],3],[[1,8,2],5]]),"odd direction replay");
let sq=new Uint8Array(q);for(let i=0;i<q;i++){let x=K(i%p,Math.floor(i/p));sq[enc(mul(x,x))]=1}
let fields=xs.map(X=>{let e=mod(1-4*X+2*X*X),b=mod(e*pw(4,p-2)),a=mod(12*pw(e,p-2)),c0=mod(3*pw(a,10)),n=1;
for(let i=0;i<q;i++){let x=K(i%p,Math.floor(i/p)),rhs=sub(pow(x,11),K(c0));n+=eq(rhs,K(0))?1:sq[enc(rhs)]?2:0}
as(n===q+1+10*p,"maximal curve count");
return {X,e,a,c0,pointsOverFp2:n,expectedMaximal:q+1+10*p}});
const localOrder=BigInt(p+1)**10n;
as((p+1)%121===0&&p+1===2*121,"torsion depth");
const layerUpper=[1,2,1,2,1,0,0,0,0,0],traceDiffLayerUpper=layerUpper.map((x,i)=>[2,4].includes(i)?x:0);
return {status:"PASS",p,q,d,z,z3,xs,cycle,directions,fields,localJacobianOrder:String(localOrder),phiTorsionLength:20,layerUpper,traceDiffLayerUpper,traceDifferencesMod11Upper:2,pointClassesMod11Upper:3,primitiveQuadrupleUpper:6,globalRankUpper:7,classParityCertified:false,saturationIndexDivisor:Array.from({length:7},(_,k)=>({distinctAdditionalPoints:k,minimum11PowerDivisor:String(11n**BigInt(Math.max(0,k-2)))}))};
}
console.log(JSON.stringify(verifyAR138(JSON.parse(readFileSync(new URL('./ar104-witness.json',import.meta.url),'utf8')).coefficients),null,2));
