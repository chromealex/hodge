import {Q} from "./two-plaquettes.mjs";
import {gaugeCertificate,jacobianCertificate,periodicEntry,axialEntry,verifyGauge,verifyJacobian,verifyEntry} from "./gauge-chart.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(["gauge","jacobian","axial"].includes(cmd)&&v.length===6){const t=Q(v[0],v[1]),shape=v.slice(2);out=cmd==="gauge"?gaugeCertificate(shape,t):cmd==="jacobian"?jacobianCertificate(shape,t):axialEntry(shape,t);if(cmd==="gauge"&&!verifyGauge(shape,t,out)||cmd==="jacobian"&&!verifyJacobian(shape,t,out))throw Error("replay failed");}
else if(cmd==="entry"&&[12,13].includes(v.length)){const beta=Q(v[0],v[1]),delta=Q(v[2],v[3]),torus=v.slice(4,8),block=v.slice(8,12),K=Number(v[12]??24n);out=periodicEntry(beta,torus,block,delta,K);if(!verifyEntry(beta,torus,block,delta,out))throw Error("replay failed");}
else throw Error("usage: node yang-mills/gauge-chart-cli.mjs gauge|jacobian|axial P Q B0 B1 B2 B3 | entry BETA_NUM BETA_DEN DELTA_NUM DELTA_DEN L0 L1 L2 L3 B0 B1 B2 B3 [K]");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
