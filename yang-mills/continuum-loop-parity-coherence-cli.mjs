import {budget} from "./continuum-loop-parity-coherence.mjs";
const args=process.argv.slice(2);
if(args.length!==7||args.some(x=>!/^\d+$/.test(x)))throw Error("BETA_NUM BETA_DEN CYCLE_LENGTH Q_NUM Q_DEN DELTA2_NUM DELTA2_DEN");
const v=args.map(BigInt);console.log(JSON.stringify(budget([v[0],v[1]],v[2],[v[3],v[4]],[v[5],v[6]]),(_,x)=>typeof x==="bigint"?String(x):x,2));
