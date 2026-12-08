import {Q} from "./two-plaquettes.mjs";
import {plan,strong,polynomialMeanBudget,binaryAudit} from "./twist-scale-setting.mjs";
const [cmd,...args]=process.argv.slice(2),v=args.map(BigInt);let out;
if(cmd==="plan"&&v.length===6)out=plan(Q(v[0],v[1]),v[2],v[3],Q(v[4],v[5]));
else if(cmd==="strong"&&v.length===3)out=strong(Q(v[0],v[1]),v[2]);
else if(cmd==="poly"&&v.length===5)out=polynomialMeanBudget(Q(v[0],v[1]),v[2],v[3],v[4]);
else if(cmd==="audit"&&!v.length)out=binaryAudit();
else throw Error("plan BETA_NUM BETA_DEN L TWIST EPS_NUM EPS_DEN | strong BETA_NUM BETA_DEN L | poly BETA_NUM BETA_DEN L TWIST J | audit");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));