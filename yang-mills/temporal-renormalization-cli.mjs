import {Q} from "./two-plaquettes.mjs";
import {orbitBudget,verifyOrbit,localDecimation,verifyLocal,decimatedCertificate,verifyDecimated,requiredPower,binaryProduct} from "./temporal-renormalization.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(cmd==="orbit"&&v.length===5){const b=Q(v[0],v[1]),s=v.slice(2);out=orbitBudget(b,s);if(!verifyOrbit(b,s,out))throw Error("replay failed");}
else if(cmd==="local"&&[7,8].includes(v.length)){const b=Q(v[0],v[1]),s=v.slice(2,5),B=v[5],k=v[6];out=localDecimation(b,s,B,k,Number(v[7]??64n));if(!verifyLocal(b,s,B,k,out))throw Error("replay failed");}
else if(cmd==="decimated"&&[6,8,9].includes(v.length)){const b=Q(v[0],v[1]),s=v.slice(2,5),B=v[5],a=Q(v[6]??1n,v[7]??1n);out=decimatedCertificate(b,s,B,a,Number(v[8]??64n));if(!verifyDecimated(b,s,B,a,out))throw Error("replay failed");}
else if(cmd==="required-power"&&v.length===6)out=requiredPower(Q(v[0],v[1]),v.slice(2,5),v[5]);
else if(cmd==="product"&&[3,4].includes(v.length))out=binaryProduct(Q(v[0],v[1]),v[2],Number(v[3]??1n));
else throw Error("usage: node yang-mills/temporal-renormalization-cli.mjs orbit P Q L0 L1 L2 | local P Q L0 L1 L2 B K [BITS] | decimated P Q L0 L1 L2 B [A_NUM A_DEN [BITS]] | required-power P Q L0 L1 L2 TARGET | product R_NUM R_DEN M [B]");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
