import {Q} from "./two-plaquettes.mjs";
import {transferError,frameBudget,parityAudit} from "./curvature-observables.mjs";
const [cmd,...args]=process.argv.slice(2),v=args.map(BigInt);let out;
if(cmd==="error"&&v.length===4)out=transferError(Q(v[0],v[1]),Q(v[2],v[3]));
else if(cmd==="coverage"&&v.length===6)out=frameBudget(Q(v[0],v[1]),Q(v[2],v[3]),Q(v[4],v[5]));
else if(cmd==="parity"&&!v.length)out=parityAudit();
else throw Error("error E_NUM E_DEN M_NUM M_DEN | coverage C_NUM C_DEN R_NUM R_DEN Q_NUM Q_DEN | parity");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));