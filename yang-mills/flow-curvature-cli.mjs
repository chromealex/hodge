import {Q} from "./two-plaquettes.mjs";
import {energyTail,weightedEnergyBudget,curvatureBudget,sensitivity,physicalBudget,centerAudit,hessianAudit,weightedAudit} from "./flow-curvature.mjs";
import {spatialGeometry} from "./spatial-flow.mjs";
import {diagnosticField} from "./vacuum-renormalization.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(cmd==="energy"&&[3,5].includes(v.length))out=energyTail(Q(v[0],v[1]),v[2],Q(v[3]??1n,v[4]??1n));
else if(cmd==="split"&&v.length===7)out=weightedEnergyBudget(Q(v[0],v[1]),v[2],Q(v[3],v[4]),Q(v[5],v[6]));
else if(cmd==="curvature"&&v.length===2)out=curvatureBudget(Q(...v));
else if(cmd==="sensitivity"&&v.length===5)out=sensitivity(Q(v[0],v[1]),v[2],Q(v[3],v[4]));
else if(cmd==="physical"&&v.length===8)out=physicalBudget(Q(v[0],v[1]),Q(v[2],v[3]),Q(v[4],v[5]),Q(v[6],v[7]));
else if(cmd==="center"&&v.length===3)out=centerAudit(v.map(Number));
else if(["hessian","weighted"].includes(cmd)&&v.length===3){const shape=v.map(Number),G=spatialGeometry(shape),U=diagnosticField(G.L.edges);out=cmd==="hessian"?hessianAudit(shape,U,U.map((_,i)=>[Q(BigInt(i%5-2),3n),Q(BigInt(i%3-1),2n),Q(BigInt(i%7-3),5n)])):weightedAudit(shape,U,G.faces.map((_,i)=>Q(BigInt(8+i%3),8n)),Q(1n,4n))}
else throw Error("usage: node yang-mills/flow-curvature-cli.mjs energy S_NUM S_DEN R [E_NUM E_DEN] | split S_NUM S_DEN R NEAR_NUM NEAR_DEN FAR_NUM FAR_DEN | curvature DELTA_NUM DELTA_DEN | sensitivity S_NUM S_DEN R J_NUM J_DEN | physical A_NUM A_DEN TAU_NUM TAU_DEN R_NUM R_DEN K_NUM K_DEN | center|hessian|weighted L0 L1 L2");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));