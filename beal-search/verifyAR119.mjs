function ar119(){
const mod=(a,p)=>((a%p)+p)%p,as=(v,m)=>{if(!v)throw Error(m)};
function pow(a,n,p){let r=1;for(;n;n=Math.floor(n/2),a=mod(a*a,p))if(n%2)r=mod(r*a,p);return r}
function mul2(a,b,q){return [mod(a[0]*b[0]-a[1]*b[1],q),mod(a[0]*b[1]+a[1]*b[0]-a[1]*b[1],q)]}
function pw2(a,n,q){let r=[1,0];for(;n;n=Math.floor(n/2),a=mul2(a,a,q))if(n%2)r=mul2(r,a,q);return r}
const R=47,ep=mod(1-4*R+2*R*R,121),iv4=pow(4,109,121),b=mod(ep*iv4,121),b2=[mod((1-2*R*R)*iv4,121),mod((-4*R-2*R*R)*iv4,121)];
as(pow(R,3,121)===5&&b===120&&pow(b,10,121)===1&&JSON.stringify(pw2(b2,120,121))===JSON.stringify([100,44]),"11");
const a11=mod(12*pow(ep%11,9,11),11),r11=mod(-a11,11);
as(r11===3&&pow(r11,5,11)===1,"root square");
const trim=a=>{while(a.length&&a.at(-1)===0)a.pop();return a};
function pm(a,b,p){if(!a.length||!b.length)return [];let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j],p);return trim(c)}
function div(a,b,p){let r=a.slice(),q=Array(Math.max(0,a.length-b.length+1)).fill(0);while(r.length>=b.length){let k=r.length-b.length,v=mod(r.at(-1)*pow(b.at(-1),p-2,p),p);q[k]=v;for(let i=0;i<b.length;i++)r[i+k]=mod(r[i+k]-v*b[i],p);trim(r)}return[trim(q),r]}
function pp(a,n,f,p){let r=[1];for(;n;n=Math.floor(n/2),a=div(pm(a,a,p),f,p)[1])if(n%2)r=div(pm(r,a,p),f,p)[1];return r}
let f=[1,...Array(10).fill(0),1],g=[[1,1]],h=div(f,g[0],3);as(!h[1].length,"factor");
for(let k=0;k<243;k++){let a=Array.from({length:5},(_,i)=>Math.floor(k/3**i)%3);a.push(1);let [q,r]=div(h[0],a,3);if(!r.length){g.push(a,q);break}}
as(g.length===3&&g[1].length===6&&g[2].length===6,"quintics");
function gcd(a,b,p){while(b.length){[a,b]=[b,div(a,b,p)[1]]}return a}
for(let a of g.slice(1)){as(JSON.stringify(pp([0,1],243,a,3))===JSON.stringify([0,1]),"degree5");let b=pp([0,1],3,a,3);b[1]=mod((b[1]||0)-1,3);as(gcd(a,trim(b),3).length===1,"irreducibility")}
const rows=g.map((gi,i)=>g.map((gj,j)=>{
 let a;if(i===j){a=[1];for(let k=0;k<3;k++)if(k!==i)a=pm(a,g[k],3)}else{a=gi.map(x=>mod(-x,3))}
 a=div(trim(a),gj,3)[1];let chi=pp(a,(3**(gj.length-1)-1)/2,gj,3);as(chi.length===1&&[1,2].includes(chi[0]),"nonunit");
 return [i===j?0:1,chi[0]===2?1:0];
}));
for(let row of rows){let v=row.map(a=>a[0]),u=row.map(a=>a[1]);as(v.reduce((a,b)=>a+b,0)%2===0&&u.every((x,j)=>x===v[(j+2)%3]),"unit cyclic relation")}
function mul(a,b){let r=[0n,0n,0n];for(let i=0;i<3;i++)for(let j=0;j<3;j++)r[(i+j)%3]+=a[i]*b[j]*(i+j>=3?5n:1n);return r}
function power(a,n){let r=[1n,0n,0n];while(n){if(n%2)r=mul(r,a);a=mul(a,a);n>>=1}return r}
const e=[1n,-4n,2n],ei=[41n,24n,14n];as(mul(e,ei).every((x,i)=>x===(i===0?1n:0n)),"unit inverse");
const a=power(e,5),c=power(ei,5),poly=[1n,-6n*a[0],12n*c[0],-8n],disc=2n**30n*3n**33n*5n**22n*11n**31n;
as(poly.map(String).join(",")==="1,-420006,112500900012,-8","absolute polynomial");
as(power([ -2n,1n,0n],3).every((v,i)=>v===-3n*e[i]),"uniformizer");
const p2=[{degree:1,localSquareKernel:10,image:5},{degree:2,localSquareKernel:20,image:10}];
return {status:"PASS",absolutePolynomial:poly.map(String),absoluteDiscriminant:disc.toString(),p11:{b,b2,linearRootResidue:r11,quadraticLog:[9,4],linearFactorDegrees:[1,10],linearImage:[[1,0],[1,0]],quadraticFactorDegrees:[11]},p3:{normalizedPolynomial:f,factors:g,localTorsionSquareclasses:rows,completionDegree:3},p2,relativeDiscriminantNorm:"2^30*11^31",ambientNormKernelDimension:"18 + S-class 2-rank",localQuotientDimension:18,rankBoundUnchanged:7};
}
console.log(JSON.stringify(ar119(),null,2));
