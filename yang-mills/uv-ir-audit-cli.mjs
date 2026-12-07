import {Q} from "./two-plaquettes.mjs";
import {asymptoticAudit,clusterAsymptotic,scaleAudit,verifyScale,clusterBudget,requiredCluster,chartAudit,representationBudget,oneStepBudget} from "./uv-ir-audit.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(cmd==="asymptotic"&&!v.length)out=asymptoticAudit();
else if(cmd==="asymptotic-cluster"&&v.length===2)out=clusterAsymptotic(Q(...v));
else if(["scale","cluster","required-cluster","chart","cutoff","error"].includes(cmd)&&v.length===(cmd==="scale"?8:9)){
 const b0=Q(v[0],v[1]),b=Q(v[2],v[3]),D=Q(v[4],v[5]),d=Q(v[6],v[7]),c=scaleAudit(b0,b,D,d);if(!verifyScale(b0,b,D,d,c))throw Error("replay failed");
 out=cmd==="scale"||!c.certified?c:{reference:c,result:cmd==="cluster"?clusterBudget(c,v[8]):cmd==="required-cluster"?requiredCluster(c,v[8]):cmd==="chart"?chartAudit(c,v[8]):cmd==="cutoff"?representationBudget(c,v[8]):oneStepBudget(c,v[8])};
}else throw Error("usage: node yang-mills/uv-ir-audit-cli.mjs asymptotic | asymptotic-cluster DELTA_NUM DELTA_DEN | scale B0_NUM B0_DEN B_NUM B_DEN D_NUM D_DEN DELTA_NUM DELTA_DEN | cluster|required-cluster|chart|cutoff|error (scale args) VALUE");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
