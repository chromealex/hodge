import {coefficients,geometry} from "./winding-tapered-energy-defect.mjs";
const [cmd,L,r,kind="tent"]=process.argv.slice(2);
if(!/^\d+$/.test(L||"")||!/^\d+$/.test(r||""))throw Error("coefficient L R [tent|flat] | geometry L R [tent|flat]");
const out=cmd==="coefficient"?coefficients(BigInt(L),BigInt(r),kind):cmd==="geometry"?geometry(Number(L),Number(r),kind):null;
if(!out)throw Error("unknown command");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
