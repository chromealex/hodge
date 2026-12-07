import {Q} from "./two-plaquettes.mjs";
import {openCertificate,verifyOpen,hessianCertificate,verifyHessian,gaussianCertificate,verifyGaussian,incidenceAudit,hessianDiagnostic} from "./fluctuations.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)};
const v=args.map(int);let out;
if(cmd==="open"&&[4,5,6].includes(v.length)){const shape=v.slice(0,4),K=Number(v[4]??16n),bits=Number(v[5]??64n);out=openCertificate(shape,K,bits);if(!verifyOpen(shape,out))throw Error("replay failed");}
else if(cmd==="hessian"&&[6,7,8].includes(v.length)){const t=Q(v[0],v[1]),shape=v.slice(2,6);out=hessianCertificate(shape,t,Number(v[6]??16n),Number(v[7]??64n));if(!verifyHessian(shape,t,out))throw Error("replay failed");}
else if(cmd==="gaussian"&&[5,6,7].includes(v.length)){const a=Q(v[0],v[1]),shape=v.slice(2,5);out=gaussianCertificate(shape,a,Number(v[5]??16n),Number(v[6]??64n));if(!verifyGaussian(shape,a,out))throw Error("replay failed");}
else if(cmd==="audit"&&v.length===4)out=incidenceAudit(v.map(Number));
else throw Error("usage: node yang-mills/fluctuations-cli.mjs open L0 L1 L2 L3 [K BITS] | hessian T_NUM T_DEN L0 L1 L2 L3 [K BITS] | gaussian A_NUM A_DEN L0 L1 L2 [K BITS] | audit L0 L1 L2 L3");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
