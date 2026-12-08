import {budget,actionAudit} from "./continuum-retained-hessian.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
let out;if(cmd==="budget"&&args.length===5)out=budget(...args.map(BigInt));
else if(cmd==="geometry"&&args.length===3)out=actionAudit(...args.map(Number));
else throw Error("budget L BETA_NUM BETA_DEN R_NUM R_DEN | geometry B M T");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
