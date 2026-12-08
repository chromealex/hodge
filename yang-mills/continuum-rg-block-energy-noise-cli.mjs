import {budget} from "./continuum-rg-block-energy-noise.mjs";
const args=process.argv.slice(2);
if(args.length!==9||args.some(x=>!/^\d+$/.test(x)))throw Error("BETA_NUM BETA_DEN EVEN_B AE_NUM AE_DEN ENT_NUM ENT_DEN DELTA_NUM DELTA_DEN");
const v=args.map(BigInt);console.log(JSON.stringify(budget([v[0],v[1]],v[2],[v[3],v[4]],[v[5],v[6]],[v[7],v[8]]),(_,x)=>typeof x==="bigint"?String(x):x,2));
