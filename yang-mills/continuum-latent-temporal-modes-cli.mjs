import {band} from "./continuum-latent-temporal-modes.mjs";
const [kind,...args]=process.argv.slice(2);
if(!["cyclic","open"].includes(kind)||args.length!==6||args.some(x=>!/^\d+$/.test(x)))throw Error("cyclic|open BETA_NUM BETA_DEN M N AE_NUM AE_DEN");
const v=args.map(BigInt);console.log(JSON.stringify(band([v[0],v[1]],v[2],v[3],kind,[v[4],v[5]]),(_,x)=>typeof x==="bigint"?String(x):x,2));
