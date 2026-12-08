import {budget,witness} from "./continuum-temporal-domain-deficiency.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;if(cmd==="budget"&&v.length===6)out=budget([v[0],v[1]],[v[2],v[3]],v[4],v[5]);else if(cmd==="witness"&&v.length===2)out=witness(...v);else throw Error("budget BETA_NUM BETA_DEN DELTA_NUM DELTA_DEN M ROOTS | witness L A");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
