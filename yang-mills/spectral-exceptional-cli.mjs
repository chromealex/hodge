import {Q} from "./two-plaquettes.mjs";
import {weightedBand,verifyWeighted,clusterBand,fromRate,rowBridge,twoState} from "./spectral-exceptional.mjs";
const [cmd,...args]=process.argv.slice(2),v=args.map(BigInt);let out;
if(cmd==="weighted"&&v.length===14){const b=Q(v[0],v[1]),s=v.slice(2,5),W=Q(v[5],v[6]),x=Q(v[7],v[8]),a=Q(v[9],v[10]),E=Q(v[11],v[12]),B=v[13];out=weightedBand(b,s,W,x,a,E,B);if(!verifyWeighted(b,s,W,x,a,E,B,out))throw Error("replay");}
else if(cmd==="cluster"&&v.length===14)out=clusterBand(Q(v[0],v[1]),v.slice(2,5),Q(v[5],v[6]),v[7],Q(v[8],v[9]),Q(v[10],v[11]),v[12]===1n,v[13]);
else if(cmd==="rate"&&v.length===7)out=fromRate(Q(v[0],v[1]),Q(v[2],v[3]),Q(v[4],v[5]),v[6]);
else if(cmd==="row"&&v.length===6)out=rowBridge(Q(v[0],v[1]),Q(v[2],v[3]),Q(v[4],v[5]));
else if(cmd==="toy"&&v.length===5)out=twoState(Q(v[0],v[1]),Q(v[2],v[3]),Number(v[4]));
else throw Error("weighted BETA_NUM BETA_DEN L0 L1 L2 W_NUM W_DEN X_NUM X_DEN A_NUM A_DEN E_NUM E_DEN POWER | cluster BETA_NUM BETA_DEN L0 L1 L2 DELTA_NUM DELTA_DEN J A_NUM A_DEN E_NUM E_DEN ANYWHERE POWER | rate R_NUM R_DEN A_NUM A_DEN E_NUM E_DEN POWER | row Q_NUM Q_DEN M_NUM M_DEN R_NUM R_DEN | toy MU_NUM MU_DEN LAMBDA_NUM LAMBDA_DEN N");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));