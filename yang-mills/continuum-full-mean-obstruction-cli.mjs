import {budget,cancelMoments} from "./continuum-full-mean-obstruction.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="budget"&&(v.length===4||v.length===6))out=budget(v[0],v[1],[v[2],v[3]],v.length===6?[v[4],v[5]]:undefined);
else throw Error("budget B M_Z K_NUM K_DEN [ELL_NUM ELL_DEN]");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
