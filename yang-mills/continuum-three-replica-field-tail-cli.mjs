import {temporal,field,pair} from "./continuum-three-replica-field-tail.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if((cmd==="temporal"||cmd==="field")&&v.length===7)out=(cmd==="temporal"?temporal:field)([v[0],v[1]],[v[2],v[3]],v[4],[v[5],v[6]]);
else if(cmd==="pair"&&v.length===8)out=pair([v[0],v[1]],[v[2],v[3]],[v[4],v[5]],[v[6],v[7]]);
else throw Error("temporal|field BETA_NUM BETA_DEN THRESH_NUM THRESH_DEN M AE_NUM AE_DEN | pair BETA_NUM BETA_DEN DELTA_NUM DELTA_DEN AE_NUM AE_DEN ENT_NUM ENT_DEN");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
