import {budget,gapBudget} from "./continuum-radial-band-coercivity.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;if(cmd==="band"&&v.length===5)out=budget([v[0],v[1]],v[2],[v[3],v[4]]);else if(cmd==="gap"&&v.length===3)out=gapBudget([v[0],v[1]],v[2]);else throw Error("band BETA_NUM BETA_DEN M R_NUM R_DEN | gap BETA_NUM BETA_DEN M");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
