import {constants,budget,connectedAudit} from "./winding-linked-density.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(s=>!/^\d+$/.test(s)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="budget"&&v.length===9)out=budget(v.slice(0,3),Number(v[3]),[v[4],v[5]],v[6],[v[7],v[8]]);
else if(cmd==="constants"&&!v.length)out=constants();
else if(cmd==="connected"&&!v.length)out=connectedAudit();
else throw Error("budget L0 L1 L2 I T_NUM T_DEN ORDER KAPPA_NUM KAPPA_DEN | constants | connected");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
