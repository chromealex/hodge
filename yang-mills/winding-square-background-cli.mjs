import {profile,coefficient,budget,constants,freeAudit} from "./winding-square-background.mjs";
const [cmd,...args]=process.argv.slice(2);let out;
const ints=xs=>{if(xs.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");return xs.map(BigInt)};
if(cmd==="budget"&&(args.length===5||args.length===6)){const v=ints(args.slice(0,5));if(v[2]>=v[0])throw Error("proper window");out=budget(v[0],v[1],profile(v[2],args[5]||"tent").k,[v[3],v[4]])}
else if(cmd==="profile"&&(args.length===1||args.length===2)){const p=profile(ints(args.slice(0,1))[0],args[1]||"tent");out={...p,...coefficient(p.k)}}
else if(cmd==="constants"&&!args.length)out=constants();
else if(cmd==="free"&&(args.length===2||args.length===3)){const v=ints(args.slice(0,2));out=freeAudit(Number(v[0]),Number(v[1]),args[2]||"tent")}
else throw Error("budget L AREA R T_NUM T_DEN [tent|flat] | profile R [tent|flat] | constants | free L R [tent|flat]");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
