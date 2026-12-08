import {budget} from "./continuum-joint-gaussian-star.mjs";
const args=process.argv.slice(2);
if(args.length!==4||args.some(x=>!/^\d+$/.test(x)))throw Error("BETA_NUM BETA_DEN RAW_GAP_NUM RAW_GAP_DEN");
const v=args.map(BigInt);console.log(JSON.stringify(budget([v[0],v[1]],[v[2],v[3]]),(_,x)=>typeof x==="bigint"?String(x):x,2));
