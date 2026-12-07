import {Q} from "./two-plaquettes.mjs";
import {componentPlan,verifyPlan,omittedCertificate,verifyOmitted,uvAudit,verifyUV,parallelLevel,parallelAudit,productToy,alignedWitness} from "./multiscale-elimination.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(cmd==="plan"&&[6,8].includes(v.length)){const b=Q(v[0],v[1]),r=Q(v[6]??1n,v[7]??2n);out=componentPlan(b,v[2],v[3],v[4],v[5],r);if(!verifyPlan(b,v[2],v[3],v[4],v[5],r,out))throw Error("replay failed");}
else if(cmd==="omitted"&&[6,8].includes(v.length)){const b=Q(v[0],v[1]),a=Q(v[4],v[5]),r=Q(v[6]??1n,v[7]??2n);out=omittedCertificate(b,v[2],v[3],a,r);if(!verifyOmitted(b,v[2],v[3],a,r,out))throw Error("replay failed");}
else if(cmd==="uv"&&[10,12,14].includes(v.length)){const b0=Q(v[0],v[1]),b=Q(v[2],v[3]),D=Q(v[4],v[5]),E=Q(v[7],v[8]),a0=Q(v[10]??1n,v[11]??1n),r=Q(v[12]??1n,v[13]??2n);out=uvAudit(b0,b,D,v[6],E,v[9],a0,r);if(!verifyUV(b0,b,D,v[6],E,v[9],a0,r,out))throw Error("replay failed");}
else if(cmd==="level"&&v.length===4)out=parallelLevel(v.slice(0,3),Number(v[3]));
else if(cmd==="geometry"&&v.length===4)out=parallelAudit(v.slice(0,3).map(Number),Number(v[3]));
else if(cmd==="product"&&v.length===4)out=productToy(Q(v[0],v[1]),Q(v[2],v[3]));
else if(cmd==="aligned"&&v.length===5)out=alignedWitness(Q(v[0],v[1]),Number(v[2]),Q(v[3],v[4]));
else throw Error("usage: node yang-mills/multiscale-elimination-cli.mjs plan B_NUM B_DEN SIZE COUNT_LOG2 TARGET REGION_LOG2 [BOUND_NUM BOUND_DEN] | omitted B_NUM B_DEN SIZE COUNT_LOG2 A_NUM A_DEN [BOUND_NUM BOUND_DEN] | uv B0_NUM B0_DEN B_NUM B_DEN D_NUM D_DEN SIZE E_NUM E_DEN TARGET [A0_NUM A0_DEN [BOUND_NUM BOUND_DEN]] | level|geometry L0 L1 L2 J | product R_NUM R_DEN S_NUM S_DEN | aligned A_NUM A_DEN SIZE EPS_NUM EPS_DEN");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
