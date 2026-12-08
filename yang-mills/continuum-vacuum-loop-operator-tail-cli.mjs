import {budget,recommended} from "./continuum-vacuum-loop-operator-tail.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="recommended"&&v.length===6)out=recommended([v[0],v[1]],v[2],[v[3],v[4]],v[5]);
else if(cmd==="budget"&&v.length===7)out=budget([v[0],v[1]],v[2],v[3],[v[4],v[5]],v[6]);
else throw Error("recommended BETA_NUM BETA_DEN M R_NUM R_DEN STEPS | budget BETA_NUM BETA_DEN M N R_NUM R_DEN STEPS");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
