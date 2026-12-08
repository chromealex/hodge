import {Q} from "./two-plaquettes.mjs";
import {gapCertificate,verifyGap,scaling,chartBound,homogeneousAudit,momentAudit} from "./constant-modes.mjs";
const [cmd,...args]=process.argv.slice(2),v=args.map(BigInt);let out;
if(cmd==="gap"&&!v.length){out=gapCertificate();if(!verifyGap(out))throw Error("replay")}
else if(cmd==="scale"&&v.length===5)out=scaling(Q(v[0],v[1]),Q(v[2],v[3]),v[4]);
else if(cmd==="chart"&&v.length===2)out=chartBound(Q(...v));
else if(cmd==="homogeneous"&&v.length===1)out=homogeneousAudit(Number(v[0]));
else if(cmd==="moments"&&!v.length)out=momentAudit();
else throw Error("gap | scale KAPPA_NUM KAPPA_DEN LAMBDA_NUM LAMBDA_DEN V | chart R_NUM R_DEN | homogeneous COUNT | moments");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));