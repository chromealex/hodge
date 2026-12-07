import {Q} from "./two-plaquettes.mjs";
import {collectiveRepair,verifyRepair,bandException,stationaryCollective,verifyStationary,collectiveBridge,verifyBridge,gluingCertificate,regularAudit} from "./collective-return.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(["repair","band"].includes(cmd)&&v.length===(cmd==="repair"?5:7)){const b=Q(v[0],v[1]),d=Q(v[2],v[3]),m=v[4],c=collectiveRepair(b,d,m);if(!verifyRepair(b,d,m,c))throw Error("replay failed");out=cmd==="repair"?c:{reference:c,band:bandException(c,Q(v[5],v[6]))};}
else if(cmd==="stationary"&&v.length===8){const b=Q(v[0],v[1]),d=Q(v[2],v[3]),s=v.slice(4,7),N=v[7];out=stationaryCollective(b,s,d,N);if(!verifyStationary(b,s,d,N,out))throw Error("replay failed");}
else if(cmd==="bridge"&&v.length===13){const b=Q(v[0],v[1]),d=Q(v[2],v[3]),s=v.slice(4,7),N=v[7],g=Q(v[8],v[9]),B=v[10],a=Q(v[11],v[12]);out=collectiveBridge(b,s,d,g,B,a,N);if(!verifyBridge(b,s,d,g,B,a,N,out))throw Error("replay failed");}
else if(cmd==="glue"&&[6,8].includes(v.length))out=gluingCertificate(Q(v[0],v[1]),Q(v[2],v[3]),Q(v[4],v[5]),Q(v[6]??0n,v[7]??1n));
else if(cmd==="audit"&&v.length===3)out=regularAudit(v);
else throw Error("usage: node yang-mills/collective-return-cli.mjs repair BETA_NUM BETA_DEN DELTA_NUM DELTA_DEN M | band (repair args) R_NUM R_DEN | stationary BETA_NUM BETA_DEN DELTA_NUM DELTA_DEN L0 L1 L2 N0 | bridge (stationary args) G_NUM G_DEN B A_NUM A_DEN | glue G_NUM G_DEN THETA_NUM THETA_DEN OVERLAP_NUM OVERLAP_DEN [MASS_NUM MASS_DEN] | audit L0 L1 L2");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
