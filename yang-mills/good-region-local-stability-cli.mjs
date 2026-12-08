import {Q} from "./two-plaquettes.mjs";
import {entry,energy,history,core,finiteAudit} from "./good-region-local-stability.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(s=>!/^\d+$/.test(s)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="entry"&&v.length===7){const e=entry(Q(v[0],v[1]),v.slice(2,5),Number(v[5]),v[6]);out={entry:e,energy:energy(e.p)}}
else if(cmd==="core"&&v.length===6)out=core(v.slice(0,3),Number(v[3]),Number(v[4]),v[5]);
else if(cmd==="history"&&v.length===3)out=history([[Q(v[0],v[1]),v[2]]]);
else if(cmd==="diagnostic"&&!v.length)out=finiteAudit();
else throw Error("entry BETA_NUM BETA_DEN L0 L1 L2 AXIS TOUCHED | core L0 L1 L2 C_AXIS WITNESS_AXIS B | history P_NUM P_DEN COUNT | diagnostic");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
