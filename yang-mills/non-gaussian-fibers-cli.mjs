import {Q} from "./two-plaquettes.mjs";
import {hardConvexity,fastBudget,verifyFast,smallBallBand,centralChartBand,chartScaling,derivativeAudit,vacuumHessianAudit} from "./non-gaussian-fibers.mjs";
const [cmd,...args]=process.argv.slice(2),v=args.map(BigInt);let out;
if(cmd==="convex"&&v.length===7)out=hardConvexity(v.slice(0,3),Q(v[3],v[4]),Q(v[5],v[6]));
else if(cmd==="fast"&&v.length===11){const s=v.slice(0,3),r=Q(v[3],v[4]),h=Q(v[5],v[6]),b=Q(v[7],v[8]),l=Q(v[9],v[10]);out=fastBudget(s,r,h,b,l);if(!verifyFast(s,r,h,b,l,out))throw Error("replay")}
else if(cmd==="small"&&v.length===9)out=smallBallBand(Q(v[0],v[1]),Q(v[2],v[3]),Q(v[4],v[5]),Q(v[6],v[7]),v[8]);
else if(cmd==="chart"&&v.length===14)out=centralChartBand(Q(v[0],v[1]),v.slice(2,5),Q(v[5],v[6]),Q(v[7],v[8]),Q(v[9],v[10]),Q(v[11],v[12]),v[13]);
else if(cmd==="scale"&&v.length===7)out=chartScaling(v[0],Q(v[1],v[2]),Q(v[3],v[4]),Q(v[5],v[6]));
else if(cmd==="jet"&&v.length===3)out=derivativeAudit(v.map(Number));
else if(cmd==="vacuum"&&v.length===8)out=vacuumHessianAudit(...Array.from({length:4},(_,i)=>Q(v[2*i],v[2*i+1])));
else throw Error("convex L0 L1 L2 R_NUM R_DEN H_NUM H_DEN | fast L0 L1 L2 R_NUM R_DEN H_NUM H_DEN B_NUM B_DEN LAMBDA_NUM LAMBDA_DEN | small BETA_NUM BETA_DEN DELTA_NUM DELTA_DEN A_NUM A_DEN E_NUM E_DEN POWER | chart BETA_NUM BETA_DEN L0 L1 L2 R_NUM R_DEN H_NUM H_DEN A_NUM A_DEN E_NUM E_DEN POWER | scale N BETA_NUM BETA_DEN A_NUM A_DEN E_NUM E_DEN | jet L0 L1 L2 | vacuum M B LAMBDA S (four rational pairs)");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));