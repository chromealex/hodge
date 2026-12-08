import {Q} from "./two-plaquettes.mjs";
import {budget,geometry} from "./slab-boundary-transmission.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(s=>!/^\d+$/.test(s)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="budget"&&v.length===7)out=budget(Q(v[0],v[1]),v.slice(2,5),Number(v[5]),v[6]);
else if(cmd==="geometry"&&v.length===5)out=geometry(v.slice(0,3).map(Number),Number(v[3]),Number(v[4]));
else throw Error("budget BETA_NUM BETA_DEN L0 L1 L2 AXIS B | geometry L0 L1 L2 AXIS B");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
