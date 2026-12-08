import {plaquette} from "./continuum-vacuum-even-loop-insertion.mjs";
const args=process.argv.slice(2);
if(args.length!==9||args.some(x=>!/^\d+$/.test(x)))throw Error("BETA_NUM BETA_DEN AE_NUM AE_DEN ENT_NUM ENT_DEN U_NUM U_DEN M");
const v=args.map(BigInt);console.log(JSON.stringify(plaquette([v[0],v[1]],[v[2],v[3]],[v[4],v[5]],[v[6],v[7]],v[8]),(_,x)=>typeof x==="bigint"?String(x):x,2));
