import {Q} from "./two-plaquettes.mjs";
import {history,verifyHistory,historySet,cluster,exceptionalFraction,smallBall,smoothStart,mesoscopicUV,verifyUV,geometryAudit} from "./flow-probability.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(["history","cluster","set"].includes(cmd)&&v.length===(cmd==="history"?9:cmd==="cluster"?11:10)){const b=Q(v[0],v[1]),shape=v.slice(2,5),s=Q(v[5],v[6]),d=Q(v[7],v[8]),c=history(b,shape,s,d);if(!verifyHistory(b,shape,s,d,c))throw Error("replay failed");out=cmd==="history"?c:cmd==="cluster"?{history:c,cluster:cluster(c,v[9],v[10]===1n)}:{history:c,set:historySet(c,v[9])}}
else if(cmd==="small"&&v.length===4)out=smallBall(Q(v[0],v[1]),Q(v[2],v[3]));
else if(cmd==="smooth-start"&&v.length===6)out=smoothStart(Q(v[0],v[1]),Q(v[2],v[3]),Q(v[4],v[5]));
else if(cmd==="uv"&&v.length===1){out=mesoscopicUV(v[0]);if(!verifyUV(v[0],out))throw Error("replay failed")}
else if(cmd==="geometry"&&v.length===3)out=geometryAudit(v.map(Number));
else throw Error("usage: node yang-mills/flow-probability-cli.mjs history|cluster|set BETA_NUM BETA_DEN L0 L1 L2 S_NUM S_DEN DELTA_NUM DELTA_DEN [COUNT [ANYWHERE_0_OR_1]] | small BETA_NUM BETA_DEN DELTA_NUM DELTA_DEN | smooth-start BETA_NUM BETA_DEN A_NUM A_DEN K_NUM K_DEN | uv N | geometry L0 L1 L2");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));