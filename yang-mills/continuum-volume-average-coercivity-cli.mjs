import {budget,gridAudit,scalarFourierAudit} from "./continuum-volume-average-coercivity.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
let out;if(cmd==="budget"&&args.length===3){const v=args.map(BigInt);out=budget(v[0],[v[1],v[2]])}
else if(cmd==="grid"&&args.length===2)out=gridAudit(...args.map(Number));
else if(cmd==="fourier"&&!args.length)out=scalarFourierAudit();
else throw Error("budget B ELL_NUM ELL_DEN | grid B M | fourier");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
