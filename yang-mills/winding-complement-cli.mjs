import {Q} from "./two-plaquettes.mjs";
import {budget,geometry} from "./winding-complement.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(s=>!/^\d+$/.test(s)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="geometry"&&v.length===1)out=geometry(Number(v[0]));
else if(cmd==="budget"&&v.length===11)out=budget(Q(v[0],v[1]),v.slice(2,6),Number(v[6]),Q(v[7],v[8]),Q(v[9],v[10]));
else throw Error("geometry L | budget BETA_NUM BETA_DEN L0 L1 L2 T MASK Q_NUM Q_DEN P_NUM P_DEN");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
