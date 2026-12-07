import {Q} from "./two-plaquettes.mjs";
import {derivativeCertificate,verifyDerivative,spectrumSplit,certificate,verify,twoModeDiagnostic} from "./fluctuation-integration.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer expected");return BigInt(s)},v=args.map(int);let out;
if(cmd==="derivatives"&&v.length===6){const t=Q(v[0],v[1]),s=v.slice(2);out=derivativeCertificate(s,t);if(!verifyDerivative(s,t,out))throw Error("replay failed");}
else if(cmd==="split"&&v.length===6){out=spectrumSplit(v.slice(2),Q(v[0],v[1]));}
else if(cmd==="integrate"&&v.length===14){const beta=Q(v[0],v[1]),t=Q(v[2],v[3]),mu=Q(v[4],v[5]),rL=Q(v[6],v[7]),rH=Q(v[8],v[9]),s=v.slice(10);out=certificate(s,beta,t,mu,rL,rH);if(!verify(s,beta,t,mu,rL,rH,out))throw Error("replay failed");}
else if(cmd==="diagnostic"&&!v.length)out=twoModeDiagnostic(100000,.0001,.00005,32);
else throw Error("usage: node yang-mills/fluctuation-integration-cli.mjs derivatives T_NUM T_DEN L0 L1 L2 L3 | split MU_NUM MU_DEN L0 L1 L2 L3 | integrate BETA_NUM BETA_DEN T_NUM T_DEN MU_NUM MU_DEN RLOW_NUM RLOW_DEN RHIGH_NUM RHIGH_DEN L0 L1 L2 L3 | diagnostic");
console.log(JSON.stringify(out,(_,x)=>typeof x==="bigint"?String(x):x,2));
