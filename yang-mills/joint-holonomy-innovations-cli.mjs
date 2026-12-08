import {Q} from "./two-plaquettes.mjs";
import {budget,parallel,geometry} from "./joint-holonomy-innovations.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(s=>!/^\d+$/.test(s)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="geometry"&&v.length===4)out=geometry(v.slice(0,3).map(Number),Number(v[3]));
else if(cmd==="parallel"&&v.length===8)out=parallel(Q(v[0],v[1]),v.slice(2,5),Number(v[5]),Q(v[6],v[7]));
else if(cmd==="groups"&&v.length>=6&&v.length%2===0){const groups=[];for(let i=4;i<v.length;i+=2)groups.push(v.slice(i,i+2));out=budget(Q(v[0],v[1]),groups,Q(v[2],v[3]))}
else throw Error("geometry L0 L1 L2 AXIS | parallel BETA_NUM BETA_DEN L0 L1 L2 AXIS R_NUM R_DEN | groups BETA_NUM BETA_DEN R_NUM R_DEN M1 COUNT1 [M2 COUNT2 ...]");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
