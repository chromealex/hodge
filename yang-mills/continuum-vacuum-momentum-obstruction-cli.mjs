import {budget} from "./continuum-vacuum-momentum-obstruction.mjs";
const args=process.argv.slice(2);
if((args.length!==6&&args.length!==8)||args.some(x=>!/^\d+$/.test(x)))throw Error("N BETA_NUM BETA_DEN K DEFECT_NUM DEFECT_DEN [EPS_NUM EPS_DEN]");
const v=args.map(BigInt);console.log(JSON.stringify(budget(v[0],[v[1],v[2]],v[3],[v[4],v[5]],v.length===8?[v[6],v[7]]:undefined),(_,x)=>typeof x==="bigint"?String(x):x,2));
