import {local,smallMean,geometry} from "./continuum-nonlinear-hidden-chart.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
let out;if(cmd==="local"&&(args.length===1||args.length===3)){const v=args.map(BigInt);out=local(v[0],v.length===3?[v[1],v[2]]:undefined)}
else if(cmd==="probability"&&args.length===5){const v=args.map(BigInt);out=smallMean(v[0],[v[1],v[2]],[v[3],v[4]])}
else if(cmd==="geometry"&&args.length===2)out=geometry(...args.map(Number));
else throw Error("local B [DELTA_NUM DELTA_DEN] | probability B DEFECT_NUM DEFECT_DEN ETA_NUM ETA_DEN | geometry B M");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
