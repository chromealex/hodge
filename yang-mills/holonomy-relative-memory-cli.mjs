import {Q} from "./two-plaquettes.mjs";
import {segmentPlan} from "./all-direction-segment-buffers.mjs";
import {budget,gapBudget,obstruction} from "./holonomy-relative-memory.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(s=>!/^\d+$/.test(s)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="budget"&&v.length===3)out=budget(Q(v[0],v[1]),v[2]);
else if(cmd==="gap"&&v.length===4)out=gapBudget(Q(v[0],v[1]),Q(v[2],v[3]));
else if(cmd==="obstruction"&&v.length===2)out=obstruction(Q(v[0],v[1]));
else if(cmd==="plan"&&v.length===12){const p=segmentPlan(Q(v[0],v[1]),v.slice(2,5),v.slice(5,8),v.slice(8,11),Q(1n));out={segments:p,...budget(p.conditionalCorrelationSquaredUpper,v[11])}}
else throw Error("budget V_NUM V_DEN N | gap V_NUM V_DEN GAMMA_NUM GAMMA_DEN | obstruction T_NUM T_DEN | plan BETA_NUM BETA_DEN L0 L1 L2 B0 B1 B2 REVEAL0 REVEAL1 REVEAL2 N");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
