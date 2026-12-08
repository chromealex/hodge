import {budget} from "./continuum-rg-holonomy-stabilized-flux.mjs";
const args=process.argv.slice(2);
if(args.length!==6)throw Error("LX LY LZ NONZERO_XY_FLUX ALPHA_OVER_PI_NUM DEN");
if(args.some((x,i)=>!(i===3||i===4?/^-?\d+$/.test(x):/^\d+$/.test(x))))throw Error("integer arguments");
const v=args.map(BigInt);console.log(JSON.stringify(budget(v.slice(0,3),v[3],[v[4],v[5]]),(_,x)=>typeof x==="bigint"?String(x):x,2));
