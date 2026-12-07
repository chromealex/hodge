import {Q} from "./two-plaquettes.mjs";
import {vacuumCertificate,verifyVacuum,seriesBudget,verifySeries,blockingBudget,verifyBlocking,skeletonAudit,lowDegreeAudit,plaquetteDiagnostic} from "./vacuum-renormalization.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)};let out;
if(cmd==="pair"&&args.length===1)out=plaquetteDiagnostic(args[0]);
else {const v=args.map(int);
 if(["vacuum","series","block"].includes(cmd)&&v.length===(cmd==="series"?5:4)){const k=Q(v[0],v[1]),l=Q(v[2],v[3]);out=cmd==="vacuum"?vacuumCertificate(k,l):cmd==="series"?seriesBudget(k,l,Number(v[4])):blockingBudget(k,l);if(!(cmd==="vacuum"?verifyVacuum(k,l,out):cmd==="series"?verifySeries(k,l,out):verifyBlocking(k,l,out)))throw Error("replay failed")}
 else if(["skeleton","degrees"].includes(cmd)&&v.length===3)out=(cmd==="skeleton"?skeletonAudit:lowDegreeAudit)(v.map(Number));
 else throw Error("usage: node yang-mills/vacuum-renormalization-cli.mjs vacuum|block K_NUM K_DEN LAMBDA_NUM LAMBDA_DEN | series K_NUM K_DEN LAMBDA_NUM LAMBDA_DEN ORDER | skeleton|degrees L0 L1 L2 | pair self|adjacent|disjoint");
}
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
