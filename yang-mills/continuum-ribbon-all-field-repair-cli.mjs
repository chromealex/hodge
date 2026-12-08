import {ribbon,cluster,rooted} from "./continuum-ribbon-all-field-repair.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(x=>!/^\d+$/.test(x)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="ribbon"&&v.length===2)out=ribbon(v);
else if((cmd==="cluster"||cmd==="rooted")&&v.length===7)out=(cmd==="cluster"?cluster:rooted)([v[0],v[1]],v[2],[v[3],v[4]],[v[5],v[6]]);
else throw Error("ribbon BETA_NUM BETA_DEN | cluster|rooted BETA_NUM BETA_DEN M AE_NUM AE_DEN ENT_NUM ENT_DEN");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
