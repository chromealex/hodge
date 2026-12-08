import {dimension,witness} from "./continuum-horizontal-completeness.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;if(cmd==="dimension"&&v.length===1)out=dimension(v[0]);else if(cmd==="witness"&&v.length===4)out=witness(v[0],v[1],[v[2],v[3]]);else throw Error("dimension V | witness L A R_NUM R_DEN");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
