import {Q} from "./two-plaquettes.mjs";
import {profile,compare,geometryAudit,pairAudit} from "./local-gap-obstruction.mjs";
const [cmd,...args]=process.argv.slice(2),v=args.map(BigInt);let out;
if(cmd==="profile"&&v.length===1)out=profile(v[0]);
else if(cmd==="compare"&&[1,3,4].includes(v.length))out=compare(v[0],v.length===1?Q(1n):Q(v[1],v[2]),v[3]);
else if(cmd==="geometry"&&v.length===1)out=geometryAudit(Number(v[0]));
else if(cmd==="audit"&&!v.length)out={geometry:geometryAudit(4),comparison:compare(1024n),pair:pairAudit()};
else throw Error("profile L | compare L [RHO_NUM RHO_DEN [H]] | geometry L | audit");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));