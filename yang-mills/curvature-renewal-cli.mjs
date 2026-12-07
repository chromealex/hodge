import {Q,div,pow} from "./two-plaquettes.mjs";
import {sourceBudget,standardSource,renewal,schedule,verifySchedule,params,curvatureAudit,broadeningAudit,fluxWitness,fluxAudit} from "./curvature-renewal.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(cmd==="source"&&v.length===9)out=sourceBudget(v[0],Q(v[1],v[2]),Q(v[3],v[4]),Q(v[5],v[6]),Q(v[7],v[8]));
else if(cmd==="window"&&v.length===5)out=renewal(v[0],Q(v[1],v[2]),Q(v[3],v[4]),standardSource(v[0]));
else if(cmd==="schedule"&&v.length===1){const n=Number(v[0]);if(!Number.isSafeInteger(n)||n<1||n>128)throw Error("1..128 levels");const eta=Q(1n,7680n),E=div(pow(eta,2),params().katoEnergyDenominator),r=Array.from({length:n},(_,j)=>standardSource(1n<<BigInt(j)));out=schedule(1n,eta,E,r);if(!verifySchedule(1n,eta,E,r,out))throw Error("replay failed")}
else if(cmd==="curvature"&&[3,4,5].includes(v.length))out=curvatureAudit(v.slice(0,3).map(Number),v[3]===1n,v[4]!==0n);
else if(cmd==="broadening"&&v.length===5)out=broadeningAudit(v.slice(0,3).map(Number),Q(v[3],v[4]));
else if(cmd==="flux"&&[1,3].includes(v.length))out=fluxWitness(v[0],v.length===3?Q(v[1],v[2]):null);
else if(cmd==="flux-audit"&&v.length===1)out=fluxAudit(Number(v[0]));
else throw Error("usage: node yang-mills/curvature-renewal-cli.mjs source ELL BAD_NUM BAD_DEN LOW_NUM LOW_DEN C3_NUM C3_DEN C4_NUM C4_DEN | window ELL ETA_NUM ETA_DEN ENERGY_NUM ENERGY_DEN | schedule LEVELS | curvature L0 L1 L2 [FLAT_0_OR_1 [WEIGHTED_0_OR_1]] | broadening L0 L1 L2 R_NUM R_DEN | flux N [BETA_NUM BETA_DEN] | flux-audit N");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));