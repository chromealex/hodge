import {budget} from "./continuum-rg-localized-flux-instability.mjs";
const args=process.argv.slice(2);
if(args.length!==4||args.some((x,i)=>!(i===3?/^-?\d+$/:/^\d+$/).test(x)))throw Error("LX LY LZ NONZERO_XY_FLUX_INTEGER");
const v=args.map(BigInt);console.log(JSON.stringify(budget(v.slice(0,3),v[3]),(_,x)=>typeof x==="bigint"?String(x):x,2));
