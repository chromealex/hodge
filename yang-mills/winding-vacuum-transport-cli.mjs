import {budget,constants,gMajorant} from "./winding-vacuum-transport.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="budget"&&v.length===6)out=budget(v[0],v[1],[v[2],v[3]],[v[4],v[5]]);
else if(cmd==="constants"&&!v.length)out=constants();
else if(cmd==="source"&&v.length===2)out=gMajorant([v[0],v[1]]);
else throw Error("budget L AREA T_NUM T_DEN KAPPA_NUM KAPPA_DEN | constants | source T_NUM T_DEN");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
