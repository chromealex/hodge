import {Q} from "./two-plaquettes.mjs";
import {observedBridge,verifyBridge,energyTarget,densityComparison,verifyDensity,symbolicBridge,uvBridge,verifyUV,observedBinary,weakObservation} from "./retained-spectrum.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(["bridge","target"].includes(cmd)&&v.length===(cmd==="bridge"?8:10)){const q=Q(v[0],v[1]),n=v[2],c=Q(v[3],v[4]),B=v[5],a=Q(v[6],v[7]);out=cmd==="target"?energyTarget(q,n,c,B,a,Q(v[8],v[9])):observedBridge(q,n,c,B,a);if(cmd==="bridge"&&!verifyBridge(q,n,c,B,a,out))throw Error("replay failed");}
else if(cmd==="density"&&v.length===4){const q=Q(v[0],v[1]),tau=Q(v[2],v[3]);out=densityComparison(q,tau);if(!verifyDensity(q,tau,out))throw Error("replay failed");}
else if(cmd==="symbolic"&&v.length===9)out=symbolicBridge(Q(v[0],v[1]),v[2],v[3],Q(v[4],v[5]),v[6],Q(v[7],v[8]));
else if(cmd==="uv"&&[12,14,16].includes(v.length)){const b0=Q(v[0],v[1]),beta=Q(v[2],v[3]),D=Q(v[4],v[5]),size=v[6],q=Q(v[7],v[8]),L=Q(v[9],v[10]),target=v[11],b=Q(v[12]??1n,v[13]??2n),a0=Q(v[14]??1n,v[15]??1n);out=uvBridge(b0,beta,D,size,q,L,target,b,a0);if(!verifyUV(b0,beta,D,size,q,L,target,b,a0,out))throw Error("replay failed");}
else if(cmd==="binary"&&v.length===3)out=observedBinary(Q(v[0],v[1]),v[2]);
else if(cmd==="noisy"&&v.length===4)out=weakObservation(Q(v[0],v[1]),Q(v[2],v[3]));
else throw Error("usage: node yang-mills/retained-spectrum-cli.mjs bridge Q_NUM Q_DEN N C_NUM C_DEN B A_NUM A_DEN | target (bridge args) E_NUM E_DEN | density Q_NUM Q_DEN TAU_NUM TAU_DEN | symbolic BETA_NUM BETA_DEN SIZE COUNT_LOG2 Q_NUM Q_DEN B A_NUM A_DEN | uv B0_NUM B0_DEN BETA_NUM BETA_DEN D_NUM D_DEN SIZE Q_NUM Q_DEN L_NUM L_DEN TARGET [BND_NUM BND_DEN [A0_NUM A0_DEN]] | binary R_NUM R_DEN B | noisy P_NUM P_DEN R_NUM R_DEN");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
