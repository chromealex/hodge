import {budget} from "./continuum-collective-shift-response.mjs";
const args=process.argv.slice(2);
if((args.length!==11&&args.length!==13)||args.some(x=>!/^\d+$/.test(x)))throw Error("N T J BETA_NUM BETA_DEN A_NUM A_DEN E_NUM E_DEN LAMBDA_NUM LAMBDA_DEN [WEIGHT_NUM WEIGHT_DEN]");
const v=args.map(BigInt);console.log(JSON.stringify(budget(v[0],v[1],v[2],[v[3],v[4]],[v[5],v[6]],[v[7],v[8]],[v[9],v[10]],v.length===13?[v[11],v[12]]:undefined),(_,x)=>typeof x==="bigint"?String(x):x,2));
