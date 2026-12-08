import {budget,fluxBudget,fluxAudit} from "./continuum-local-flow-dissipation.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
let out;if(cmd==="budget"&&(args.length===5||args.length===7)){const v=args.map(BigInt);out=budget(v[0],[v[1],v[2]],[v[3],v[4]],v.length===7?[v[5],v[6]]:undefined)}
else if(cmd==="flux"&&args.length===1)out=fluxBudget(BigInt(args[0]));
else if(cmd==="geometry"&&args.length===3)out=fluxAudit(...args.map(Number));
else throw Error("budget R T_NUM T_DEN DEFECT_NUM DEFECT_DEN [ETA_NUM ETA_DEN] | flux B | geometry B M_X M_Y");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
