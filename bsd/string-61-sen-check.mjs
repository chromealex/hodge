import {readFileSync} from 'node:fs';
function check(prior){
const p=61n,m=p**3n,ck=(b,s)=>{if(!b)throw Error(s)},mod=(x,m)=>(x%m+m)%m;
ck(prior.constantOverPModP===39,"constant input");
function inv(a,m){let b=m,u=1n,v=0n;a=mod(a,m);while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ck(a===1n,"unit");return mod(u,m)}
const I=[1n,0n,0n,1n],Z=[0n,0n,0n,0n],add=(a,b)=>a.map((x,i)=>mod(x+b[i],m)),sc=(a,s)=>a.map(x=>mod(x*s,m)),mul=(a,b)=>[0,1,2,3].map(i=>mod(a[i&2]*b[i&1]+a[(i&2)+1]*b[(i&1)+2],m)),eq=(a,b)=>a.every((x,i)=>x===b[i]);
let logp=1n-p*inv(2n,m)+p*p*inv(3n,m);logp=mod(logp,m);
let rows=[];
for(let lift of [0n,1n,17n,60n,61n,231n,3720n]){
let c=p*39n+p*p*lift,T=[0n,-c,1n,-c].map(x=>mod(x,m)),G=add(I,T),power=I,B=Z;
ck(eq(mul(T,T),sc(add(T,I),-c)),"Eisenstein identity");
for(let j=1;j<=7;j++){power=mul(power,T);B=add(B,sc(power,(j%2?1n:-1n)*inv(BigInt(j),m)))}
B=sc(B,inv(logp,m));
ck(mod(B[0]+B[3],m)===0n,"trace log");
let B2=mul(B,B);ck(B2[1]===0n&&B2[2]===0n&&B2[0]===B2[3]&&B2[0]%p===0n,"scalar square");
ck(B2[0]/p%p===22n,"Sen square digit");
ck(mod(G[0]*G[3]-G[1]*G[2],m)===1n,"det gamma");
rows.push({lift:Number(lift),pTheta:B.map(Number),pThetaSquaredModP2:Number(B2[0]/p)});
}
return {status:"PASS_EXACT_SEN_OBSTRUCTION",p:61,senWeightValuation:"-1/2",pThetaSquaredModP:22,syntheticChecks:rows.length,rows};
}
console.log(JSON.stringify(check(JSON.parse(readFileSync(new URL('./string-61-self-dual-check.json',import.meta.url),'utf8'))),null,2));
