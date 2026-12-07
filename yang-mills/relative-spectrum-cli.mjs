import {Q} from "./two-plaquettes.mjs";
import {fiberCertificate,verifyFiber,bandCertificate,uvBand,verifyUV,relativeBridge,verifyBridge,memoryBudget,oddsAudit} from "./relative-spectrum.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(cmd==="fiber"&&v.length===3){const b=Q(v[0],v[1]),m=v[2];out=fiberCertificate(b,m);if(!verifyFiber(b,m,out))throw Error("replay failed");}
else if(cmd==="band"&&v.length===7)out=bandCertificate(Q(v[0],v[1]),v[2],Q(v[3],v[4]),Q(v[5],v[6]));
else if(cmd==="uv"&&[9,11].includes(v.length)){const b0=Q(v[0],v[1]),b=Q(v[2],v[3]),D=Q(v[4],v[5]),m=v[6],E=Q(v[7],v[8]),a0=Q(v[9]??1n,v[10]??1n);out=uvBand(b0,b,D,m,E,a0);if(!verifyUV(b0,b,D,m,E,a0,out))throw Error("replay failed");}
else if(cmd==="bridge"&&[6,8].includes(v.length)){const g=Q(v[0],v[1]),e=Q(v[2],v[3]),r=Q(v[4],v[5]),L=Q(v[6]??1n,v[7]??1n);out=relativeBridge(g,e,r,L);if(!verifyBridge(g,e,r,L,out))throw Error("replay failed");}
else if(cmd==="memory"&&v.length===7)out=memoryBudget(Q(v[0],v[1]),Q(v[2],v[3]),Q(v[4],v[5]),v[6]);
else if(cmd==="odds-example"&&!v.length)out=oddsAudit([[Q(3n),Q(1n)],[Q(1n),Q(3n)]]);
else throw Error("usage: node yang-mills/relative-spectrum-cli.mjs fiber B_NUM B_DEN M | band B_NUM B_DEN M A_NUM A_DEN E_NUM E_DEN | uv B0_NUM B0_DEN B_NUM B_DEN D_NUM D_DEN M E_NUM E_DEN [A0_NUM A0_DEN] | bridge G_NUM G_DEN ETA_NUM ETA_DEN RHO_NUM RHO_DEN [L_NUM L_DEN] | memory ETA_NUM ETA_DEN KAPPA_NUM KAPPA_DEN SIGMA_NUM SIGMA_DEN N | odds-example");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
