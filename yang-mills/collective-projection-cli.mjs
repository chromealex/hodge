import {Q} from "./two-plaquettes.mjs";
import {windowCertificate,verifyWindow,residualCertificate,uvWindow,verifyUV,packingGeometry,colorAudit,binaryCollectiveAudit,projectionObstruction} from "./collective-projection.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(cmd==="window"&&[3,5].includes(v.length)){const b=Q(v[0],v[1]),m=v[2],r=Q(v[3]??1n,v[4]??2n);out=windowCertificate(b,m,r);if(!verifyWindow(b,m,r,out))throw Error("replay failed");}
else if(cmd==="residual"&&[7,9].includes(v.length))out=residualCertificate(Q(v[0],v[1]),v[2],Q(v[3],v[4]),Q(v[5],v[6]),Q(v[7]??1n,v[8]??2n));
else if(cmd==="uv"&&[8,10,12].includes(v.length)){const b0=Q(v[0],v[1]),b=Q(v[2],v[3]),D=Q(v[4],v[5]),E=Q(v[6],v[7]),r=Q(v[8]??1n,v[9]??2n),a0=Q(v[10]??1n,v[11]??1n);out=uvWindow(b0,b,D,E,r,a0);if(!verifyUV(b0,b,D,E,r,a0,out))throw Error("replay failed");}
else if(cmd==="packing"&&v.length===3)out=packingGeometry(v);
else if(cmd==="colors"&&v.length===3)out=colorAudit(v.map(Number));
else if(cmd==="binary"&&v.length===3)out=binaryCollectiveAudit(Number(v[0]),Q(v[1],v[2]));
else if(cmd==="obstruction"&&v.length===2)out=projectionObstruction(Q(...v));
else throw Error("usage: node yang-mills/collective-projection-cli.mjs window B_NUM B_DEN M [R_NUM R_DEN] | residual B_NUM B_DEN M A_NUM A_DEN E_NUM E_DEN [R_NUM R_DEN] | uv B0_NUM B0_DEN B_NUM B_DEN D_NUM D_DEN E_NUM E_DEN [R_NUM R_DEN [A0_NUM A0_DEN]] | packing L0 L1 L2 | colors L0 L1 L2 | binary N W_NUM W_DEN | obstruction R_NUM R_DEN");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
