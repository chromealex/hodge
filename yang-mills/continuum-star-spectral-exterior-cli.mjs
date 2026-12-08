import {budget} from "./continuum-star-spectral-exterior.mjs";
const args=process.argv.slice(2);
if(args.length!==10||args.some(x=>!/^\d+$/.test(x)))throw Error("BETA_NUM BETA_DEN ENT_NUM ENT_DEN B0_NUM B0_DEN M H AE_NUM AE_DEN");
const v=args.map(BigInt);console.log(JSON.stringify(budget([v[0],v[1]],[v[2],v[3]],[v[4],v[5]],v[6],v[7],[v[8],v[9]]),(_,x)=>typeof x==="bigint"?String(x):x,2));
