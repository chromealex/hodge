import {Q} from "./two-plaquettes.mjs";
import {coefficients,uvCertificate,verifyUV,finiteSpectrumBridge,compressionBridge,powerError,requiredOneStepError,hiddenModeExample} from "./uv-bridge.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)};
const v=args.map(int);let out;
if(cmd==="constants"&&v.length===0)out=coefficients();
else if(cmd==="flow"&&[6,7].includes(v.length)){const [p0,q0,p,q,d,e,K=24n]=v,a=Q(p0,q0),b=Q(p,q),D=Q(d,e);out=uvCertificate(a,b,D,Number(K));if(!verifyUV(a,b,D,out))throw Error("replay failed");}
else if(["bridge","compression"].includes(cmd)&&v.length===6){const [p,q,e,f,L,M]=v;out=(cmd==="bridge"?finiteSpectrumBridge:compressionBridge)(Q(p,q),Q(e,f),Q(L,M));}
else if(cmd==="power-error"&&v.length===3)out={powerErrorUpper:powerError(Q(v[0],v[1]),v[2]),oneStepBudgetForSameTarget:requiredOneStepError(v[2],Q(v[0],v[1]))};
else if(cmd==="hidden"&&v.length===1)out=hiddenModeExample(v[0]);
else throw Error("usage: node yang-mills/uv-bridge-cli.mjs constants | flow B0_NUM B0_DEN B_NUM B_DEN D_NUM D_DEN [K] | bridge|compression R_NUM R_DEN ERROR_NUM ERROR_DEN LENGTH_NUM LENGTH_DEN | power-error P Q B | hidden N");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
