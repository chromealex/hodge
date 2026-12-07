import {Q} from "./two-plaquettes.mjs";
import {localCutoff,requiredCutoff,rankBudget,kineticTrace,verifyKinetic,excitedTrace,requiredPower,verifyTrace,verifyLocal} from "./transfer-trace.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(v.length<6)throw Error("usage: node yang-mills/transfer-trace-cli.mjs cutoff|required-cutoff|trace|required-power P Q L0 L1 L2 N_OR_B_OR_TARGET [N] | kinetic P Q L0 L1 L2 B [N K BITS]");
const beta=Q(v[0],v[1]),s=v.slice(2,5),x=v[5];
if(cmd==="cutoff"&&v.length===6){out=localCutoff(beta,s,x);if(!verifyLocal(beta,s,x,out))throw Error("replay failed");out={cutoff:out,rank:rankBudget(s,x)};}
else if(cmd==="required-cutoff"&&v.length===6)out=requiredCutoff(beta,s,x);
else if(cmd==="trace"&&[6,7].includes(v.length)){const N=v[6]??null;out=excitedTrace(beta,s,x,N);if(!verifyTrace(beta,s,x,N,out))throw Error("replay failed");}
else if(cmd==="required-power"&&v.length===6)out=requiredPower(beta,s,x);
else if(cmd==="kinetic"&&v.length>=6&&v.length<=9){out=kineticTrace(beta,s,Number(x),Number(v[6]??12n),Number(v[7]??32n),Number(v[8]??40n));if(!verifyKinetic(beta,s,Number(x),out))throw Error("replay failed");}
else throw Error("invalid command or argument count");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
