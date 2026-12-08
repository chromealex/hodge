import {budget,geometry,constants,parityAudit,restrictionAudit} from "./winding-layer-coercivity.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(s=>!/^\d+$/.test(s)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="budget"&&v.length===8)out=budget(v.slice(0,3),Number(v[3]),[v[4],v[5]],[v[6],v[7]]);
else if(cmd==="geometry"&&v.length===4)out=geometry(v.slice(0,3).map(Number),Number(v[3]));
else if(cmd==="constants"&&!v.length)out={constants:constants(),parity:parityAudit(),restriction:restrictionAudit()};
else throw Error("budget L0 L1 L2 I T_NUM T_DEN KAPPA_NUM KAPPA_DEN | geometry L0 L1 L2 I | constants");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
