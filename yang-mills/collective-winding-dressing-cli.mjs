import {budget,localAlgebra,geometry} from "./collective-winding-dressing.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(s=>!/^\d+$/.test(s)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="budget"&&v.length===5)out=budget(v[0],[v[1],v[2]],[v[3],v[4]]);
else if(cmd==="geometry"&&v.length===1)out=geometry(Number(v[0]));
else if(cmd==="algebra"&&!v.length)out=localAlgebra();
else throw Error("budget L T_NUM T_DEN KAPPA_NUM KAPPA_DEN | geometry L | algebra");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
