import {budget,constants,profile} from "./winding-selective-square-dressing.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(s=>!/^\d+$/.test(s)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="budget"&&v.length===4)out=budget(v[0],v[1],[v[2],v[3]]);
else if(cmd==="constants"&&!v.length)out=constants();
else if(cmd==="profile"&&v.length===2)out=profile(Number(v[0]),Number(v[1]));
else throw Error("budget L V T_NUM T_DEN | constants | profile L R");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
