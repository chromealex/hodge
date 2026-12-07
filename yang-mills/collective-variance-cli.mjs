import {Q} from "./two-plaquettes.mjs";
import {temporalCriterion,verifyTemporal,scalingBudget,curvatureWindow,hierarchy,verifyHierarchy,strongCertificate,verifyStrong,groupEnvelope,scale,splitAudit,binaryExample} from "./collective-variance.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(cmd==="temporal"&&[6,8].includes(v.length)){const b=Q(v[0],v[1]),C=Q(v[2],v[3]),K=Q(v[4],v[5]),a=Q(v[6]??1n,v[7]??1n);out=temporalCriterion(b,C,K,a);if(!verifyTemporal(b,C,K,a,out))throw Error("replay failed");}
else if(cmd==="curvature"&&[2,4].includes(v.length))out=curvatureWindow(Q(v[0],v[1]),Q(v[2]??1n,v[3]??1n));
else if(cmd==="scaling"&&v.length===6)out=scalingBudget(Q(v[0],v[1]),Q(v[2],v[3]),Q(v[4],v[5]));
else if(cmd==="hierarchy"&&[3,5].includes(v.length)){const b=Q(v[0],v[1]),r=Q(v[3]??1n,v[4]??8n);out=hierarchy(b,v[2],r);if(!verifyHierarchy(b,v[2],r,out))throw Error("replay failed");}
else if(cmd==="strong"&&[2,3].includes(v.length)){const b=Q(v[0],v[1]),w=v[2]??null;out=strongCertificate(b,w);if(!verifyStrong(b,w,out))throw Error("replay failed");if(out.certified)out={...out,examples:[0,1,2,8].map(k=>groupEnvelope(out,k))};}
else if(cmd==="scale"&&v.length===3)out=scale(v[0],Number(v[1]),Number(v[2]));
else if(cmd==="audit"&&v.length===4&&v[3]<=1n)out=splitAudit(Number(v[0]),Number(v[1]),Number(v[2]),v[3]===1n);
else if(cmd==="binary"&&v.length===2)out=binaryExample(Q(...v));
else throw Error("usage: node yang-mills/collective-variance-cli.mjs temporal B_NUM B_DEN C_NUM C_DEN K_NUM K_DEN [A_NUM A_DEN] | curvature B_NUM B_DEN [A_NUM A_DEN] | scaling B_NUM B_DEN A_NUM A_DEN M_NUM M_DEN | hierarchy B_NUM B_DEN W0 [RHO_NUM RHO_DEN] | strong B_NUM B_DEN [W0] | scale W0 GROUP TRANSITION | audit N M W PERIODIC_0_OR_1 | binary P Q");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
