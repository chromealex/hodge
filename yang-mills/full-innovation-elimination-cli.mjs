import {Q} from "./two-plaquettes.mjs";
import {budget,bufferBound,obstruction} from "./full-innovation-elimination.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(s=>!/^\d+$/.test(s)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="budget"&&v.length===8)out=budget(Q(v[0],v[1]),Q(v[2],v[3]),Q(v[4],v[5]),Q(v[6],v[7]));
else if(cmd==="buffers"&&v.length===10){const b=bufferBound(Q(v[0],v[1]),v[2],v[3]);out={buffers:b,...budget(b.v,Q(v[4],v[5]),Q(v[6],v[7]),Q(v[8],v[9]))}}
else if(cmd==="obstruction"&&v.length===2)out=obstruction(Q(v[0],v[1]));
else throw Error("budget V_NUM V_DEN A_NUM A_DEN D_NUM D_DEN Z_NUM Z_DEN | buffers BETA_NUM BETA_DEN M K A_NUM A_DEN D_NUM D_DEN Z_NUM Z_DEN | obstruction T_NUM T_DEN");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
