import {Q} from "./two-plaquettes.mjs";
import {actionBudget,localBudget,defectBudget,clusterBudget,geometryAudit,staples} from "./local-color-decimation.mjs";
const [cmd,...args]=process.argv.slice(2),v=args.map(BigInt);let out;
if(cmd==="action"&&v.length===2)out=actionBudget(Q(...v));
else if(cmd==="local"&&v.length===4)out=localBudget(Q(v[0],v[1]),Q(v[2],v[3]));
else if(cmd==="defect"&&v.length===6)out=defectBudget(Q(v[0],v[1]),v.slice(2,6));
else if(cmd==="cluster"&&v.length===7)out=clusterBudget(Q(v[0],v[1]),v.slice(2,6),v[6]);
else if(cmd==="geometry"&&v.length===4)out=geometryAudit(v.map(Number));
else if(cmd==="audit"&&!v.length){const I=[Q(1n),Q(0n),Q(0n),Q(0n)],J=[Q(0n),Q(1n),Q(0n),Q(0n)];out={staples:staples([I,I,I,J,J,J]),geometry:geometryAudit([2,2,2,4]),defects:defectBudget(Q(5000n),[4n,4n,4n,4n])}}
else throw Error("action BETA_NUM BETA_DEN | local BETA_NUM BETA_DEN R_NUM R_DEN | defect BETA_NUM BETA_DEN L0 L1 L2 T | cluster (defect args) N | geometry L0 L1 L2 T | audit");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));