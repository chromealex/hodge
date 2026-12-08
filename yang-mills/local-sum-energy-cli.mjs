import {Q} from "./two-plaquettes.mjs";
import {oneLinkBound} from "./local-polynomial-energy.mjs";
import {probability} from "./exceptional-pair-energy.mjs";
import {budget} from "./local-sum-energy.mjs";
const args=process.argv.slice(2);
if(args.length!==13||args.some(s=>!/^\d+$/.test(s)))throw Error("BETA_NUM BETA_DEN DELTA_NUM DELTA_DEN L0 L1 L2 T DEGREE SUPPORT RADIUS TIME_NUM TIME_DEN");
const v=args.map(BigInt),beta=Q(v[0],v[1]),delta=Q(v[2],v[3]),shape=v.slice(4,8),d=Number(v[8]),p=probability(beta,delta,shape);
console.log(JSON.stringify({beta,delta,shape,d,decayBits:p.decayBits,...budget(oneLinkBound(beta,d).kappa,p.badPairProbabilityUpper,v[9],v[10],Q(v[11],v[12]))},(_,x)=>typeof x==="bigint"?String(x):x,2));
