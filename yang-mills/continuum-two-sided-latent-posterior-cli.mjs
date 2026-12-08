import {budget} from "./continuum-two-sided-latent-posterior.mjs";
const args=process.argv.slice(2);
if(args.length!==2||args.some(x=>!/^\d+$/.test(x)))throw Error("R_NUM R_DEN");
console.log(JSON.stringify(budget(args.map(BigInt)),(_,x)=>typeof x==="bigint"?String(x):x,2));
