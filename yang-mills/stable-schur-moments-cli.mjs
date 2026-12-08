import {Q} from "./two-plaquettes.mjs";
import {budget,plan,gapFromH,audit} from "./stable-schur-moments.mjs";
const [cmd,...args]=process.argv.slice(2),v=args.map(BigInt);let out;
if(cmd==="budget"&&v.length===7)out=budget(Q(v[0],v[1]),Number(v[2]),Q(v[3],v[4]),Q(v[5],v[6]));
else if(cmd==="plan"&&v.length===2)out=plan(...v);
else if(cmd==="gap"&&v.length===10)out=gapFromH(...Array.from({length:5},(_,i)=>Q(v[2*i],v[2*i+1])));
else if(cmd==="audit"&&(v.length===0||v.length===3))out=v.length?audit(Q(v[0],v[1]),Number(v[2])):audit(Q(1n,2n),16);
else throw Error("budget R_NUM R_DEN N EPS_NUM EPS_DEN C_NUM C_DEN | plan K J | gap Z H E C A (five rational pairs) | audit [R_NUM R_DEN N]");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));