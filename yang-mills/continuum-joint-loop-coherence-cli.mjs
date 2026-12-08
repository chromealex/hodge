import {budget,witness} from "./continuum-joint-loop-coherence.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="band"&&v.length===7)out=budget([v[0],v[1]],v[2],[v[3],v[4]],[v[5],v[6]]);
else if(cmd==="witness"&&v.length===1)out=witness(v[0]);
else throw Error("band BETA_NUM BETA_DEN M AE_NUM AE_DEN ENT_NUM ENT_DEN | witness EVEN_L");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
