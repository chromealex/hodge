import {budget,geometry,capConstants} from "./continuum-local-smoothing-damping.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
let out;if(cmd==="budget"&&(args.length===6||args.length===8)){const v=args.map(BigInt);out=budget(v[0],[v[1],v[2]],v[3],[v[4],v[5]],v.length===8?[v[6],v[7]]:undefined)}
else if(cmd==="geometry"&&args.length===3)out=geometry(...args.map(Number));
else if(cmd==="cap"&&!args.length)out=capConstants();
else throw Error("budget B BETA_NUM BETA_DEN D VERIFIED_H_NUM VERIFIED_H_DEN [R_NUM R_DEN] | geometry B L D | cap");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
