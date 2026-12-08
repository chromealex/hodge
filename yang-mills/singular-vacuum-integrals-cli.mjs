import {Q} from "./two-plaquettes.mjs";
import {quarticBudget,powers,dyadicAudit,pivotAudit} from "./singular-vacuum-integrals.mjs";
const [cmd,...args]=process.argv.slice(2),v=args.map(BigInt);let out;
if(cmd==="quartic"&&v.length===2)out=quarticBudget(Q(...v));
else if(cmd==="powers"&&v.length===4)out=powers(v);
else if(cmd==="dyadic"&&v.length===1)out=dyadicAudit(Number(v[0]));
else if(cmd==="audit"&&!v.length)out={pivot:pivotAudit(Q(1n),[[Q(1n,2n),Q(1n,4n),Q(0n)],[Q(-1n,2n),Q(0n),Q(1n,4n)],[Q(0n),Q(0n),Q(0n)]]),dyadic:dyadicAudit(8)};
else throw Error("quartic BETA_NUM BETA_DEN | powers L0 L1 L2 T | dyadic N | audit");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));