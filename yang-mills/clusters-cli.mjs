import {Q} from "./two-plaquettes.mjs";
import {face,enumerate,boxSurface,surfaceActivity,clusterCertificate,verify,tailPerFace} from "./clusters.mjs";
const args=process.argv.slice(2),cmd=args.shift(),int=s=>{if(!/^\d+$/.test(s))throw Error("nonnegative integer required");return BigInt(s)};
let result;
if(cmd==="enumerate"&&!args.length)result=enumerate();
else if(cmd==="cube"&&args.length>=2&&args.length<=4){const [p,q,N=8n,K=32n]=args.map(int);result=surfaceActivity(Q(p,q),boxSurface([0,0,0,0],[0,1,2],[1,1,1]),Number(N),Number(K));}
else if(cmd==="kp"&&args.length>=2&&args.length<=5){const [p,q,K=24n,wp=5n,wq=4n]=args.map(int),c=clusterCertificate(p,q,Number(K),wp,wq);if(!verify(p,q,c))throw Error("witness replay failed");result={...c,tailAtSize20:c.certified?tailPerFace(c,20):null};}
else throw Error("usage: node yang-mills/clusters-cli.mjs enumerate | cube P Q [N K] | kp P Q [K WEIGHT_P WEIGHT_Q]");
console.log(JSON.stringify(result,(_,v)=>typeof v==="bigint"?String(v):v,2));
