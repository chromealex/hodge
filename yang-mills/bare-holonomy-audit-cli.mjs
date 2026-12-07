import {Q} from "./two-plaquettes.mjs";
import {pathBudget,verifyPath,requiredBlock,visibility,verifyVisibility,uvAudit,verifyUV,geometryAudit} from "./bare-holonomy-audit.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)};let out;
if(cmd==="need"){const kind=args.shift(),v=args.map(int);if(v.length!==4)throw Error("need KIND BETA_NUM BETA_DEN M TARGET");out=requiredBlock(Q(v[0],v[1]),v[2],v[3],kind)}
else{const v=args.map(int);
 if(cmd==="path"&&v.length===4){const b=Q(v[0],v[1]);out=pathBudget(b,v[2],v[3]);if(!verifyPath(b,v[2],v[3],out))throw Error("replay failed")}
 else if(cmd==="visibility"&&v.length===9){const b=Q(v[0],v[1]),a=Q(v[4],v[5]),E=Q(v[6],v[7]);out=visibility(b,v[2],v[3],a,E,v[8]);if(!verifyVisibility(b,v[2],v[3],a,E,v[8],out))throw Error("replay failed")}
 else if(cmd==="uv"&&v.length===8){const b0=Q(v[0],v[1]),b=Q(v[2],v[3]),D=Q(v[4],v[5]);out=uvAudit(b0,b,D,v[6],v[7]);if(!verifyUV(b0,b,D,v[6],v[7],out))throw Error("replay failed")}
 else if(cmd==="geometry"&&[4,5].includes(v.length))out=geometryAudit(v.slice(1).map(Number),Number(v[0]));
 else throw Error("usage: node yang-mills/bare-holonomy-audit-cli.mjs path BETA_NUM BETA_DEN B M | need KIND BETA_NUM BETA_DEN M TARGET | visibility BETA_NUM BETA_DEN B M A_NUM A_DEN E_NUM E_DEN TIME_POWER | uv B0_NUM B0_DEN B_NUM B_DEN D_NUM D_DEN M TARGET | geometry B L0 L1 L2 [L3]");
}
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));