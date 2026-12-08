import {budget,profile,freeAudit,constants} from "./winding-squared-window.mjs";
const [cmd,...args]=process.argv.slice(2);let out;
const ints=xs=>{if(xs.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");return xs.map(BigInt)};
if(cmd==="budget"&&(args.length===4||args.length===5)){const v=ints(args.slice(0,4));out=budget(v[0],v[1],[v[2],v[3]],args[4]||"tent")}
else if(cmd==="profile"&&(args.length===1||args.length===2))out=profile(ints(args.slice(0,1))[0],args[1]||"tent");
else if(cmd==="free"&&(args.length===2||args.length===3)){const v=ints(args.slice(0,2));out=freeAudit(Number(v[0]),Number(v[1]),args[2]||"tent")}
else if(cmd==="constants"&&!args.length)out=constants();
else throw Error("budget L R T_NUM T_DEN [tent|flat] | profile R [tent|flat] | free L R [tent|flat] | constants");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
