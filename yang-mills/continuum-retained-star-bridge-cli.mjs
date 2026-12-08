import {budget,geometry} from "./continuum-retained-star-bridge.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
let out;if(cmd==="budget"&&args.length===6){const v=args.map(BigInt);out=budget([v[0],v[1]],[v[2],v[3]],[v[4],v[5]])}else if(cmd==="geometry"&&args.length===3)out=geometry(...args.map(Number));else throw Error("budget GAMMA_NUM GAMMA_DEN A_NUM A_DEN E_NUM E_DEN | geometry B M T");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
