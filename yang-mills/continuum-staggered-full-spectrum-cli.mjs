import {spectralBudget} from "./continuum-staggered-full-spectrum.mjs";
const args=process.argv.slice(2);
if(args.length!==5||args.some(x=>!/^\d+$/.test(x)))throw Error("K A_NUM A_DEN E_NUM E_DEN");
const v=args.map(BigInt);console.log(JSON.stringify(spectralBudget(v[0],[v[1],v[2]],[v[3],v[4]]),(_,x)=>typeof x==="bigint"?String(x):x,2));
