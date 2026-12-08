import {budget,geometry} from "./continuum-bare-mean-suppression.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
let out;if(cmd==="budget"&&(args.length===3||args.length===7)){const v=args.map(BigInt);out=budget(v[0],[v[1],v[2]],v.length===7?[v[3],v[4]]:undefined,v.length===7?[v[5],v[6]]:undefined)}
else if(cmd==="geometry"&&args.length===2)out=geometry(...args.map(Number));
else throw Error("budget B BETA_NUM BETA_DEN [R_NUM R_DEN ETA_NUM ETA_DEN] | geometry B M");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
