import {Q} from "./two-plaquettes.mjs";
import {coefficients,dispersion,verifyDispersion,localTail,verifyLocal,symbol,geometryAudit,pairHaar,selfHaar} from "./plaquette-dispersion.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^-?\d+$/.test(s))throw Error("integer expected");return BigInt(s)};let out;
if(cmd==="pair"&&args.length===1)out=args[0]==="self"?selfHaar():pairHaar(args[0]);
else {const v=args.map(int);
 if(cmd==="coefficients"&&!v.length)out=coefficients();
 else if(cmd==="band"&&[4,7].includes(v.length)){const k=Q(v[0],v[1]),l=Q(v[2],v[3]),s=v.length===7?v.slice(4):[6n,6n,6n];out=dispersion(k,l,s);if(!verifyDispersion(k,l,s,out))throw Error("replay failed")}
 else if(cmd==="tail"&&[3,6].includes(v.length)){const t=Q(v[0],v[1]),s=v.length===6?v.slice(3):[6n,6n,6n];out=localTail(t,s,Number(v[2]));if(!verifyLocal(t,s,out))throw Error("replay failed")}
 else if(cmd==="symbol"&&v.length===6)out=symbol([Q(v[0],v[1]),Q(v[2],v[3]),Q(v[4],v[5])]);
 else if(cmd==="geometry"&&v.length===3)out=geometryAudit(v.map(Number));
 else throw Error("usage: node yang-mills/plaquette-dispersion-cli.mjs coefficients | band K_NUM K_DEN LAMBDA_NUM LAMBDA_DEN [L0 L1 L2] | tail T_NUM T_DEN RANGE [L0 L1 L2] | symbol C0_NUM C0_DEN C1_NUM C1_DEN C2_NUM C2_DEN | geometry L0 L1 L2 | pair self|adjacent|disjoint");
}
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));