import {budget,geometry} from "./continuum-good-half-gap.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
let out;if(cmd==="budget"&&args.length===3){const v=args.map(BigInt);out=budget(v[0],[v[1],v[2]])}
else if(cmd==="geometry"&&args.length===2)out=geometry(...args.map(Number));
else throw Error("budget B BETA_NUM BETA_DEN | geometry B M");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
