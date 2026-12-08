import {witness,budget,geometry} from "./winding-disconnected-square-obstruction.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
let out;if(cmd==="budget"&&args.length===3)out=budget(...args.map(BigInt));
else if(cmd==="geometry"&&args.length===2)out=geometry(...args.map(Number));
else if(cmd==="witness"&&!args.length)out=witness();
else throw Error("budget L B C | geometry B C | witness");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
