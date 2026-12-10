function constraints(data){
const par=x=>{x^=x>>>16;x^=x>>>8;x^=x>>>4;return 0x6996>>>(x&15)&1};
let out=[];
for(let g of data){
const n=11*g.d+1,B=g.basis.map(b=>b.bits);let R=B.slice(),piv=[],i=0;
for(let j=0;j<n;j++){let k=R.findIndex((v,k)=>k>=i&&(v>>j&1));if(k<0)continue;[R[k],R[i]]=[R[i],R[k]];for(let k=0;k<R.length;k++)if(k!==i&&(R[k]>>j&1))R[k]^=R[i];piv.push(j);i++}
if(i!==5*g.d)throw Error("rank");
let checks=[];for(let j=0;j<n;j++)if(!piv.includes(j)){let v=1<<j;for(let i=0;i<piv.length;i++)if(R[i]>>j&1)v|=1<<piv[i];if(B.some(b=>par(b&v)))throw Error("check");checks.push(v)}
const members=new Set([0]);for(let b of B)for(let v of [...members])members.add(v^b);
if(members.size!==2**B.length||[...members].some(v=>checks.some(c=>par(c&v))))throw Error("members");
let enumerated=0;for(let v=0;v<2**n;v++)if(checks.every(c=>!par(c&v))){if(!members.has(v))throw Error("kernel");enumerated++}
if(enumerated!==members.size)throw Error("count");
out.push({d:g.d,unitDimension:n,rank:i,basis:B,pivots:piv,checkMasks:checks,kernelSize:enumerated,unitVectorsTested:2**n});
}
return {status:"PASS",out};
}
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('./ar120-dyadic.json',import.meta.url),'utf8'));console.log(JSON.stringify(constraints(d),null,2));
