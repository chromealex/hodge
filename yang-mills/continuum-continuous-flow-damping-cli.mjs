import {budget,packing,allocationAudit} from "./continuum-continuous-flow-damping.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
let out;if(cmd==="budget"&&(args.length===5||args.length===7)){const v=args.map(BigInt);out=budget(v[0],[v[1],v[2]],[v[3],v[4]],v.length===7?[v[5],v[6]]:undefined)}
else if(cmd==="packing"&&args.length===3)out=packing(...args.map(Number));
else throw Error("budget B BETA_NUM BETA_DEN T_NUM T_DEN [R_NUM R_DEN] | packing B L R");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
