import {Q} from "./two-plaquettes.mjs";
import {blockPlan,verifyPlan,blockBridge,verifyBridge,relativeDeficits,knownGapBlock,strongBlock,uvBlock,verifyUV,binaryExact,binaryNoisy,negativeToy} from "./block-spectrum.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(cmd==="plan"&&v.length===5){const b=Q(v[0],v[1]);out=blockPlan(b,v[2],v[3],v[4]);if(!verifyPlan(b,v[2],v[3],v[4],out))throw Error("replay failed");}
else if(cmd==="bridge"&&[6,8].includes(v.length)){const b=Q(v[0],v[1]),q=Q(v[2],v[3]),a=Q(v[6]??1n,v[7]??1n);out=blockBridge(b,q,v[4],v[5],a);if(!verifyBridge(b,q,v[4],v[5],a,out))throw Error("replay failed");}
else if(cmd==="relative"&&v.length===4)out=relativeDeficits(Q(v[0],v[1]),Q(v[2],v[3]));
else if(["known","strong"].includes(cmd)&&v.length===6)out=(cmd==="known"?knownGapBlock:strongBlock)(Q(v[0],v[1]),Q(v[2],v[3]),v[4],v[5]);
else if(cmd==="uv"&&[12,14].includes(v.length)){const b0=Q(v[0],v[1]),beta=Q(v[2],v[3]),D=Q(v[4],v[5]),q=Q(v[7],v[8]),L=Q(v[9],v[10]),a0=Q(v[12]??1n,v[13]??1n);out=uvBlock(b0,beta,D,v[6],q,L,v[11],a0);if(!verifyUV(b0,beta,D,v[6],q,L,v[11],a0,out))throw Error("replay failed");}
else if(cmd==="binary"&&v.length===2)out=binaryExact(Q(...v));
else if(cmd==="noisy"&&v.length===4)out=binaryNoisy(Q(v[0],v[1]),Q(v[2],v[3]));
else if(cmd==="negative"&&!v.length)out=negativeToy();
else throw Error("usage: node yang-mills/block-spectrum-cli.mjs plan B_NUM B_DEN SIZE COUNT_LOG2 TARGET | bridge B_NUM B_DEN Q_NUM Q_DEN ELL D [A_NUM A_DEN] | relative B_NUM B_DEN DELTA_NUM DELTA_DEN | known|strong R_OR_BETA_NUM R_OR_BETA_DEN B_NUM B_DEN ELL D | uv B0_NUM B0_DEN BETA_NUM BETA_DEN D_NUM D_DEN SIZE Q_NUM Q_DEN L_NUM L_DEN TARGET [A0_NUM A0_DEN] | binary R_NUM R_DEN | noisy R_NUM R_DEN P_NUM P_DEN | negative");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
