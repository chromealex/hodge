import {Q} from "./two-plaquettes.mjs";
import {intervalBudget,tailBudget,cutoffCertificate,verifyCutoff,boundaryCertificate,verifyBoundary,localConditionalBudget,uvRange,verifyUV,geometryAudit,binaryBoundaryAudit,binaryIntervalAudit} from "./induced-interactions.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(cmd==="interval"&&v.length===3)out=intervalBudget(Q(v[0],v[1]),v[2]);
else if(cmd==="tail"&&v.length===3)out=tailBudget(Q(v[0],v[1]),v[2]);
else if(["cutoff","boundary","conditional"].includes(cmd)&&v.length===4){const b=Q(v[0],v[1]);if(cmd==="boundary"){out=boundaryCertificate(b,v[2],v[3]);if(!verifyBoundary(b,v[2],v[3],out))throw Error("replay failed");}else if(cmd==="conditional")out=localConditionalBudget(b,v[2],v[3]);else{out=cutoffCertificate(b,v[2],v[3]);if(!verifyCutoff(b,v[2],v[3],out))throw Error("replay failed");}}
else if(cmd==="uv"&&[7,9].includes(v.length)){const b0=Q(v[0],v[1]),b=Q(v[2],v[3]),D=Q(v[4],v[5]),a0=Q(v[7]??1n,v[8]??1n);out=uvRange(b0,b,D,v[6],a0);if(!verifyUV(b0,b,D,v[6],a0,out))throw Error("replay failed");}
else if(cmd==="geometry"&&v.length===3)out=geometryAudit(v.map(Number));
else if(cmd==="binary-boundary"&&v.length===3)out=binaryBoundaryAudit(Q(v[0],v[1]),Number(v[2]));
else if(cmd==="binary-interval"&&!v.length)out=binaryIntervalAudit(Q(2n),[[Q(1n),Q(4n)],[Q(3n),Q(2n)],[Q(7n),Q(1n)],[Q(2n),Q(9n)]],[1,-1,1]);
else throw Error("usage: node yang-mills/induced-interactions-cli.mjs interval|tail B_NUM B_DEN LENGTH | cutoff|conditional B_NUM B_DEN TARGET REGION_LOG2 | boundary B_NUM B_DEN AFFECTED_LOG2 TARGET | uv B0_NUM B0_DEN B_NUM B_DEN D_NUM D_DEN TARGET [A0_NUM A0_DEN] | geometry L0 L1 L2 | binary-boundary A_NUM A_DEN D | binary-interval");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
