import {Q} from "./two-plaquettes.mjs";
import {oneLinkBound} from "./local-polynomial-energy.mjs";
import {probability} from "./exceptional-pair-energy.mjs";
import {relativeBudget,spatialBudget} from "./local-heatbath-propagation.mjs";
const [cmd,...args]=process.argv.slice(2);
if(args.some(s=>!/^\d+$/.test(s)))throw Error("nonnegative integer args");
const v=args.map(BigInt);let out;
if(cmd==="spatial"&&v.length===4)out=spatialBudget(v[0],Q(v[1],v[2]),v[3]);
else if(cmd==="relative"&&v.length===12){const beta=Q(v[0],v[1]),delta=Q(v[2],v[3]),shape=v.slice(4,8),d=Number(v[8]),s=v[9],t=Q(v[10],v[11]);const a=probability(beta,delta,shape);out={beta,delta,shape,d,decayBits:a.decayBits,...relativeBudget(oneLinkBound(beta,d).kappa,a.badPairProbabilityUpper,s,t)}}
else throw Error("spatial S T_NUM T_DEN R | relative BETA_NUM BETA_DEN DELTA_NUM DELTA_DEN L0 L1 L2 T DEGREE SUPPORT TIME_NUM TIME_DEN");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
