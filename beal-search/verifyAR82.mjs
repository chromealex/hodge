// Exact local arithmetic; no local torsion field computations.
function verifyAR82(){
const assert=(x,m)=>{if(!x)throw Error(m)};
const mod=(a,m)=>(a%m+m)%m;
const power=(a,n,m)=>{let b=1;a=mod(a,m);while(n){if(n%2)b=b*a%m;a=a*a%m;n=Math.floor(n/2)}return b};
const inv=(a,m)=>{for(let b=1;b<m;b++)if(mod(a*b,m)===1)return b;throw Error("inverse")};
const v=(a,p)=>{a=a<0n?-a:a;if(!a)return Infinity;let n=0;while(a%BigInt(p)===0n){a/=BigInt(p);n++}return n};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const sq=Array(11).fill(-1);sq[0]=0;for(let i=1;i<11;i++)sq[i*i%11]=1;
function tr(a,b){let u=0;for(let x=0;x<11;x++)u-=sq[mod(x**3+a*x+b,11)];return u}
const curves=[["10800n1",15],["10800o1",-5],["10800ba1",3],["10800bb1",-1]].map(([id,t])=>{
 const a=-30n*BigInt(t)**2n,b=65n*BigInt(t)**3n,D=-16n*(4n*a**3n+27n*b**2n),c4=-48n*a,c6=-864n*b;
 const vals=[2,3,5].map(p=>[v(c4,p),v(c6,p),v(D,p)]);assert(vals.every(x=>x[2]<12),"minimal");
 const e5=12/gcd(12,vals[2][2]);assert(v(a,2)===1&&vals[0][2]===4,"2-adic class");assert(v(c4,3)*3>v(D,3),"potential good at3");
 assert(v(D,11)===0,"good at11");
 const a11=tr(Number(a%11n),Number(b%11n));assert(Math.abs(a11)===6,"ordinary trace");
 const j=mod(Number(c4**3n%121n)*inv(Number(D%121n),121),121);assert(j===14,"j modulo121");
 return {id,t,vals,e5,a11,j}
});
const mul=(a,b)=>{let c=[0,0,0];for(let i=0;i<3;i++)for(let j=0;j<3;j++)c[(i+j)%3]=mod(c[(i+j)%3]+a[i]*b[j]*(i+j>=3?5:1),121);return c};
function pow(a,n){let b=[1,0,0];while(n){if(n%2)b=mul(a,b);a=mul(a,a);n=Math.floor(n/2)}return b}
function log(a){return pow(a,120).map((x,i)=>{let d=x-(i===0?1:0);assert(d%11===0,"unit log");return mod(d/11,11)})}
const e=log([1,-4,2]);assert(e.join()==="0,6,4","epsilon log");
let unitChecks=0,scaleChecks=0,traceChecks=0;
const charts=[];
for(let s of [1,2]){
 const d=5**s;let rows=[];
 for(let t=1;t<121;t++)if(t%11&&mod(d-t**3,11)){
  const a=s===1?[-t,1,0]:[-t,0,1];const L=log(a);
  for(let j of [4,10]){unitChecks++;if(mod(L[1]-j*e[1],11)||mod(L[2]-j*e[2],11))continue;
    const a11=tr(-3*d*t,d*(d+t**3)),J=mod(-6912*d*power(t,3,121)*inv(power(d-t**3,2,121),121),121);
    rows.push({t,j,trace:a11,jInvariant:J});
  }
 }
 const valid=rows.filter(x=>x.j===4&&Math.abs(x.trace)===6);
 assert(valid.length===1&&valid[0].t===(s===1?2:63)&&valid[0].jInvariant===14,"ordinary row");
 const eligible=curves.filter(x=>x.e5===(s===1?6:3));
 const scaleRows=[];
 for(let r=1;r<=330;r++)if((r===5||gcd(r,330)===1)&&r%3===s){
   const t=valid[0].t,k=(r-s)/3;const hits=[];
   for(let c=1;c<121;c++)if(c%11){
    const Z=mod(power(5,k,121)*power(c,r,121),121);
    const alpha=(s===1?[-t,1,0]:[-t,0,1]).map(x=>mod(x*Z,121));
    const L=log(alpha);scaleChecks++;
    if(L.some((x,i)=>mod(x-4*e[i],11)))continue;
    const A=mod(Z*t,121),B11=mod(d*Z**3-A**3,121);
    assert(power(B11%11,11,121)===B11,"norm local eleventh power");
    for(let tau of [1,-1]){
      const a11=tr(-3*d*A*Z,tau*d*(d*Z**3+A**3));traceChecks++;
      const matches=eligible.filter(x=>x.a11===a11).map(x=>x.id);
      assert(matches.length===1,"one candidate per signed local trace");
      hits.push({c,A,Z,tau,a11,id:matches[0]});
    }
   }
   assert(hits.length===20,"10 unit scale residues x 2 signs");
   scaleRows.push({r,count:hits.length,...(r===5?{hits}:{})});
 }
 charts.push({s,d,rows,valid,eligible:eligible.map(x=>x.id),scaleRows});
}
let polygonChecks=0;
for(let a=1;a<128;a++)if(a%2===0)for(let b=1;b<16;b+=2){
const n=v(BigInt(a),2);
const points=[[0,2*n],[1,2],[2,1+n],[4,0]];
const hull=[];for(const p of points){while(hull.length>=2){const [x,y]=hull.slice(-2);if((y[0]-x[0])*(p[1]-y[1])>(y[1]-x[1])*(p[0]-y[0]))break;hull.pop()}hull.push(p)}
assert((n===1?hull.length===2&&hull[0][1]===2:hull.length===3&&hull[1][0]===1&&hull[1][1]===2),"Newton polygon");polygonChecks++;
}
assert(sq[2]===-1&&sq[3]===1&&sq[5]===1,"Legendre symbols");
return {status:"PASS_EXACT_AR82_LOCAL_FILTERS",unitChecks,scaleChecks,traceChecks,polygonChecks,curves,charts:charts.map(x=>({...x,scaleRows:x.scaleRows.length,r5:x.scaleRows.find(y=>y.r===5)}))};
}
console.log(JSON.stringify(verifyAR82(),null,2));
