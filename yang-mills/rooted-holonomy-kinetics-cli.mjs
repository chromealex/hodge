import {metrics,geometry,haarMomentAudit} from "./rooted-holonomy-kinetics.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(s=>!/^\d+$/.test(s)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="metrics"&&v.length===7)out=metrics(v.slice(0,3),[v[3],v[4]],[v[5],v[6]]);
else if(cmd==="geometry"&&v.length===3)out=geometry(v.map(Number));
else if(cmd==="moments"&&!v.length)out=haarMomentAudit();
else throw Error("metrics L0 L1 L2 KAPPA_NUM KAPPA_DEN LAMBDA_NUM LAMBDA_DEN | geometry L0 L1 L2 | moments");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
