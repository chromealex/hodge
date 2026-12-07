import {Q} from "./two-plaquettes.mjs";
import {sectorBridge,verifyBridge,repairCertificate,verifyRepair,repairBridge,stationaryRare,verifyStationary,rootedRare,rareSectorModel,spatialRepairAudit} from "./collective-sectors.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)};let out;
if(cmd==="repair"||cmd==="repair-bridge"){
 const kind=args.shift(),v=args.map(int);
 if(cmd==="repair"&&[4,5].includes(v.length)){const b=Q(v[0],v[1]),d=Q(v[2],v[3]),k=v[4]??1n;out=repairCertificate(b,d,kind,k);if(!verifyRepair(b,d,kind,k,out))throw Error("replay failed");}
 else if(cmd==="repair-bridge"&&v.length===10)out=repairBridge(Q(v[0],v[1]),Q(v[2],v[3]),kind,v[4],Q(v[5],v[6]),v[7],Q(v[8],v[9]));
 else throw Error("invalid repair arguments");
}else{
 const v=args.map(int);
 if(cmd==="bridge"&&[4,6].includes(v.length)){const g=Q(v[0],v[1]),e=Q(v[2],v[3]),L=Q(v[4]??1n,v[5]??1n);out=sectorBridge(g,e,L);if(!verifyBridge(g,e,L,out))throw Error("replay failed");}
 else if(["stationary","rooted"].includes(cmd)&&v.length===(cmd==="stationary"?8:9)){const b=Q(v[0],v[1]),d=Q(v[2],v[3]),s=v.slice(4,7),N=v[7],c=stationaryRare(b,s,d,N);if(!verifyStationary(b,s,d,N,c))throw Error("replay failed");out=cmd==="stationary"?c:{reference:c,tail:rootedRare(c,v[8])};}
 else if(cmd==="rare"&&v.length===4)out=rareSectorModel(Q(v[0],v[1]),Q(v[2],v[3]));
 else if(cmd==="audit"&&v.length===3)out=spatialRepairAudit(v.map(Number));
 else throw Error("usage: node yang-mills/collective-sectors-cli.mjs bridge G_NUM G_DEN ETA_NUM ETA_DEN [L_NUM L_DEN] | repair KIND BETA_NUM BETA_DEN DELTA_NUM DELTA_DEN [COUNT] | repair-bridge KIND BETA_NUM BETA_DEN DELTA_NUM DELTA_DEN COUNT G_NUM G_DEN B A_NUM A_DEN | stationary BETA_NUM BETA_DEN DELTA_NUM DELTA_DEN L0 L1 L2 N0 | rooted (stationary args) K | rare P_NUM P_DEN EPS_NUM EPS_DEN | audit L0 L1 L2");
}
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
