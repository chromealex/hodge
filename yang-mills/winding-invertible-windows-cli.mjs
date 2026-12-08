import {profile,budget,convolutionAudit} from "./winding-invertible-windows.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(s=>!/^\d+$/.test(s)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="budget"&&v.length===4)out=budget(v[0],v[1],[v[2],v[3]]);
else if(cmd==="profile"&&v.length===1)out=profile(v[0]);
else if(cmd==="convolution"&&v.length===2)out=convolutionAudit(Number(v[0]),Number(v[1]));
else throw Error("budget L M T_NUM T_DEN | profile M | convolution L M");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
