import {Q} from "./two-plaquettes.mjs";
import {weightedVacuum,verifyWeighted,coarseBudget,verifyCoarse,iteration,verifyIteration,tileWeights,compressedGap,nestedGeometry,freeObstruction} from "./vacuum-blocking.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(["weighted","coarse"].includes(cmd)&&v.length===2){const t=Q(...v);out=cmd==="weighted"?weightedVacuum(t):coarseBudget(t);if(!(cmd==="weighted"?verifyWeighted(t,out):verifyCoarse(t,out)))throw Error("replay failed")}
else if(cmd==="iterate"&&v.length>=4){const t=Q(v[0],v[1]);out=iteration(t,v.slice(3).map(Number),Number(v[2]));if(out.certified&&!verifyIteration(t,out))throw Error("replay failed")}
else if(cmd==="tiles"&&!v.length)out=tileWeights();
else if(cmd==="compressed"&&v.length===5)out=compressedGap(Q(v[0],v[1]),v[2],Q(v[3],v[4]));
else if(cmd==="free"&&v.length===3)out=freeObstruction(Q(v[0],v[1]),v[2]);
else if(cmd==="geometry"&&v.length===4)out=nestedGeometry(v.slice(0,3),Number(v[3]));
else throw Error("usage: node yang-mills/vacuum-blocking-cli.mjs weighted|coarse T_NUM T_DEN | iterate T_NUM T_DEN SUPPORT_SIZE CUT1 [CUT2 ...] | tiles | compressed K_NUM K_DEN B RHO_NUM RHO_DEN | free K_NUM K_DEN B | geometry L0 L1 L2 LEVELS");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
