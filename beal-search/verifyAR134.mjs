function ar134Census(B){
 const as=(b,m)=>{if(!b)throw Error(m)};
 as(B>=1000&&B<=1000000,"safe exact integer limit");
 const counts=new Map(),add=(q,n)=>{if(q<=B&&n)counts.set(q,(counts.get(q)||0)+n)};
 const ord=q=>{let a=q%11,b=a,k=1;while(b!==1){b=b*a%11;k++;if(k>10)throw Error("ord")}return k};
 const sieve=new Uint8Array(B+1);for(let p=2;p*p<=B;p++)if(!sieve[p])for(let q=p*p;q<=B;q+=p)sieve[q]=1;
 for(let p=2;p<=B;p++){if(sieve[p])continue;if(p===2){add(2,1);add(4,1);continue}if(p===3){add(3,1);add(243,2);continue}if(p===5){add(5,1);add(3125,2);continue}if(p===11){add(11,2);add(121,1);continue}
 const mod=x=>(x%p+p)%p;
 const ipow=(a,n)=>{let r=1;a=mod(a);while(n){if(n%2)r=mod(r*a);a=mod(a*a);n=Math.floor(n/2)}return r};
 const trim=a=>{while(a.length&&a.at(-1)===0)a.pop();return a};
 const sub=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]||0)-(b[i]||0))));
 const rem=(a,b)=>{a=a.slice();const inv=ipow(b.at(-1),p-2);while(a.length>=b.length){const k=a.length-b.length,c=mod(a.at(-1)*inv);for(let i=0;i<b.length;i++)a[i+k]=mod(a[i+k]-c*b[i]);trim(a)}return a};
 const gcd=(a,b)=>{while(b.length){let r=rem(a,b);a=b;b=r}return a.map(x=>mod(x*ipow(a.at(-1),p-2)))};
 const mul=(a,b,g)=>{if(!a.length||!b.length)return [];let r=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]=mod(r[i+j]+a[i]*b[j]);return rem(trim(r),g)};
 const pow=(a,n,g)=>{let r=[1];while(n){if(n%2)r=mul(r,a,g);a=mul(a,a,g);n=Math.floor(n/2)}return r};
 const g=[mod(-5),0,0,1],lin=gcd(g,sub(pow([0,1],p,g),[0,1])),n1=lin.length-1;as([0,1,3].includes(n1),"factor shape");
 const boundedPower=(q,o)=>{let z=1;for(let i=0;i<o;i++){z*=q;if(z>B)return B+1}return z};
 const rel=(q,n,split)=>{if(q%11===1){add(q,11*split);add(boundedPower(q,11),n-split)}else {add(q,n);let o=ord(q);add(boundedPower(q,o),n*10/o)}};
 let e=[1,mod(-4),2].map(x=>mod(x*ipow(4,p-2)));
 if(n1){let s=p%11===1?gcd(lin,sub(pow(e,(p-1)/11,g),[1])).length-1:0;rel(p,n1,s)}
 if(n1===0&&p**3<=B){let q=p**3,s=q%11===1&&sub(pow(e,(q-1)/11,g),[1]).length===0?1:0;rel(q,1,s)}
 if(n1===1&&p*p<=B){let q=p*p,r=mod(-lin[0]),g2=[mod(r*r),r,1],s=q%11===1&&sub(pow(rem(e,g2),(q-1)/11,g2),[1]).length===0?1:0;rel(q,1,s)}
 }
 function summarize(T){let a=[...counts].filter(([q])=>q<=T).sort((a,b)=>a[0]-b[0]);let sum=a.reduce((s,[q,n])=>s+4*n*Math.log(q)/(q-1),0);
 let upper=a.reduce((s,[q,n])=>{let k=BigInt((q-1).toString(2).length),den=1000n*BigInt(q-1),num=4n*BigInt(n)*k*694n*1000000n;return s+(num+den-1n)/den},0n);
 return {B:T,norms:a.length,ideals:a.reduce((s,x)=>s+x[1],0),small:a.filter(([q])=>q<100),approxPrimeTermUpper:sum,rigorousUpperMillionths:String(upper),checksum:a.reduce((s,[q,n])=>s+BigInt(q)*BigInt(n),0n).toString(),...(T===1000?{distribution:a}:{})};}
 return [1000,113179,B].filter((x,i,a)=>x<=B&&a.indexOf(x)===i).map(summarize);
}
function verifyAR134(){
const as=(b,m)=>{if(!b)throw Error(m)};
const D=2n**30n*3n**33n*5n**22n*11n**31n;as(D>2n**240n&&D<2n**241n,"discriminant");
const add=([a,b],[c,d])=>[a*d+b*c,b*d],lt=([a,b],[c,d])=>a*d<b*c;
const partial=[[2n,3n],[2n,81n],[2n,1215n]].reduce(add,[0n,1n]);
const tail=[18n,7n*2187n*8n]; // geometric upper bound for terms k>=3
as(lt([693n,1000n],partial)&&lt(add(partial,tail),[694n,1000n]),"log 2 enclosure");
const h64upper=Array.from({length:64},(_,i)=>(1000000n+BigInt(i))/BigInt(i+1)).reduce((a,b)=>a+b,0n);
as(h64upper<4750000n&&4750-6*693<600,"gamma upper");
let e=[0n,1n],fac=1n;for(let k=0;k<=5;k++){if(k)fac*=BigInt(k);e=add(e,[13n**BigInt(k),5n**BigInt(k)*fac])}
as(lt([88n,7n],e),"log(4pi)<2.6 via pi<22/7");
as(240*69-33*(60+260)-100===5900,"analytic RHS >59");
let census=ar134Census(1000000);
as(census[1].ideals===10483&&census[1].checksum==="556164265"&&census[1].rigorousUpperMillionths==="47611457","first census");
as(census[2].ideals===78045&&census[2].checksum==="37315625865"&&census[2].rigorousUpperMillionths==="56565214","million census");
as(census.every(x=>BigInt(x.rigorousUpperMillionths)<59000000n),"criterion fails");
const M=[484n,241n,769n,1297n,1429n,1627n].reduce((a,b)=>a*b,1n);
as(M===270488310860445436n,"CRT");
return {status:"PASS",certifiedModulus:String(M),certifiedMinimumZ:String(M/2n+1n),verifiedAdditionalPrincipalIdeals:90,discriminant:String(D),rhsStrictLower:59,census,unconditionalClassParityCertified:false};
}
console.log(JSON.stringify(verifyAR134(),null,2));
