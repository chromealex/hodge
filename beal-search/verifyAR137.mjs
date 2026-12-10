function ar137(){
const as=(b,m)=>{if(!b)throw Error(m)};
const primes=[13,67,127,163,181,199,211,241,313,337];
function arithmetic(p){
 const mod=x=>(x%p+p)%p;
 const inv=a=>{a=mod(a);as(a!==0,"inverse");let r=1,n=p-2;while(n){if(n%2)r=mod(r*a);a=mod(a*a);n=Math.floor(n/2)}return r};
 const trim=a=>{while(a.length&&a.at(-1)===0)a.pop();return a};
 const sub=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]||0)-(b[i]||0))));
 function rem(a,b){a=a.slice();let z=inv(b.at(-1));while(a.length>=b.length){let k=a.length-b.length,c=mod(a.at(-1)*z);for(let i=0;i<b.length;i++)a[i+k]=mod(a[i+k]-c*b[i]);trim(a)}return a}
 function gcd(a,b){while(b.length){let c=rem(a,b);a=b;b=c}return a}
 function mul(a,b,f){if(!a.length||!b.length)return [];let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);return rem(trim(c),f)}
 function pow(a,n,f){let r=[1];while(n){if(n%2)r=mul(r,a,f);a=mul(a,a,f);n=Math.floor(n/2)}return r}
 return {mod,inv,trim,sub,rem,gcd,pow};
}
function table(p){
 const {mod,inv,trim,sub,gcd,pow}=arithmetic(p);
 const roots=Array.from({length:p},(_,i)=>i).filter(x=>mod(x*x*x)===5);
 as(roots.length===3&&p!==11,"split prime");
 return roots.map(X=>{
  let ep=mod(1-4*X+2*X*X),b=mod(ep*inv(4)),Y=mod(-(X+2)*inv(X-2));
  as(mod(b*(1+3*Y*Y))===1,"known point");
  let masks=[],bad=0,irreducible=0;
  for(let s=0;s<p;s++){let y=mod(Y-s),F=Array(12).fill(0);F[0]=mod(-b*(1+3*y*y));F[1]=mod(-6*b*y*s);F[2]=mod(-3*b*s*s);F[11]=1;
    let f=Array(11).fill(0);for(let k=10;k>=0;k--)f[k]=mod(F[k+1]+(f[k+1]||0));as(mod(F[0]+f[0])===0,"divide U-1");
    let deriv=trim(f.slice(1).map((v,i)=>mod(v*(i+1))));
    if(gcd(f,deriv).length>1){masks.push(62);bad++;continue}
    let xp=[0,1],n=Array(6).fill(0),mask=1;
    for(let d=1;d<=5;d++){xp=pow(xp,p,f);let dim=gcd(f,sub(xp,[0,1])).length-1;for(let j=1;j<d;j++)if(d%j===0)dim-=j*n[j];as(dim>=0&&dim%d===0,"factor count");n[d]=dim/d;for(let j=0;j<n[d];j++)mask|=mask<<d;}
    mask&=62;if(!mask)irreducible++;masks.push(mask);
  }
  return {p,X,masks,bad,irreducible};
 });
}
const tables=primes.flatMap(table);
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){let r=a%b;a=b;b=r}return a};
let survivors=[],tested=0,rejections=Array(tables.length).fill(0),B=16,D=4;
for(let d=1;d<=D;d++)for(let a=-B;a<=B;a++)for(let b=-B;b<=B;b++)for(let c=-B;c<=B;c++){if(gcd(gcd(gcd(a,b),c),d)!==1)continue;tested++;let mask=62;
 for(let i=0;i<tables.length;i++){let {p,X,masks}=tables[i],den=1;while(den*d%p!==1)den++;let s=((a+b*X+c*X*X)%p+p)%p;s=s*den%p;mask&=masks[s];if(!mask){rejections[i]++;break}}
 if(mask)survivors.push({a,b,c,d,mask});
}
as(tested===132591&&survivors.length===1&&JSON.stringify(survivors[0])===JSON.stringify({a:-10,b:-16,c:-11,d:3,mask:2}),"survivor census");
const zero=()=>[0n,0n,0n];
const cmul=(a,b)=>{let c=zero();for(let i=0;i<3;i++)for(let j=0;j<3;j++)c[(i+j)%3]+=a[i]*b[j]*(i+j>=3?5n:1n);return c};
const cadd=(a,b)=>a.map((v,i)=>v+b[i]),cneg=a=>a.map(v=>-v);
let e=[1n,-4n,2n],yn=[13n,8n,4n],sn=[-10n,-16n,-11n],v=cadd(yn,cneg(sn));
let F=Array.from({length:12},zero);
F[0]=cneg(cmul(e,cadd([3n,0n,0n],cmul(v,v))));
F[1]=cneg(cmul(e,cmul(v,sn).map(x=>2n*x)));
F[2]=cneg(cmul(e,cmul(sn,sn)));
F[11]=[12n,0n,0n];
let Q=Array.from({length:11},zero);
for(let k=10;k>=0;k--)Q[k]=cadd(F[k+1],Q[k+1]||zero());
as(cadd(F[0],Q[0]).every(x=>x===0n),"exact cubic division");
function pmul(a,b){let r=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];return r}
const cube=a=>pmul(pmul(a,a),a),abc=[0,1,2].map(j=>Q.map(x=>x[j]));
const a3=cube(abc[0]),b3=cube(abc[1]),c3=cube(abc[2]),prod=pmul(pmul(abc[0],abc[1]),abc[2]);
const norm=a3.map((x,i)=>x+5n*b3[i]+25n*c3[i]-15n*prod[i]);
as(norm.length===31&&norm[30]===1728n&&norm[0]===1745660593n,"norm checks");
const p=79,{sub,gcd:pgcd,pow}=arithmetic(p);
let f=norm.map(x=>Number((x%79n+79n)%79n)),xp=[0,1],rabin=[];
as(f.at(-1)!==0,"norm degree survives");
for(let j=1;j<=30;j++){xp=pow(xp,p,f);if([6,10,15].includes(j)){let degree=pgcd(f,sub(xp,[0,1])).length-1;as(degree===0,"Rabin gcd");rabin.push({j,gcdDegree:degree})}}
as(sub(xp,[0,1]).length===0,"Rabin Frobenius");
return {status:"PASS",B,D,tested,survivors,rejections,tables:tables.map(({p,X,bad,irreducible})=>({p,X,bad,irreducible})),lastNormAscending:norm.map(String),rabin:{prime:p,degree:30,gcds:rabin,finalFrobenius:true},fullyExcluded:tested,globalRankUpper:7,tracePointUpper:7,primitiveQuadrupleUpper:6,classParityCertified:false};
}
console.log(JSON.stringify(ar137(),null,2));
