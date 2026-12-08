import {budget,radialTrial} from "./compact-global-quantum.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(s=>!/^\d+$/.test(s)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="budget"&&v.length===3)out=budget([v[0],v[1]],v[2]);
else if(cmd==="trial"&&!v.length)out=radialTrial();
else throw Error("budget T_NUM T_DEN ODD_COUNT | trial");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
