import {budget} from "./continuum-rg-late-saddle-avoidance.mjs";
const args=process.argv.slice(2);
if(args.length!==12||args.some(x=>!/^\d+$/.test(x)))throw Error("B LX LY LZ BETA_NUM BETA_DEN R_NUM R_DEN DELAY_NUM DELAY_DEN T_NUM T_DEN");
const v=args.map(BigInt);console.log(JSON.stringify(budget(v[0],v.slice(1,4),[v[4],v[5]],[v[6],v[7]],[v[8],v[9]],[v[10],v[11]]),(_,x)=>typeof x==="bigint"?String(x):x,2));
