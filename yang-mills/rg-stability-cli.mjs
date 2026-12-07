import {certificate} from "./multiscale.mjs";
import {stepBound,scheduleBound,verifyStep} from "./rg-stability.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)};
if(!["step","schedule"].includes(cmd)||args.length<4)throw Error("usage: node yang-mills/rg-stability-cli.mjs step P Q LEVEL CUTOFF | schedule P Q SUPPORT CUTOFF1 CUTOFF2 ...");
const [p,q,...rest]=args.map(int),disk=certificate(p,q);
if(!disk.certified)throw Error("reference disk not certified");
let out;
if(cmd==="step"&&rest.length===2){out={disk,step:stepBound(disk,Number(rest[0]),rest[1])};if(!verifyStep(p,q,out))throw Error("certificate replay failed");}
else if(cmd==="schedule"&&rest.length>=2)out=scheduleBound(disk,rest.slice(1),Number(rest[0]));
else throw Error("invalid arguments");
console.log(JSON.stringify(out,(_,v)=>typeof v==="bigint"?String(v):v,2));
