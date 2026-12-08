import {Q} from "./two-plaquettes.mjs";
import {geometry,upperCrossing,bracket,pairAudit} from "./quantitative-twist-bracket.mjs";
const [cmd,...args]=process.argv.slice(2),v=args.map(BigInt);let out;
if(cmd==="geometry"&&v.length===1)out=geometry(v[0]);
else if(cmd==="upper"&&v.length===3)out=upperCrossing(v[0],Q(v[1],v[2]));
else if(cmd==="bracket"&&v.length===3)out=bracket(v[0],Q(v[1],v[2]));
else if(cmd==="audit"&&!v.length)out=pairAudit();
else throw Error("geometry L | upper|bracket L ETA_NUM ETA_DEN | audit");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));