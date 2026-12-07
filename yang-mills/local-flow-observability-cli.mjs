import {Q} from "./two-plaquettes.mjs";
import {localPlan,verifyLocalPlan,buffer,momentBudget,geometryAudit,ringAudit} from "./local-flow-observability.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(cmd==="plan"&&[1,2,3,4,5].includes(v.length)){const N=v[0],M=v[1]??1n,d=v[2]??N,j=v[3]??N,p=Number(v[4]??2n);out=localPlan(N,M,d,j,p);if(!verifyLocalPlan(N,M,d,j,p,out))throw Error("replay failed")}
else if(cmd==="buffer"&&v.length===5)out=buffer(Q(v[0],v[1]),Q(v[2],v[3]),v[4]);
else if(cmd==="moment"&&v.length===10)out=momentBudget(Q(v[0],v[1]),Q(v[2],v[3]),v[4]===0n?null:v[4],Q(v[5],v[6]),Q(v[7],v[8]),Number(v[9]));
else if(cmd==="geometry"&&v.length>=5)out=geometryAudit(v.slice(0,3).map(Number),v.slice(4).map(Number),Number(v[3]));
else if(cmd==="ring"&&!v.length)out=ringAudit(6,Q(1n,4n),[1n,2n,0n,10n,11n,1n].map(n=>Q(n)),[true,true,false,false,false,false]);
else throw Error("usage: node yang-mills/local-flow-observability-cli.mjs plan N [TARGET_LINK_COUNT [DISTANCE [TAIL_TARGET [MOMENT_ORDER]]]] | buffer S_NUM S_DEN C_NUM C_DEN TARGET | moment S_NUM S_DEN C_NUM C_DEN DISTANCE_OR_0 LEAK_NUM LEAK_DEN RATE_NUM RATE_DEN P | geometry L0 L1 L2 R TARGET_LINK [TARGET_LINK...] | ring");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));