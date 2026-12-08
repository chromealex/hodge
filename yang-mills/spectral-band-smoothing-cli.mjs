import {plan} from "./spectral-band-smoothing.mjs";
const args=process.argv.slice(2);
if(args.length!==6||args.some(s=>!/^\d+$/.test(s)))throw Error("N BETA_NUM BETA_DEN BAND_UPPER_NUM BAND_UPPER_DEN ENERGY_ERROR_BITS");
console.log(JSON.stringify(plan(...args.map(BigInt)),(_,x)=>typeof x==="bigint"?String(x):x,2));
