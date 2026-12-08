import {budget,profileAudit,pathAudit} from "./continuum-hidden-capacity.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
let out;if(cmd==="budget"&&args.length===2)out=budget(...args.map(BigInt));
else if(cmd==="profile"&&args.length===1)out=profileAudit(Number(args[0]));
else if(cmd==="paths"&&args.length===2)out=pathAudit(...args.map(Number));
else throw Error("budget B M | profile B | paths B M");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
