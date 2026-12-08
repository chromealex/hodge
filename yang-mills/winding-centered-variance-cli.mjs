import {budget,constants,channelAudit} from "./winding-centered-variance.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(s=>!/^\d+$/.test(s)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="budget"&&v.length===7)out=budget(v[0],[v[1],v[2]],[v[3],v[4]],[v[5],v[6]]);
else if(cmd==="constants"&&!v.length)out=constants();
else if(cmd==="channels"&&!v.length)out=channelAudit();
else throw Error("budget L T_NUM T_DEN KAPPA_NUM KAPPA_DEN W_NUM W_DEN | constants | channels");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
