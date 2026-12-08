import {counts,auditGeometry} from "./periodic-curvature-coordinates.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.length!==3||args.some(s=>!/^\d+$/.test(s)))throw Error("counts L0 L1 L2 | diagnostic L0 L1 L2");
let out;if(cmd==="counts")out=counts(args.map(BigInt));else if(cmd==="diagnostic")out=auditGeometry(args.map(Number));else throw Error("unknown command");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
