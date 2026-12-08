import {localBudget,geometry} from "./continuum-tree-replica-exchange.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
let out;if(cmd==="budget"&&args.length===5){const v=args.map(BigInt);out=localBudget([v[0],v[1]],v[2],[v[3],v[4]])}else if(cmd==="geometry"&&args.length===1)out=geometry(Number(args[0]));else throw Error("budget BETA_NUM BETA_DEN ELL DEFECT_NUM DEFECT_DEN | geometry L");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
