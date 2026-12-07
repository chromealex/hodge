import {Q} from "./two-plaquettes.mjs";
import {geometry,geometryAudit,patch,supportAudit,coarseCertificate,verifyCoarse,localTail,patchKernel} from "./blocking.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^-?\d+$/.test(s))throw Error("integer expected");return BigInt(s)};let result;
if(cmd==="geometry"&&args.length===5){const [b,...shape]=args.map(x=>Number(int(x))),G=geometry(shape,b);result={geometry:geometryAudit(G),patch:supportAudit(G,patch(G))};}
else if(cmd==="kp"&&args.length>=2&&args.length<=6){const [p,q,b=2n,K=24n,wp=5n,wq=4n]=args.map(int),c=coarseCertificate(p,q,Number(b),Number(K),wp,wq);if(!verifyCoarse(p,q,c))throw Error("certificate replay failed");result={...c,tailAt20:c.certified?localTail(c,20):null};}
else if(cmd==="disk"&&args.length>=4&&args.length<=7){const [p,q,sn,sd,b=2n,N=8n,K=32n]=args.map(int);result=patchKernel(Q(p,q),Q(sn,sd),Number(b),Number(N),Number(K));}
else throw Error("usage: node yang-mills/blocking-cli.mjs geometry B N0 N1 N2 N3 | kp P Q [B K WP WQ] | disk P Q S_NUM S_DEN [B N K]");
console.log(JSON.stringify(result,(_,v)=>typeof v==="bigint"?String(v):v,2));
