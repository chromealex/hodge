import {coplanarBudget,witnessBudget,starGeometry} from "./continuum-star-polynomial-obstruction.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
let out;if(cmd==="coplanar"&&args.length===3){const v=args.map(BigInt);out=coplanarBudget(v[0],[v[1],v[2]])}else if(cmd==="witness"&&args.length===2)out=witnessBudget(args.map(BigInt));else if(cmd==="geometry"&&args.length===1)out=starGeometry(Number(args[0]));else throw Error("coplanar M BETA_NUM BETA_DEN | witness BETA_NUM BETA_DEN | geometry L");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
