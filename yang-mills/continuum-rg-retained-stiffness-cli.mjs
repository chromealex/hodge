import {budget} from "./continuum-rg-retained-stiffness.mjs";
const args=process.argv.slice(2);
if(args.length!==3||args.some(x=>!/^\d+$/.test(x)))throw Error("BETA_NUM BETA_DEN B");
const v=args.map(BigInt);console.log(JSON.stringify(budget([v[0],v[1]],v[2]),(_,x)=>typeof x==="bigint"?String(x):x,2));
