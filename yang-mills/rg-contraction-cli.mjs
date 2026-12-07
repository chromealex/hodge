import {Q} from "./two-plaquettes.mjs";
import {parameters,wilsonNorm,certificate,verify,schedule,verifySchedule} from "./rg-contraction.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)};
let result;
if(cmd==="constants"&&!args.length)result=parameters();
else if(["norm","wilson"].includes(cmd)&&args.length===2){const [p,q]=args.map(int),rho=cmd==="wilson"?wilsonNorm(Q(p,q)):Q(p,q);result=certificate(rho);if(!verify(rho,result))throw Error("certificate replay failed");}
else if(["schedule","wilson-schedule"].includes(cmd)&&args.length>=4){const [p,q,k,...cutoffs]=args.map(int),rho=cmd==="wilson-schedule"?wilsonNorm(Q(p,q)):Q(p,q);result=schedule(rho,cutoffs.map(Number),Number(k));if(result.certified&&!verifySchedule(rho,result))throw Error("schedule replay failed");}
else throw Error("usage: node yang-mills/rg-contraction-cli.mjs constants | norm|wilson P Q | schedule|wilson-schedule P Q SUPPORT CUTOFF...");
console.log(JSON.stringify(result,(_,v)=>typeof v==="bigint"?String(v):v,2));
