import {Q} from "./two-plaquettes.mjs";
import {locality,requiredRadius,physicalHeat,linearAudit,filteredTail,overlap,tightness,spatialGeometry,flow} from "./spatial-flow.mjs";
import {field,rng} from "./lattice.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(cmd==="local"&&v.length===3)out=locality(Q(v[0],v[1]),v[2]);
else if(cmd==="radius"&&v.length===3)out=requiredRadius(Q(v[0],v[1]),v[2]);
else if(cmd==="physical"&&v.length===6)out=physicalHeat(Q(v[0],v[1]),Q(v[2],v[3]),Q(v[4],v[5]));
else if(cmd==="linear"&&v.length===3)out=linearAudit(v.map(Number));
else if(cmd==="filter"&&v.length===10)out=filteredTail(Q(v[0],v[1]),v[2],v[3],Q(v[4],v[5]),Q(v[6],v[7]),Q(v[8],v[9]));
else if(["overlap","tightness"].includes(cmd)&&v.length===6)out=(cmd==="overlap"?overlap:tightness)(Q(v[0],v[1]),Q(v[2],v[3]),Q(v[4],v[5]));
else if(cmd==="flow"&&v.length===7){const G=spatialGeometry(v.slice(0,3).map(Number)),c=flow(G,field(G.L,rng(Number(v[6]))),Number(v[3])/Number(v[4]),Number(v[5]));out={...c,U:undefined}}
else throw Error("usage: node yang-mills/spatial-flow-cli.mjs local S_NUM S_DEN R | radius S_NUM S_DEN TARGET | physical A_NUM A_DEN T_NUM T_DEN R_NUM R_DEN | linear L0 L1 L2 | filter A_NUM A_DEN N0 N E_NUM E_DEN M_NUM M_DEN G_NUM G_DEN | overlap|tightness R_NUM R_DEN TIME_NUM TIME_DEN E_NUM E_DEN | flow L0 L1 L2 S_NUM S_DEN STEPS SEED");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));