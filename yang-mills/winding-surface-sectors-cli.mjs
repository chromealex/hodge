import {Q} from "./two-plaquettes.mjs";
import {surfaceBudget,geometryAudit,finiteExpansionAudit} from "./winding-surface-sectors.mjs";
const [cmd,...args]=process.argv.slice(2),v=args.map(BigInt);let out;
if(cmd==="budget"&&v.length===8)out=surfaceBudget(Q(v[0],v[1]),v.slice(2,5),v[5],Q(v[6],v[7]));
else if(cmd==="geometry"&&[2,3,4].includes(v.length))out=geometryAudit(v.map(Number));
else if(cmd==="audit"&&!v.length)out=finiteExpansionAudit();
else throw Error("budget BETA_NUM BETA_DEN L0 L1 L2 CHI A_NUM A_DEN | geometry L0 L1 [L2 [T]] | audit");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));