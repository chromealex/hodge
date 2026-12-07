import {Q} from "./two-plaquettes.mjs";
import {pairBudget,tensorization,verifyTensorization,physicalCertificate,verifyPhysical,endpointWitness,geometryAudit,binaryChain,heatBathObstruction} from "./collective-tensorization.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)};let out;
if(cmd==="tensor"){
 const kind=args.shift(),v=args.map(int);if(v.length!==2)throw Error("beta numerator denominator required");
 const b=Q(...v);out=tensorization(b,kind);if(!verifyTensorization(b,kind,out))throw Error("replay failed");
}else if(cmd==="geometry"){
 const kind=args.shift(),v=args.map(int).map(Number);
 if(kind==="wilson4d"&&v.length===4)out=geometryAudit(v,kind);
 else if(kind==="spatial"&&v.length===3)out=geometryAudit(v,kind);
 else if(kind==="auxiliary"&&[4,5].includes(v.length))out=geometryAudit(v.slice(0,3),kind,v[3],v[4]===1);
 else throw Error("geometry arguments");
}else{
 const v=args.map(int);
 if(cmd==="pair"&&[2,3].includes(v.length))out=pairBudget(Q(v[0],v[1]),v[2]??1n);
 else if(cmd==="physical"&&[2,4].includes(v.length)){const b=Q(v[0],v[1]),a=Q(v[2]??1n,v[3]??1n);out=physicalCertificate(b,a);if(!verifyPhysical(b,a,out))throw Error("replay failed");}
 else if(cmd==="endpoint"&&v.length<=1)out=endpointWitness(v[0]??10000n);
 else if(cmd==="chain"&&v.length===3)out=binaryChain(Number(v[0]),Q(v[1],v[2]));
 else if(cmd==="binary"&&v.length===2)out=heatBathObstruction(Q(...v));
 else throw Error("usage: node yang-mills/collective-tensorization-cli.mjs pair B_NUM B_DEN [N] | tensor KIND B_NUM B_DEN | physical B_NUM B_DEN [A_NUM A_DEN] | endpoint [DEN] | geometry KIND L0 L1 L2 [L3_OR_N [OPEN]] | chain N W_NUM W_DEN | binary W_NUM W_DEN");
}
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
