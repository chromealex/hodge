import {budget} from "./continuum-central-loop-detection.mjs";
const args=process.argv.slice(2);
if(args.length!==6||args.some(x=>!/^\d+$/.test(x)))throw Error("BETA_NUM BETA_DEN V B Q_NUM Q_DEN");
const v=args.map(BigInt);console.log(JSON.stringify(budget([v[0],v[1]],v[2],v[3],[v[4],v[5]]),(_,x)=>typeof x==="bigint"?String(x):x,2));
