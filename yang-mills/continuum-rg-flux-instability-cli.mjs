import {budget} from "./continuum-rg-flux-instability.mjs";
const args=process.argv.slice(2);
if(args.length!==3||args.some(x=>!/^\d+$/.test(x)))throw Error("EVEN_B C_NUM C_DEN");
const v=args.map(BigInt);console.log(JSON.stringify(budget(v[0],[v[1],v[2]]),(_,x)=>typeof x==="bigint"?String(x):x,2));
