import {finiteBudget,flatWitness} from "./continuum-coherent-holonomy-exchange.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
let out;if(cmd==="budget"&&args.length===4){const v=args.map(BigInt);out=finiteBudget(v[0],v[1],[v[2],v[3]])}else if(cmd==="flat"&&args.length===3)out=flatWitness(...args.map(BigInt));else throw Error("budget N R THETA_NUM THETA_DEN | flat A BETA_NUM BETA_DEN");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
