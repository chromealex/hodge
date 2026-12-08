import {constants,budget,convolutionAudit} from "./winding-mixed-layer-recovery.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(s=>!/^\d+$/.test(s)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="budget"&&v.length===9)out=budget(v[0],[v[1],v[2]],[v[3],v[4]],[v[5],v[6]],[v[7],v[8]]);
else if(cmd==="constants"&&!v.length)out=constants();
else if(cmd==="convolution"&&v.length===2)out=convolutionAudit(Number(v[0]),Number(v[1]));
else throw Error("budget L T_NUM T_DEN SQRT_NUM SQRT_DEN S2_NUM S2_DEN KAPPA_NUM KAPPA_DEN | constants | convolution L R");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
