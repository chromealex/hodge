import {budget} from "./continuum-rg-abelian-critical-classification.mjs";
const args=process.argv.slice(2);
if(args.length!==3||args.some(x=>!/^\d+$/.test(x)))throw Error("LX LY LZ");
console.log(JSON.stringify(budget(args.map(BigInt)),(_,x)=>typeof x==="bigint"?String(x):x,2));
