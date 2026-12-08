import {budget} from "./continuum-nested-stepped-skeleton.mjs";
const args=process.argv.slice(2);
if(args.length!==5||args.some(x=>!/^\d+$/.test(x)))throw Error("EVEN_B_BASE B_COARSE K AE_NUM AE_DEN");
const v=args.map(BigInt);console.log(JSON.stringify(budget(v[0],v[1],v[2],[v[3],v[4]]),(_,x)=>typeof x==="bigint"?String(x):x,2));
