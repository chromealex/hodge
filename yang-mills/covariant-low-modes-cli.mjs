import {Q} from "./two-plaquettes.mjs";
import {rankBudget,layout,approximation,lowCapture,smoothStability,averageBudget,verifyAverage,mesoscopic,heatAudit,resolventAudit} from "./covariant-low-modes.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)};let out;
if(cmd==="resolvent"&&[4,5].includes(args.length)){const v=args.slice(0,4).map(int);out=resolventAudit(v.slice(0,3).map(Number),v[3],args[4]??"general")}
else {const v=args.map(int);
 if(cmd==="rank"&&[1,4].includes(v.length))out=rankBudget(v[0],v.length===4?v.slice(1):undefined);
 else if(cmd==="layout"&&v.length===4)out=layout(v.slice(0,3),v[3]);
 else if(cmd==="approx"&&v.length===5)out=approximation(v[0],Q(v[1],v[2]),Q(v[3],v[4]));
 else if(cmd==="capture"&&v.length===3)out=lowCapture(v[0],Q(v[1],v[2]));
 else if(cmd==="stability"&&v.length===3)out=smoothStability(v[0],Q(v[1],v[2]));
 else if(cmd==="average"&&v.length===9){const b=Q(v[0],v[1]),ell=v[2],T=Q(v[3],v[4]),d=Q(v[5],v[6]),t0=Q(v[7],v[8]);out=averageBudget(b,ell,T,d,t0);if(!verifyAverage(b,ell,T,d,t0,out))throw Error("replay failed")}
 else if(cmd==="meso"&&v.length===1)out=mesoscopic(v[0]);
 else if(cmd==="heat"&&[3,4].includes(v.length))out=heatAudit(v.slice(0,3).map(Number),Number(v[3]??3n));
 else throw Error("usage: node yang-mills/covariant-low-modes-cli.mjs rank ELL [L0 L1 L2] | layout L0 L1 L2 ELL | approx ELL K_NUM K_DEN NORM2_NUM NORM2_DEN | capture ELL LAMBDA_NUM LAMBDA_DEN | stability ELL DELTA_NUM DELTA_DEN | average BETA_NUM BETA_DEN ELL T_NUM T_DEN DELTA_NUM DELTA_DEN T0_NUM T0_DEN | meso M | heat L0 L1 L2 [ORDER] | resolvent L0 L1 L2 ELL [general|flat|parallel]");
}
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));