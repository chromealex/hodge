import {Q} from "./two-plaquettes.mjs";
import {window,locality,probabilitySchedule,verifyProbability,hodgeAudit,resolventAudit,fluxAudit,fluxWitness} from "./multiscale-flow.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(cmd==="window"&&v.length===5)out=window(v[0],Q(v[1],v[2]),Q(v[3],v[4]));
else if(cmd==="locality"&&v.length===5)out=locality(Q(v[0],v[1]),Q(v[2],v[3]),v[4]);
else if(cmd==="probability"&&[1,4].includes(v.length)){const N=v[0],shape=v.length===4?v.slice(1):[N,N,N];out=probabilitySchedule(N,shape);if(!verifyProbability(N,shape,out))throw Error("replay failed")}
else if(cmd==="hodge"&&[3,4].includes(v.length))out=hodgeAudit(v.slice(0,3).map(Number),v[3]===1n);
else if(cmd==="resolvent"&&v.length===7)out=resolventAudit(Number(v[0]),Q(v[1],v[2]),Q(v[3],v[4]),Q(v[5],v[6]));
else if(cmd==="flux"&&v.length===1)out=fluxWitness(v[0]);
else if(cmd==="flux-audit"&&v.length===1)out=fluxAudit(Number(v[0]));
else throw Error("usage: node yang-mills/multiscale-flow-cli.mjs window ELL ETA_NUM ETA_DEN ENERGY_NUM ENERGY_DEN | locality S_NUM S_DEN COST_NUM COST_DEN R | probability N [L0 L1 L2] | hodge L0 L1 L2 [FLAT_0_OR_1] | resolvent N MU_NUM MU_DEN A_NUM A_DEN B_NUM B_DEN | flux N | flux-audit N");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));