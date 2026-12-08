import {budget} from "./continuum-gaussian-transfer-channel.mjs";
const args=process.argv.slice(2);
if(args.length!==10||args.some(x=>!/^\d+$/.test(x)))throw Error("BETA_NUM BETA_DEN C_NUM C_DEN A_NUM A_DEN E_NUM E_DEN DEFECT_NUM DEFECT_DEN");
const v=args.map(BigInt);console.log(JSON.stringify(budget([v[0],v[1]],[v[2],v[3]],[v[4],v[5]],[v[6],v[7]],[v[8],v[9]]),(_,x)=>typeof x==="bigint"?String(x):x,2));
