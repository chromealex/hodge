import {budget} from "./continuum-staggered-exclusion.mjs";
const args=process.argv.slice(2);if(args.length<2||args.length>3||args.some(x=>!/^\d+$/.test(x)))throw Error("B BETA_NUM [BETA_DEN]");console.log(JSON.stringify(budget(...args.map(BigInt)),(_,x)=>typeof x==="bigint"?String(x):x,2));
