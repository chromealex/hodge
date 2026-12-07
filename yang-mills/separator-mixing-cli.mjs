import {Q} from "./two-plaquettes.mjs";
import {separatorAt,separatorPlan,verifyPlan,separatorVariance,verifyVariance,referenceBridge,uvPlan,verifyUV,bridgeTable,markovAudit,noisyLaw} from "./separator-mixing.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(cmd==="at"&&v.length===5)out=separatorAt(Q(v[0],v[1]),v[2],v[3],v[4]);
else if(cmd==="plan"&&v.length===6){const b=Q(v[0],v[1]);out=separatorPlan(b,v[2],v[3],v[4],v[5]);if(!verifyPlan(b,v[2],v[3],v[4],v[5],out))throw Error("replay failed");}
else if(cmd==="variance"&&v.length===6){const b=Q(v[0],v[1]),u=Q(v[2],v[3]),r=Q(v[4],v[5]);out=separatorVariance(b,u,r);if(!verifyVariance(b,u,r,out))throw Error("replay failed");}
else if(cmd==="reference"&&v.length===9)out=referenceBridge(Q(v[0],v[1]),v[2],v[3],Q(v[4],v[5]),v[6],Q(v[7],v[8]));
else if(cmd==="uv"&&[10,12].includes(v.length)){const b0=Q(v[0],v[1]),b=Q(v[2],v[3]),D=Q(v[4],v[5]),L=Q(v[7],v[8]),a0=Q(v[10]??1n,v[11]??1n);out=uvPlan(b0,b,D,v[6],L,v[9],a0);if(!verifyUV(b0,b,D,v[6],L,v[9],a0,out))throw Error("replay failed");}
else if(cmd==="binary"&&v.length===3&&v[2]>=1n&&v[2]<=33n)out=bridgeTable(Q(v[0],v[1]),Array(Number(v[2]-1n)).fill([Q(1n),Q(2n)]));
else if(cmd==="noisy"&&v.length===5)out=markovAudit(noisyLaw(Q(v[0],v[1]),Q(v[2],v[3]),Number(v[4])));
else throw Error("usage: node yang-mills/separator-mixing-cli.mjs at B_NUM B_DEN SIZE COUNT_LOG2 D | plan B_NUM B_DEN SIZE COUNT_LOG2 STEPS_LOG2 TARGET | variance B_NUM B_DEN U_NUM U_DEN V_NUM V_DEN | reference Q_NUM Q_DEN TARGET N C_NUM C_DEN B A_NUM A_DEN | uv B0_NUM B0_DEN B_NUM B_DEN D_NUM D_DEN SIZE L_NUM L_DEN TARGET [A0_NUM A0_DEN] | binary W_NUM W_DEN D | noisy W_NUM W_DEN NOISE_NUM NOISE_DEN N");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
