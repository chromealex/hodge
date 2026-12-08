import {Q} from "./two-plaquettes.mjs";
import {twistCost,flatKernelBudget,verify,rotor,fluctuation,flatAudit,twistAudit} from "./flat-holonomy.mjs";
const [cmd,...args]=process.argv.slice(2);let out;
if(cmd==="fluctuation"&&args.length===6){out=fluctuation(args.slice(0,3).map(Number),args.slice(3).map(Number));delete out.modes}
else if(cmd==="flat"&&args.length===6)out=flatAudit(args.slice(0,3).map(Number),args.slice(3).map(Number));
else{const v=args.map(BigInt);if(cmd==="twist"&&v.length===4)out=twistCost(v.slice(0,3),Number(v[3]));else if(cmd==="twist-audit"&&v.length===4)out=twistAudit(v.slice(0,3).map(Number),Number(v[3]));else if(cmd==="kernel"&&v.length===6){const b=Q(v[0],v[1]),s=v.slice(2,5),m=Number(v[5]);out=flatKernelBudget(b,s,m);if(!verify(b,s,m,out))throw Error("replay")}else if(cmd==="rotor"&&v.length===6)out=rotor(v.slice(0,3),Q(v[3],v[4]),Number(v[5]));else throw Error("twist|twist-audit L0 L1 L2 MASK | kernel BETA_NUM BETA_DEN L0 L1 L2 MASK | rotor L0 L1 L2 KAPPA_NUM KAPPA_DEN MASK | flat|fluctuation L0 L1 L2 THETA0 THETA1 THETA2");}
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));