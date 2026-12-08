import {entrance,budget} from "./continuum-blocked-path-bridge.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="entrance"&&v.length===2)out=entrance(v);
else if(cmd==="budget"&&v.length===8)out=budget([v[0],v[1]],[v[2],v[3]],v[4],v[5],[v[6],v[7]]);
else throw Error("entrance RHO_NUM RHO_DEN | budget RHO_NUM RHO_DEN H_NUM H_DEN N K D_NUM D_DEN");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
