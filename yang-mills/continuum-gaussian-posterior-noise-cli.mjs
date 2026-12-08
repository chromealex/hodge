import {defectBudget,bandBudget} from "./continuum-gaussian-posterior-noise.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;if(cmd==="defect"&&v.length===2)out=defectBudget(v);else if(cmd==="band"&&v.length===7)out=bandBudget([v[0],v[1]],[v[2],v[3]],v[4],[v[5],v[6]]);else throw Error("defect BETA_NUM BETA_DEN | band BETA_NUM BETA_DEN ETA_NUM ETA_DEN M AE_NUM AE_DEN");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
