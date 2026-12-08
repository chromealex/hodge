import {Q} from "./two-plaquettes.mjs";
import {segmentPlan,geometry} from "./all-direction-segment-buffers.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(s=>!/^\d+$/.test(s)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="geometry"&&v.length===6)out=geometry(v.slice(0,3).map(Number),v.slice(3,6).map(Number));
else if(cmd==="plan"&&v.length===13)out=segmentPlan(Q(v[0],v[1]),v.slice(2,5),v.slice(5,8),v.slice(8,11),Q(v[11],v[12]));
else throw Error("geometry L0 L1 L2 B0 B1 B2 | plan BETA_NUM BETA_DEN L0 L1 L2 B0 B1 B2 REVEAL0 REVEAL1 REVEAL2 R_NUM R_DEN");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
