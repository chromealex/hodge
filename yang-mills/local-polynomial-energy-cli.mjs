import {Q} from "./two-plaquettes.mjs";
import {probability} from "./exceptional-pair-energy.mjs";
import {relativeEnergyBound} from "./local-polynomial-energy.mjs";
const args=process.argv.slice(2);
if(args.length!==10||args.some(s=>!/^\d+$/.test(s)))throw Error("BETA_NUM BETA_DEN DELTA_NUM DELTA_DEN L0 L1 L2 T DEGREE NEIGHBORS");
const v=args.map(BigInt),beta=Q(v[0],v[1]),delta=Q(v[2],v[3]),tail=probability(beta,delta,v.slice(4,8));
const result=relativeEnergyBound(beta,Number(v[8]),Number(v[9]),tail.badPairProbabilityUpper);
console.log(JSON.stringify({delta,shape:v.slice(4,8),decayBits:tail.decayBits,...result},(_,x)=>typeof x==="bigint"?String(x):x,2));
