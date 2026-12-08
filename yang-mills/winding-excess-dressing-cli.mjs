import {firstOrder,tension,geometry} from "./winding-excess-dressing.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(s=>!/^\d+$/.test(s)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="budget"&&v.length===5)out=tension(v[0],[v[1],v[2]],[v[3],v[4]]);
else if(cmd==="first"&&v.length===1)out=firstOrder(v[0]);
else if(cmd==="geometry"&&v.length===4)out=geometry(v.slice(0,3).map(Number),Number(v[3]));
else throw Error("budget L T_NUM T_DEN KAPPA_NUM KAPPA_DEN | first L | geometry L0 L1 L2 I");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
